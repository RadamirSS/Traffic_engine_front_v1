import {allowedTenant,canRename,clock,renameSchema,workspaceFor, type Context,type Result,type State,type Project,type Workspace} from "../domain/model";
import type {Storage} from "./storage";
import {seed} from "./seed";
const fail=(code:"FORBIDDEN"|"NOT_FOUND"|"VALIDATION"|"CONFLICT"|"UNAVAILABLE")=>({ok:false as const,code});
const ok=<T>(data:T):Result<T>=>({ok:true,data});
function scope(state:State,ctx:Context){const persona=state.personas.find(p=>p.id===ctx.personaId);return persona&&state.tenants.some(t=>t.id===ctx.tenantId&&t.status!=="archived")&&allowedTenant(persona,ctx.tenantId)?persona:undefined;}
export interface FoundationApi {
 personas():Promise<Result<State["personas"]>>;
 tenants(personaId:string):Promise<Result<State["tenants"]>>;
 view(ctx:Context,workspace:Workspace):Promise<Result<{projects:Project[];events:State["events"];audit:State["audit"];editable:boolean}>>;
 rename(ctx:Context,projectId:string,input:unknown):Promise<Result<Project>>;
 reset(personaId:string):Promise<Result<boolean>>;
}
export class DemoAdapter implements FoundationApi{
 constructor(private storage:Storage){}
 async personas():Promise<Result<State["personas"]>>{try{return ok((await this.storage.read()).personas);}catch{return fail("UNAVAILABLE");}}
 async tenants(personaId:string):Promise<Result<State["tenants"]>>{try{const s=await this.storage.read(),p=s.personas.find(p=>p.id===personaId);return p?ok(s.tenants.filter(t=>t.status!=="archived"&&allowedTenant(p,t.id))):fail("FORBIDDEN");}catch{return fail("UNAVAILABLE");}}
 async view(ctx:Context,workspace:Workspace):Promise<Result<{projects:Project[];events:State["events"];audit:State["audit"];editable:boolean}>>{try{const s=await this.storage.read(),p=scope(s,ctx);if(!p||workspaceFor(p.role)!==workspace)return fail("FORBIDDEN");return ok({projects:s.projects.filter(x=>x.tenantId===ctx.tenantId&&x.status!=="archived"),events:[...s.events.filter(x=>x.tenantId===ctx.tenantId&&x.classification==="marketing"&&s.projects.some(p=>p.id===x.projectId&&p.status!=="archived")),...s.marketing.outcomes.filter(x=>x.tenantId===ctx.tenantId&&s.projects.some(p=>p.id===x.projectId&&p.status!=="archived")).map(x=>({id:x.id,tenantId:x.tenantId,projectId:x.projectId,classification:x.classification,visits:x.visits,conversions:x.conversions,revenueMinor:x.revenueMinor,day:x.day}))],audit:s.audit.filter(x=>x.tenantId===ctx.tenantId),editable:canRename(p)});}catch{return fail("UNAVAILABLE");}}
 async rename(ctx:Context,projectId:string,input:unknown):Promise<Result<Project>>{const parsed=renameSchema.safeParse(input);if(!parsed.success)return fail("VALIDATION");try{return await this.storage.mutate<Result<Project>>(s=>{const p=scope(s,ctx);if(!p||!canRename(p))return {state:s,result:fail("FORBIDDEN")};const item=s.projects.find(x=>x.id===projectId&&x.tenantId===ctx.tenantId&&x.status!=="archived");if(!item)return {state:s,result:fail("NOT_FOUND")};if(item.revision!==parsed.data.expectedRevision)return {state:s,result:fail("CONFLICT")};const updated={...item,name:parsed.data.name,revision:item.revision+1,updatedAt:clock};return {state:{...s,revision:s.revision+1,projects:s.projects.map(x=>x.id===item.id?updated:x),audit:[...s.audit,{id:"a-"+(s.revision+1),tenantId:ctx.tenantId,actor:p.id,projectId,action:"project.rename",at:clock}]},result:ok(updated)};});}catch{return fail("UNAVAILABLE");}}
 async reset(personaId:string):Promise<Result<boolean>>{if(personaId!=="admin")return fail("FORBIDDEN");try{return await this.storage.mutate(s=>{const fresh=seed();const revision=s.revision+1;return {state:{...fresh,revision,tenants:fresh.tenants.map(t=>({...t,revision})),projects:fresh.projects.map(p=>({...p,revision})),control:{...fresh.control,devices:fresh.control.devices.map(d=>({...d,revision}))}},result:ok(true)};});}catch{return fail("UNAVAILABLE");}}
}
