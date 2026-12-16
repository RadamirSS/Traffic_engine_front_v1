import {z} from "zod";
export const goals=["traffic","booking","lead","sale","registration","awareness"] as const;
export const channels=["editorial","creator","search","ads","social"] as const;
export const languages=["en","it","ru","uk","fr","de","es"] as const;
export const formats=["post","story","video","article"] as const;
export const templates=["service","offer","educational"] as const;
const id=z.string().min(1),rev=z.number().int().nonnegative(),money=z.number().int().min(0).max(10000000),date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/),name=z.string().trim().min(2).max(100);
const scope={id,tenantId:id,projectId:id,revision:rev};
export const offerSchema=z.object({...scope,name,priceMinor:money.max(1000000),available:z.boolean(),duration:z.number().int().min(5).max(480).optional(),priority:z.number().int().min(1).max(5).optional(),source:z.enum(["manual","crm"]).optional()});
export const destinationSchema=z.object({...scope,domain:z.string().regex(/^[a-z0-9-]+\.invalid$/),verified:z.boolean()});
export const channelSchema=z.object({...scope,kind:z.enum(channels),name,authorized:z.boolean()});
export const campaignFields=z.object({name,goal:z.enum(goals),offerId:id,destinationId:id,channelIds:z.array(id).min(1).max(5),audience:z.string().trim().min(2).max(120),locale:z.enum(languages),start:date,end:date,budgetMinor:money,mode:z.enum(["manual","review","preapproved"])});
export const campaignSchema=campaignFields.extend({...scope,status:z.enum(["draft","preparing","review","approved","scheduled","active","paused","completed","cancelled"]),spentMinor:money});
export const assetSchema=z.object({...scope,name,mime:z.enum(["image/png","image/jpeg","image/webp","video/mp4"]),preview:z.string().max(2800000),rights:z.boolean(),archived:z.boolean()});
export const contentSchema=z.object({...scope,campaignId:id,title:name,body:z.string().trim().min(1).max(3000),locale:z.enum(languages),format:z.enum(formats),template:z.enum(templates),assetId:id.optional(),status:z.enum(["draft","review","approved","rejected"]),approvedBy:id.optional(),feedback:z.string().max(500).optional()});
export const placementSchema=z.object({...scope,campaignId:id,contentId:id,contentRevision:rev,channelId:id,date,costMinor:money,status:z.enum(["scheduled","delivered","cancelled","failed"])});
export const outcomeSchema=z.object({...scope,campaignId:id,placementId:id,channelId:id,day:date,classification:z.literal("marketing"),visits:rev,conversions:rev,revenueMinor:money,costMinor:money});
export const ruleSchema=z.object({...scope,campaignId:id,trigger:z.enum(["offerUnavailable","budgetReached"]),enabled:z.boolean(),action:z.literal("pause")});
export const brandSchema=z.object({...scope,name,color:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
export const marketingSchema=z.object({brands:z.array(brandSchema).default([]),offers:z.array(offerSchema),destinations:z.array(destinationSchema),channels:z.array(channelSchema),campaigns:z.array(campaignSchema),assets:z.array(assetSchema),content:z.array(contentSchema),placements:z.array(placementSchema),outcomes:z.array(outcomeSchema),rules:z.array(ruleSchema)});
export type Marketing=z.infer<typeof marketingSchema>;
export type Campaign=z.infer<typeof campaignSchema>;
export type CampaignFields=z.infer<typeof campaignFields>;
export type Content=z.infer<typeof contentSchema>;
export type Placement=z.infer<typeof placementSchema>;
export const deliveryCost=500;
export function seedMarketing():Marketing{return {brands:[],offers:[],destinations:[],channels:[],campaigns:[],assets:[],content:[],placements:[],outcomes:[],rules:[]};}
export const marketingCommand=z.discriminatedUnion("type",[
 z.object({type:z.literal("project.setup"),projectId:id,revision:rev}),
 z.object({type:z.literal("brand.save"),projectId:id,revision:rev,name,color:brandSchema.shape.color}),
 z.object({type:z.literal("offer.update"),id,revision:rev,priceMinor:money,available:z.boolean()}),
 z.object({type:z.literal("destination.verify"),id,revision:rev,verified:z.boolean()}),
 z.object({type:z.literal("channel.authorize"),id,revision:rev,authorized:z.boolean()}),
 z.object({type:z.literal("campaign.create"),projectId:id,revision:rev,fields:campaignFields}),
 z.object({type:z.literal("campaign.edit"),id,revision:rev,fields:campaignFields}),
 z.object({type:z.literal("campaign.state"),id,revision:rev,status:z.enum(["paused","active","completed","cancelled"])}),
 z.object({type:z.literal("asset.add"),projectId:id,name,mime:assetSchema.shape.mime,preview:assetSchema.shape.preview,rights:z.boolean()}),
 z.object({type:z.literal("asset.update"),id,revision:rev,rights:z.boolean(),archived:z.boolean()}),
 z.object({type:z.literal("content.create"),campaignId:id,revision:rev,locale:z.enum(languages),format:z.enum(formats),template:z.enum(templates),assetId:id.optional()}),
 z.object({type:z.literal("content.edit"),id,revision:rev,title:name,body:contentSchema.shape.body,assetId:id.optional()}),
 z.object({type:z.literal("content.review"),id,revision:rev,decision:z.enum(["submit","approve","reject"]),feedback:z.string().max(500).optional()}),
 z.object({type:z.literal("placement.schedule"),campaignId:id,revision:rev,contentId:id,channelId:id,date}),
 z.object({type:z.literal("placement.reschedule"),id,revision:rev,date}),
 z.object({type:z.literal("placement.cancel"),id,revision:rev}),
 z.object({type:z.literal("placement.advance"),id,revision:rev,outcome:z.enum(["delivered","failed"])}),
 z.object({type:z.literal("rule.create"),campaignId:id,revision:rev,trigger:z.enum(["offerUnavailable","budgetReached"])}),
 z.object({type:z.literal("rule.toggle"),id,revision:rev,enabled:z.boolean()}),
 z.object({type:z.literal("rule.evaluate"),id,revision:rev})
]);
export type MarketingCommand=z.infer<typeof marketingCommand>;
export function totals(rows:Marketing["outcomes"]){return rows.reduce((a,e)=>({visits:a.visits+e.visits,conversions:a.conversions+e.conversions,revenueMinor:a.revenueMinor+e.revenueMinor,costMinor:a.costMinor+e.costMinor}),{visits:0,conversions:0,revenueMinor:0,costMinor:0});}
export function ruleMatches(m:Marketing,r:Marketing["rules"][number]){const c=m.campaigns.find(x=>x.id===r.campaignId);if(!c)return false;return r.trigger==="offerUnavailable"?!m.offers.find(x=>x.id===c.offerId)?.available:c.spentMinor+deliveryCost>c.budgetMinor;}
export function validPreview(mime:string,preview:string){return preview.startsWith("data:"+mime+";base64,")&&/^[A-Za-z0-9+/]+={0,2}$/.test(preview.slice(preview.indexOf(",")+1));}
