import {z} from "zod";
const id=z.string().min(1),rev=z.number().int().nonnegative(),name=z.string().trim().min(2).max(100),money=z.number().int().min(0).max(10000000);
export const profileFields=z.object({name,kind:z.enum(["master","salon","business"]),city:name,goal:z.enum(["traffic","booking","lead","sale"]),locale:z.enum(["en","it","ru","uk","fr","de","es"]),budgetMinor:money,discountMax:z.number().int().min(0).max(50),automation:z.boolean(),notifications:z.boolean(),plan:z.enum(["starter","business","professional"]),brandColor:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
export const profileSchema=profileFields.extend({id,tenantId:id,projectId:id,revision:rev,paused:z.boolean()});
export const connectionSchema=z.object({id,tenantId:id,projectId:id,revision:rev,connected:z.boolean(),imports:z.number().int().nonnegative()});
export const bookingSchema=z.object({id,tenantId:id,projectId:id,campaignId:id,offerId:id,customerRef:id,revision:rev,status:z.enum(["booked","cancelled","completed","paid","refunded"]),amountMinor:money,classification:z.literal("crm-fixture"),newCustomer:z.boolean()});
export const seatSchema=z.object({id,name,role:z.enum(["manager","editor","viewer"]),active:z.boolean(),revision:rev});
export const requestSchema=z.object({id,tenantId:id,projectId:id,placementId:id,date:z.string(),revision:rev,status:z.enum(["pending","accepted","rejected"])});
export const inviteSchema=z.object({id,tenantId:id,code:z.enum(["master-demo","salon-demo"]),revision:rev,status:z.enum(["pending","accepted","rejected"])});
export const clientSchema=z.object({invites:z.array(inviteSchema).default([]),profiles:z.array(profileSchema),connections:z.array(connectionSchema),bookings:z.array(bookingSchema),seats:z.array(seatSchema),requests:z.array(requestSchema)});
export type ClientData=z.infer<typeof clientSchema>;
export type ProfileFields=z.infer<typeof profileFields>;
export type Profile=z.infer<typeof profileSchema>;
export type Booking=z.infer<typeof bookingSchema>;
export const plans={starter:9900,business:19900,professional:39900} as const;
export function seedClient():ClientData{return {invites:[],profiles:[],connections:[],bookings:[],seats:[],requests:[]};}
export const clientCommand=z.discriminatedUnion("type",[
 z.object({type:z.literal("profile.save"),projectId:id,revision:rev,fields:profileFields,domain:z.string().regex(/^[a-z0-9-]{2,60}\.invalid$/)}),
 z.object({type:z.literal("marketing.pause"),projectId:id,revision:rev,paused:z.boolean()}),
 z.object({type:z.literal("service.create"),projectId:id,revision:rev,name,priceMinor:money.max(1000000),duration:z.number().int().min(5).max(480),priority:z.number().int().min(1).max(5),available:z.boolean()}),
 z.object({type:z.literal("service.edit"),id,revision:rev,name,priceMinor:money.max(1000000),duration:z.number().int().min(5).max(480),priority:z.number().int().min(1).max(5),available:z.boolean()}),
 z.object({type:z.literal("service.priority"),id,revision:rev,priority:z.number().int().min(1).max(5)}),
 z.object({type:z.literal("crm.availability"),id,revision:rev,available:z.boolean()}),
 z.object({type:z.literal("agency.request"),code:inviteSchema.shape.code,revision:rev}),
 z.object({type:z.literal("agency.decide"),id,revision:rev,accepted:z.boolean()}),
 z.object({type:z.literal("crm.connect"),projectId:id,revision:rev,connected:z.boolean()}),
 z.object({type:z.literal("crm.import"),projectId:id,revision:rev}),
 z.object({type:z.literal("booking.create"),campaignId:id,revision:rev,customer:z.enum(["first","returning"])}),
 z.object({type:z.literal("booking.advance"),id,revision:rev,status:z.enum(["cancelled","completed","paid","refunded"])}),
 z.object({type:z.literal("agency.grant"),tenantId:id,revision:rev,granted:z.boolean()}),
 z.object({type:z.literal("seat.create"),revision:rev,name,role:seatSchema.shape.role}),
 z.object({type:z.literal("seat.edit"),id,revision:rev,role:seatSchema.shape.role,active:z.boolean()}),
 z.object({type:z.literal("calendar.request"),placementId:id,revision:rev,date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/)}),
 z.object({type:z.literal("calendar.resolve"),id,revision:rev,accepted:z.boolean()})
]);
export type ClientCommand=z.infer<typeof clientCommand>;
export function bookingTotals(rows:Booking[]){const paid=rows.filter(x=>x.status==="paid"),unique=new Set(paid.filter(x=>x.newCustomer).map(x=>x.customerRef));return {bookings:rows.length,cancelled:rows.filter(x=>x.status==="cancelled").length,completed:rows.filter(x=>["completed","paid","refunded"].includes(x.status)).length,paid:paid.length,newClients:unique.size,revenueMinor:paid.reduce((n,x)=>n+x.amountMinor,0)};}
