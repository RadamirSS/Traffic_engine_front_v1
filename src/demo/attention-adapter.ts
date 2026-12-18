import type {Storage} from "./storage";
import {allowedTenant,type Context,type Result,type Role,type State} from "../domain/model";
export type AttentionKind="setupNeeded"|"reviewNeeded"|"calendarNeeded"|"connectionNeeded"|"renewalNeeded"|"qaNeeded";
export type Attention={kind:AttentionKind;count:number};
export function attentionFor(s:State,ctx:Context,projectId:string):Result<Attention[]>{
 const p=s.personas.find(x=>x.id===ctx.personaId),tenant=s.tenants.find(x=>x.id===ctx.tenantId&&x.status!=="archived");
 if(!p||!tenant||!allowedTenant(p,tenant.id))return {ok:false,code:"FORBIDDEN"};
 const role:Role=p.role,project=s.projects.find(x=>x.id===projectId&&x.tenantId===tenant.id&&x.status!=="archived"),rows:Attention[]=[];
 const add=(kind:AttentionKind,count:number)=>{if(count>0)rows.push({kind,count});};
 const scoped=(x:{projectId:string;tenantId:string})=>!!project&&x.projectId===project.id&&x.tenantId===tenant.id;
 if(project&&(role==="clientOwner"||role==="admin")&&!s.client.profiles.some(scoped))add("setupNeeded",1);
 if(["admin","clientOwner","editor"].includes(role))add("reviewNeeded",s.marketing.content.filter(x=>scoped(x)&&x.status==="review").length);
 if(["admin","operator","clientOwner"].includes(role))add("calendarNeeded",s.client.requests.filter(x=>scoped(x)&&x.status==="pending").length);
 if(["admin","clientOwner"].includes(role))add("connectionNeeded",s.billing.connectors.filter(x=>scoped(x)&&["failed","expired"].includes(x.status)).length);
 if(["admin","finance","clientOwner"].includes(role))add("renewalNeeded",s.billing.subscriptions.filter(x=>x.tenantId===tenant.id&&["past_due","suspended"].includes(x.status)).length);
 if(["admin","operator"].includes(role))add("qaNeeded",s.control.jobs.filter(x=>x.tenantId===tenant.id&&(!projectId||scoped(x))&&x.status==="failed").length);
 return {ok:true,data:rows};
}
export class AttentionAdapter{
 constructor(private storage:Storage){}
 async view(ctx:Context,projectId:string):Promise<Result<Attention[]>>{try{return attentionFor(await this.storage.read(),ctx,projectId);}catch{return {ok:false,code:"UNAVAILABLE"};}}
}
