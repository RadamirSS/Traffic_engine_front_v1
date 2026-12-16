import {z} from "zod";
import type {State} from "./model";
const id=z.string().min(1).max(150),rev=z.number().int().nonnegative(),money=z.number().int().min(0).max(100000000),count=z.number().int().min(0).max(1000);
export const planCodes=["starter","business","professional","agency"] as const;
export const planFields=z.object({code:z.enum(planCodes),name:z.string().trim().min(2).max(80),priceMinor:money,projects:count.min(1),campaigns:count.min(1),materials:count.min(1)});
export const planSchema=planFields.extend({id,version:rev,revision:rev,archived:z.boolean()});
export const extrasSchema=z.object({projects:count.max(20),materials:count.max(20),landing:z.boolean()});
export const subscriptionSchema=z.object({id,tenantId:id,planId:id,revision:rev,period:rev.min(1),status:z.enum(["active","past_due","suspended","cancelled"]),extras:extrasSchema,budgetMinor:money,materialBaseline:rev,currentInvoiceId:id});
const lineSchema=z.object({code:z.enum(["plan","projects","materials","landing"]),quantity:count.min(1),unitMinor:money});
export const invoiceSchema=z.object({id,tenantId:id,planId:id,period:rev,lines:z.array(lineSchema),totalMinor:money,currency:z.literal("EUR"),issuedAt:z.string(),classification:z.literal("billing-fixture")});
export const entrySchema=z.object({id,tenantId:id,invoiceId:id,kind:z.enum(["payment","credit"]),amountMinor:money,at:z.string(),classification:z.literal("billing-fixture")});
export const receiptSchema=z.object({id,tenantId:id,key:id,fingerprint:z.string(),resultId:id});
export const conversionSchema=z.object({id,tenantId:id,projectId:id,bookingId:id,kind:z.enum(["paid","refunded"]),amountMinor:money,classification:z.literal("crm-fixture"),at:z.string()});
export const connectorIds=["beauty","website","meta","tiktok","youtube","analytics","stripe","farm","custom"] as const;
export const connectorCatalog={
 beauty:["services","availability","bookings"],website:["website"],meta:["approved-content"],tiktok:["approved-content"],youtube:["approved-content"],analytics:["attribution"],stripe:["billing-preview"],farm:["authorized-qa"],custom:["contract-preview"]
} as const;
export const capabilities=["services","availability","bookings","website","approved-content","attribution","billing-preview","authorized-qa","contract-preview"] as const;
export const connectorSchema=z.object({id,tenantId:id,projectId:id,kind:z.enum(connectorIds),revision:rev,status:z.enum(["connected","disconnected","failed","expired"]),capabilities:z.array(z.enum(capabilities)).min(1),fixture:z.literal("local-demo"),syncs:rev});
export const syncSchema=z.object({id,tenantId:id,projectId:id,connectorId:id,status:z.enum(["connected","disconnected","failed","expired","synced","reconnected"]),at:z.string()});
export const settingsSchema=z.object({currency:z.literal("EUR"),locale:z.enum(["en","it","ru","uk","fr","de","es"]),provider:z.enum(["template","local-preview","cloud-preview"]),revision:rev});
export const billingSchema=z.object({plans:z.array(planSchema),subscriptions:z.array(subscriptionSchema),invoices:z.array(invoiceSchema),entries:z.array(entrySchema),receipts:z.array(receiptSchema),conversions:z.array(conversionSchema),connectors:z.array(connectorSchema),logs:z.array(syncSchema),settings:settingsSchema});
export type Billing=z.infer<typeof billingSchema>;
export type Plan=z.infer<typeof planSchema>;
export type Extras=z.infer<typeof extrasSchema>;
export type Subscription=z.infer<typeof subscriptionSchema>;
export type Invoice=z.infer<typeof invoiceSchema>;
export type Connector=z.infer<typeof connectorSchema>;
export type ConnectorKind=typeof connectorIds[number];
export type Capability=typeof capabilities[number];
export const emptyExtras:Extras={projects:0,materials:0,landing:false};
export function seedBilling():Billing{return {plans:[{code:"starter",name:"Starter",priceMinor:9900,projects:1,campaigns:2,materials:12},{code:"business",name:"Business",priceMinor:19900,projects:3,campaigns:5,materials:30},{code:"professional",name:"Professional",priceMinor:39900,projects:10,campaigns:10,materials:60},{code:"agency",name:"Agency",priceMinor:79900,projects:20,campaigns:20,materials:120}].map(p=>({...p,code:p.code as Plan["code"],id:p.code+"-v1",version:1,revision:0,archived:false})),subscriptions:[],invoices:[],entries:[],receipts:[],conversions:[],connectors:[],logs:[],settings:{currency:"EUR",locale:"en",provider:"template",revision:0}};}
export function quote(plan:Plan,extras:Extras,budgetMinor:number){const lines:Invoice["lines"]=[{code:"plan",quantity:1,unitMinor:plan.priceMinor}];if(extras.projects)lines.push({code:"projects",quantity:extras.projects,unitMinor:2900});if(extras.materials)lines.push({code:"materials",quantity:extras.materials,unitMinor:3900});const recurring=lines.reduce((n,x)=>n+x.quantity*x.unitMinor,0);if(extras.landing)lines.push({code:"landing",quantity:1,unitMinor:14900});const oneOff=extras.landing?14900:0;return {lines,recurring,oneOff,invoiceMinor:recurring+oneOff,budgetMinor,totalMinor:recurring+oneOff+budgetMinor};}
export function latestPlans(plans:Plan[]){return planCodes.flatMap(code=>{const p=plans.filter(x=>x.code===code&&!x.archived).sort((a,b)=>b.version-a.version)[0];return p?[p]:[];});}
export function invoiceBalance(invoice:Invoice,entries:Billing["entries"]){const relevant=entries.filter(x=>x.invoiceId===invoice.id&&x.tenantId===invoice.tenantId),paid=relevant.filter(x=>x.kind==="payment").reduce((n,x)=>n+x.amountMinor,0),credits=relevant.filter(x=>x.kind==="credit").reduce((n,x)=>n+x.amountMinor,0);return {paid,credits,net:paid-credits,due:Math.max(0,invoice.totalMinor-paid),status:(paid===0?"open":credits===paid?"refunded":credits>0?"partialRefund":"paid") as "open"|"refunded"|"partialRefund"|"paid"};}
export function subscriptionFor(s:State,tenantId:string){return s.billing.subscriptions.find(x=>x.tenantId===tenantId);}
export function marketingBlocked(s:State,tenantId:string){const sub=subscriptionFor(s,tenantId);return !!sub&&sub.status!=="active";}
export function usage(s:State,tenantId:string,baseline=0){const active=s.projects.filter(x=>x.tenantId===tenantId&&x.status!=="archived"),ids=new Set(active.map(x=>x.id)),campaigns=s.marketing.campaigns.filter(x=>x.tenantId===tenantId);return {projects:active.length,campaigns:campaigns.filter(x=>ids.has(x.projectId)&&!["completed","cancelled"].includes(x.status)).length,materials:Math.max(0,s.marketing.content.filter(x=>x.tenantId===tenantId).length-baseline),allocated:campaigns.reduce((n,x)=>n+(ids.has(x.projectId)&&!["completed","cancelled"].includes(x.status)?x.budgetMinor:x.spentMinor),0),spent:campaigns.reduce((n,x)=>n+x.spentMinor,0),reserved:s.marketing.placements.filter(x=>x.tenantId===tenantId&&ids.has(x.projectId)&&x.status==="scheduled").reduce((n,x)=>n+x.costMinor,0)};}
export function limits(plan:Plan,extras:Extras){return {projects:plan.projects+extras.projects,campaigns:plan.campaigns,materials:plan.materials+extras.materials*10};}
export function entitlement(s:State,tenantId:string,kind:"projects"|"campaigns"|"materials"){const sub=subscriptionFor(s,tenantId);if(!sub)return true;const p=s.billing.plans.find(x=>x.id===sub.planId);return !!p&&sub.status==="active"&&usage(s,tenantId,sub.materialBaseline)[kind]<limits(p,sub.extras)[kind];}
export function crmReady(s:State,projectId:string,capability:Capability){const c=s.billing.connectors.find(x=>x.projectId===projectId&&x.kind==="beauty");return c?c.status==="connected"&&c.capabilities.includes(capability):!!s.client.connections.find(x=>x.projectId===projectId&&x.connected);}
export const billingCommand=z.discriminatedUnion("type",[
 z.object({type:z.literal("plan.version"),revision:rev,fields:planFields}),
 z.object({type:z.literal("plan.archive"),id,revision:rev}),
 z.object({type:z.literal("subscription.select"),revision:rev,planId:id,extras:extrasSchema,budgetMinor:money,key:id}),
 z.object({type:z.literal("subscription.renew"),revision:rev,outcome:z.enum(["success","failure"]),key:id}),
 z.object({type:z.literal("subscription.state"),revision:rev,status:z.enum(["suspended","cancelled"])}),
 z.object({type:z.literal("budget.set"),revision:rev,budgetMinor:money}),
 z.object({type:z.literal("invoice.pay"),id,key:id}),
 z.object({type:z.literal("invoice.credit"),id,key:id,amountMinor:money.min(1)}),
 z.object({type:z.literal("connector.connect"),projectId:id,revision:rev,kind:z.enum(connectorIds),capabilities:z.array(z.enum(capabilities)).min(1).max(3)}),
 z.object({type:z.literal("connector.state"),id,revision:rev,status:z.enum(["disconnected","expired","connected"])}),
 z.object({type:z.literal("connector.sync"),id,revision:rev,capability:z.enum(capabilities),outcome:z.enum(["success","failure"])}),
 z.object({type:z.literal("conversion.record"),connectorId:id,bookingId:id,kind:z.enum(["paid","refunded"]),key:id,classification:z.enum(["crm-fixture","synthetic"])}),
 z.object({type:z.literal("settings.save"),revision:rev,locale:settingsSchema.shape.locale,provider:settingsSchema.shape.provider})
]);
export type BillingCommand=z.infer<typeof billingCommand>;
