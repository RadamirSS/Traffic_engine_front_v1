import {describe,it,expect} from "vitest";
import {apps,appRoles,legacyRoutes,studioPages,navigation,pageAllowed,appFor,resolveProject} from "../../src/components/app-navigation";
import {roles} from "../../src/domain/model";
import {locales} from "../../src/i18n/messages";
import {appKeys,at} from "../../src/i18n/apps";
import {attentionFor} from "../../src/demo/attention-adapter";
import {seed} from "../../src/demo/seed";
import {MemoryStorage} from "../../src/demo/storage";
import {ClientAdapter} from "../../src/demo/client-adapter";
describe("Stage 7 architecture",()=>{
 it("all 37 legacy workspace routes and nine studio routes map to accessible app navigation",()=>{
  for(const [root,pages] of Object.entries(legacyRoutes))for(const page of pages){const role=root==="client"?"clientOwner":root==="partner"?"agencyOwner":"admin",app=appFor(root,page,role);expect(navigation(app,role).flatMap(g=>g.pages)).toContain(page);}
  for(const page of studioPages)expect(pageAllowed("admin","studio",page)).toBe(true);
 });
 it("filters all navigation groups by role and denies privileged direct routes",()=>{for(const role of roles)for(const app of apps)for(const group of navigation(app,role))for(const p of group.pages){expect(appRoles[app]).toContain(role);expect(pageAllowed(role,app,p)).toBe(true);}
 expect(pageAllowed("clientOwner","control","devices")).toBe(false);expect(pageAllowed("editor","control","finance")).toBe(false);expect(pageAllowed("finance","studio","content")).toBe(false);expect(pageAllowed("clientStaff","business","billing")).toBe(false);expect(pageAllowed("analyst","studio","campaigns")).toBe(false);});
 it("resolves one project and rejects stale selection without cross-tenant fallback",()=>{const p=[{id:"a"},{id:"b"}];expect(resolveProject(p,"b")?.id).toBe("b");expect(resolveProject(p,"foreign")?.id).toBe("a");expect(resolveProject([],"a")).toBeUndefined();});
 it("attention is authorized and project scoped; no fabricated task count",()=>{const s=seed();const result=attentionFor(s,{personaId:"master",tenantId:"master"},"p-master");expect(result.ok).toBe(true);expect(attentionFor(s,{personaId:"master",tenantId:"salon"},"p-salon")).toEqual({ok:false,code:"FORBIDDEN"});expect(attentionFor(s,{personaId:"agency",tenantId:"master"},"p-master")).toEqual({ok:true,data:[]});expect(attentionFor(s,{personaId:"master",tenantId:"master"},"foreign")).toEqual({ok:true,data:[]});});
 it("client read model returns project-specific content and media counts",async()=>{const store=new MemoryStorage();await store.mutate(s=>{const p={...s.projects.find(x=>x.id==="p-master")!,id:"p-master-second",name:"Second"};return {state:{...s,projects:[...s.projects,p],marketing:{...s.marketing,assets:[...s.marketing.assets,{id:"asset-second",tenantId:"master",projectId:p.id,revision:0,name:"Second asset",mime:"image/png" as const,preview:"data:image/png;base64,AA==",rights:true,archived:false}],content:[...s.marketing.content,{id:"content-second",tenantId:"master",projectId:p.id,revision:0,campaignId:"fixture-campaign",title:"Second draft",body:"Fixture",locale:"en" as const,format:"post" as const,template:"service" as const,status:"review" as const}]}},result:true};});const result=await new ClientAdapter(store).view({personaId:"master",tenantId:"master"});expect(result.ok).toBe(true);if(result.ok){expect(result.data.projectCounts["p-master"]).toEqual({review:0,media:0});expect(result.data.projectCounts["p-master-second"]).toEqual({review:1,media:1});expect(result.data.mediaCount).toBe(1);}});
 it("every new app key has a translation in each supported locale",()=>{for(const locale of locales)for(const key of appKeys){expect(at(locale,key).trim().length).toBeGreaterThan(0);expect(at(locale,key)).not.toBe(key);}});
});
