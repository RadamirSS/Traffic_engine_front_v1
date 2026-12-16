import {z} from "zod";
export const profiles=["mobile","booking","accessibility","links","instrumentation","load"] as const;
export const fixtures=["mobile-sandbox","booking-sandbox","analytics-sandbox"] as const;
export const groups=["android-a","android-b"] as const;
export const deviceSchema=z.object({id:z.string(),group:z.enum(groups),model:z.string(),status:z.enum(["ready","maintenance","offline"]),temperature:z.number(),battery:z.number(),revision:z.number().int()});
export const targetSchema=z.object({fixture:z.enum(fixtures),approvedBy:z.string(),approvedAt:z.string(),owner:z.string()});
export const jobSchema=z.object({id:z.string(),tenantId:z.string(),projectId:z.string(),fixture:z.enum(fixtures),profile:z.enum(profiles),group:z.enum(groups),status:z.enum(["queued","running","succeeded","failed","cancelled"]),revision:z.number().int(),attempt:z.number().int(),parentId:z.string().optional(),costMinor:z.number().int().nonnegative(),classification:z.literal("synthetic"),report:z.enum(["pass","fail","cancelled"]).optional(),createdAt:z.string(),deviceId:z.string().optional()});
export const controlSchema=z.object({devices:z.array(deviceSchema),jobs:z.array(jobSchema),halted:z.boolean()});
export type Control=z.infer<typeof controlSchema>;
export type Job=z.infer<typeof jobSchema>;
export const active=(j:Job)=>j.status==="queued"||j.status==="running";
export const compatible=(fixture:typeof fixtures[number],profile:typeof profiles[number])=>fixture==="mobile-sandbox"?["mobile","accessibility","links"].includes(profile):fixture==="booking-sandbox"?["booking","accessibility","links"].includes(profile):["instrumentation","load"].includes(profile);
export function seedControl():Control{return {halted:false,jobs:[],devices:Array.from({length:12},(_,i)=>({id:"device-"+String(i+1).padStart(2,"0"),group:i<6?"android-a":"android-b",model:i%2?"Pixel 7 (fixture)":"Galaxy A54 (fixture)",status:i===5?"offline":i===11?"maintenance":"ready",temperature:27+i%5,battery:75+i%20,revision:0}))};}
const name=z.string().trim().min(2).max(80), rev=z.number().int().nonnegative(),id=z.string().min(1);
export const commandSchema=z.discriminatedUnion("type",[
 z.object({type:z.literal("tenant.create"),name,kind:z.enum(["client","internal","agency"]),owner:z.enum(["master","salon","agency","admin"])}),
 z.object({type:z.literal("tenant.edit"),id,name,owner:z.enum(["master","salon","agency","admin"]),revision:rev}),
 z.object({type:z.literal("tenant.archive"),id,revision:rev}),
 z.object({type:z.literal("project.create"),tenantId:id,name,vertical:z.enum(["beauty","automotive","property","internal"]),goal:z.enum(["traffic","booking","lead","sale"]),locale:z.enum(["en","it","ru","uk","fr","de","es"])}),
 z.object({type:z.literal("project.edit"),id,name,vertical:z.enum(["beauty","automotive","property","internal"]),goal:z.enum(["traffic","booking","lead","sale"]),locale:z.enum(["en","it","ru","uk","fr","de","es"]),revision:rev}),
 z.object({type:z.literal("project.archive"),id,revision:rev}),
 z.object({type:z.literal("target.assign"),id,fixture:z.enum(fixtures),revision:rev}),
 z.object({type:z.literal("target.revoke"),id,revision:rev}),
 z.object({type:z.literal("device.status"),id,status:z.enum(["ready","maintenance","offline"]),revision:rev}),
 z.object({type:z.literal("job.create"),projectId:id,profile:z.enum(profiles),group:z.enum(groups),revision:rev}),
 z.object({type:z.literal("job.start"),id,revision:rev}),
 z.object({type:z.literal("job.finish"),id,revision:rev,outcome:z.enum(["pass","fail"])}),
 z.object({type:z.literal("job.cancel"),id,revision:rev}),
 z.object({type:z.literal("job.retry"),id,revision:rev}),
 z.object({type:z.literal("emergency.stop"),revision:rev}),
 z.object({type:z.literal("emergency.resume"),revision:rev})
]);
export type Command=z.infer<typeof commandSchema>;
