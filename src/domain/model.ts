import {z} from "zod";
import {controlSchema,targetSchema} from "./control";
import {marketingSchema} from "./marketing";
import {clientSchema} from "./client";
import {billingSchema} from "./billing";
export const roles=["admin","operator","editor","finance","clientOwner","clientStaff","agencyOwner","analyst"] as const;
export type Role=typeof roles[number];
export type Workspace="admin"|"client"|"partner";
export const clock="2026-12-16T12:00:00.000Z";
const id=z.string().min(1);
export const tenantSchema=z.object({id,name:z.string().min(1),kind:z.enum(["internal","client","agency"]),status:z.enum(["active","archived"]).optional(),owner:z.string().optional(),revision:z.number().int().optional()});
export const projectSchema=z.object({id,tenantId:id,name:z.string().trim().min(2).max(80),vertical:z.enum(["beauty","automotive","property","internal"]),revision:z.number().int().nonnegative(),updatedAt:z.string().datetime(),status:z.enum(["active","archived"]).optional(),goal:z.enum(["traffic","booking","lead","sale"]).optional(),locale:z.enum(["en","it","ru","uk","fr","de","es"]).optional(),target:targetSchema.optional()});
export const personaSchema=z.object({id,role:z.enum(roles),name:z.string(),tenantIds:z.array(id)});
export const eventSchema=z.object({id,tenantId:id,projectId:id,classification:z.enum(["marketing","synthetic"]),visits:z.number().int().nonnegative(),conversions:z.number().int().nonnegative(),revenueMinor:z.number().int().nonnegative(),day:z.string()});
export const auditSchema=z.object({id,tenantId:id,actor:id,projectId:z.string(),action:z.string(),entityId:z.string().optional(),at:z.string().datetime()});
export const stateSchema=z.object({schemaVersion:z.literal(5),revision:z.number().int().nonnegative(),tenants:z.array(tenantSchema),projects:z.array(projectSchema),personas:z.array(personaSchema),events:z.array(eventSchema),audit:z.array(auditSchema),control:controlSchema,marketing:marketingSchema,client:clientSchema,billing:billingSchema});
export type State=z.infer<typeof stateSchema>; export type Project=z.infer<typeof projectSchema>; export type Persona=z.infer<typeof personaSchema>;
export type Context={personaId:string;tenantId:string};
export type ErrorCode="FORBIDDEN"|"NOT_FOUND"|"VALIDATION"|"CONFLICT"|"UNAVAILABLE"|"INVALID_TARGET"|"LIMIT_EXCEEDED"|"UNAPPROVED"|"BUDGET_EXHAUSTED";
export type Result<T>={ok:true;data:T}|{ok:false;code:ErrorCode};
export const renameSchema=z.object({name:z.string().trim().min(2).max(80),expectedRevision:z.number().int().nonnegative()});
export function workspaceFor(role:Role):Workspace {return role==="agencyOwner"?"partner":role==="clientOwner"||role==="clientStaff"?"client":"admin";}
export function allowedTenant(persona:Persona,tenantId:string){return persona.role==="admin"||persona.tenantIds.includes(tenantId);}
export function canRename(persona:Persona){return persona.role==="admin"||persona.role==="clientOwner";}
export function aggregate(events:State["events"]){const marketing=events.filter(e=>e.classification==="marketing");return marketing.reduce((a,e)=>({visits:a.visits+e.visits,conversions:a.conversions+e.conversions,revenueMinor:a.revenueMinor+e.revenueMinor}),{visits:0,conversions:0,revenueMinor:0});}
