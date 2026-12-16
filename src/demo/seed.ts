import {clock, type State} from "../domain/model";
import {seedControl} from "../domain/control";
import {seedMarketing} from "../domain/marketing";
import {seedClient} from "../domain/client";
import {seedBilling} from "../domain/billing";
export function seed():State {return {
 schemaVersion:5,revision:0,control:seedControl(),marketing:seedMarketing(),client:seedClient(),billing:seedBilling(),
 tenants:[{id:"internal",name:"Traffic Engine Studio",kind:"internal",owner:"admin"},{id:"master",name:"Atelier Lashes",kind:"client",owner:"master"},{id:"salon",name:"Studio Milano",kind:"client",owner:"salon"},{id:"agency",name:"North Agency",kind:"agency",owner:"agency"}],
 projects:[{id:"p-internal",tenantId:"internal",name:"Traffic Engine Website",vertical:"internal",revision:0,updatedAt:clock},{id:"p-master",tenantId:"master",name:"Atelier Lashes",vertical:"beauty",revision:0,updatedAt:clock},{id:"p-salon",tenantId:"salon",name:"Studio Milano",vertical:"beauty",revision:0,updatedAt:clock}],
 personas:[{id:"admin",role:"admin",name:"Platform admin",tenantIds:[]},{id:"operator",role:"operator",name:"Operator",tenantIds:["master","salon"]},{id:"editor",role:"editor",name:"Editor",tenantIds:["master"]},{id:"finance",role:"finance",name:"Finance",tenantIds:["salon"]},{id:"master",role:"clientOwner",name:"Master owner",tenantIds:["master"]},{id:"salon",role:"clientOwner",name:"Salon owner",tenantIds:["salon"]},{id:"staff",role:"clientStaff",name:"Salon staff",tenantIds:["salon"]},{id:"agency",role:"agencyOwner",name:"Agency owner",tenantIds:["master"]},{id:"analyst",role:"analyst",name:"Analyst",tenantIds:["salon"]}],
 events:[...["p-internal","p-master","p-salon"].flatMap((projectId,j)=>Array.from({length:7},(_,i)=>({id:"e-"+j+"-"+i,tenantId:["internal","master","salon"][j],projectId,classification:"marketing" as const,visits:80+j*30+i*17,conversions:2+j+i,revenueMinor:(2+j+i)*6000,day:"2026-12-"+String(10+i)}))),{id:"qa-1",tenantId:"master",projectId:"p-master",classification:"synthetic",visits:500,conversions:50,revenueMinor:99999,day:"2026-12-16"}],
 audit:[]
};}
