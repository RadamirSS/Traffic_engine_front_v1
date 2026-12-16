import type {Role,Workspace} from "../domain/model";
import type {Message} from "../i18n/messages";
export type AppId="business"|"studio"|"agency"|"control";
export type Page=Message;
export const legacyRoutes:Record<Workspace,Page[]>={admin:["overview","customers","projects","campaigns","content","assets","calendar","media","sources","devices","jobs","qa","automation","monitoring","analytics","finance","plans","subscriptions","integrations","ai","security","settings"],client:["overview","onboarding","projects","campaigns","content","calendar","automation","analytics","billing","integrations","settings"],partner:["overview","clients","team","reports"]};
export const studioPages:Page[]=["overview","campaigns","content","calendar","media","assets","automation","analytics","sources"];
export const roots:Record<AppId,string>={business:"/client",studio:"/studio",agency:"/partner",control:"/admin"};
export const apps:AppId[]=["business","studio","agency","control"];
export const appRoles:Record<AppId,Role[]>={business:["clientOwner","clientStaff"],studio:["admin","operator","editor","analyst"],agency:["agencyOwner"],control:["admin","operator","finance","analyst"]};
export function appFor(root:string,page:Page,role?:Role):AppId {if(root==="client")return "business";if(root==="partner")return "agency";if(root==="studio"||root==="admin"&&page!=="overview"&&studioPages.includes(page)||root==="admin"&&(role==="editor"||role==="analyst")&&page==="overview")return "studio";return "control";}
export function pageAllowed(role:Role,app:AppId,page:Page):boolean{
 if(!appRoles[app].includes(role))return false;
 if(app==="business")return legacyRoutes.client.includes(page)&&(role==="clientOwner"||!["onboarding","billing"].includes(page));
 if(app==="agency")return legacyRoutes.partner.includes(page);
 if(app==="studio")return studioPages.includes(page)&&(role==="admin"||role==="operator"||role==="editor"||["overview","analytics","sources"].includes(page));
 return legacyRoutes.admin.includes(page)&&(role==="admin"||role==="operator"&&["overview","customers","projects","devices","jobs","qa","monitoring","security"].includes(page)||role==="finance"&&["overview","finance","plans","subscriptions","customers","projects","security"].includes(page)||role==="analyst"&&["overview","customers","projects","security"].includes(page));
}
export type NavGroup={id:string;pages:Page[]};
const groups:Record<AppId,NavGroup[]>={
 business:[{id:"work",pages:["overview","campaigns","content","calendar","analytics"]},{id:"manage",pages:["projects","onboarding","automation","integrations","billing","settings"]}],
 studio:[{id:"work",pages:["overview","campaigns","content","calendar"]},{id:"resources",pages:["media","assets","automation","sources","analytics"]}],
 agency:[{id:"work",pages:["overview","clients","reports"]},{id:"manage",pages:["team"]}],
 control:[{id:"work",pages:["overview","customers","projects"]},{id:"infrastructure",pages:["devices","qa","jobs","monitoring"]},{id:"money",pages:["finance","plans","subscriptions"]},{id:"system",pages:["integrations","ai","security","settings"]}]
};
export function navigation(app:AppId,role:Role):NavGroup[]{return groups[app].map(g=>({...g,pages:g.pages.filter(p=>pageAllowed(role,app,p))})).filter(g=>g.pages.length>0);}
export function href(app:AppId,page:Page){return roots[app]+(page==="overview"?"":"/"+page);}
export function defaultApp(role:Role):AppId{return role==="clientOwner"||role==="clientStaff"?"business":role==="agencyOwner"?"agency":role==="editor"||role==="analyst"?"studio":"control";}
export function routeApp(root:string,page:Page,role:Role){const app=appFor(root,page,role);return {app,allowed:pageAllowed(role,app,page)};}
export function resolveProject<T extends {id:string}>(projects:T[],selected:string):T|undefined{return projects.find(p=>p.id===selected)??projects[0];}
