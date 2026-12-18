import type {Campaign,Marketing} from "../../domain/marketing";
import type {State} from "../../domain/model";
export function campaignSlice(m:Marketing,campaign:Campaign):Marketing {
 const scope=(x:{projectId:string;tenantId:string})=>x.projectId===campaign.projectId&&x.tenantId===campaign.tenantId;
 const id=campaign.id;
 return {...m,brands:m.brands.filter(scope),offers:m.offers.filter(x=>scope(x)&&x.id===campaign.offerId),destinations:m.destinations.filter(x=>scope(x)&&x.id===campaign.destinationId),channels:m.channels.filter(x=>scope(x)&&campaign.channelIds.includes(x.id)),campaigns:m.campaigns.filter(x=>scope(x)&&x.id===id),assets:m.assets.filter(scope),content:m.content.filter(x=>scope(x)&&x.campaignId===id),placements:m.placements.filter(x=>scope(x)&&x.campaignId===id),outcomes:m.outcomes.filter(x=>scope(x)&&x.campaignId===id),rules:m.rules.filter(x=>scope(x)&&x.campaignId===id)};
}
export function readiness(m:Marketing,c:Campaign){const s=campaignSlice(m,c);return [s.offers.some(x=>x.available)&&s.destinations.some(x=>x.verified),c.channelIds.length>0&&c.channelIds.every(id=>s.channels.some(x=>x.id===id&&x.authorized)),s.content.some(x=>x.status==="approved"&&(!x.assetId||s.assets.some(a=>a.id===x.assetId&&a.rights&&!a.archived))),s.placements.some(x=>x.status==="scheduled"||x.status==="delivered"),s.outcomes.length>0];}
export function campaignActivity(m:Marketing,c:Campaign,audit:State["audit"]){const s=campaignSlice(m,c),ids=new Set([c.id,...s.content.map(x=>x.id),...s.placements.map(x=>x.id),...s.rules.map(x=>x.id)]);return audit.filter(x=>x.tenantId===c.tenantId&&x.projectId===c.projectId&&!!x.entityId&&ids.has(x.entityId)).slice().reverse();}
export function nextStep(m:Marketing,c:Campaign):"content"|"review"|"calendar"|"analytics"|"overview"{const checks=readiness(m,c),s=campaignSlice(m,c);if(["completed","cancelled","paused"].includes(c.status)||!checks[0]||!checks[1])return "overview";if(!checks[2])return s.content.some(x=>x.status==="review")?"review":"content";return checks[4]?"analytics":"calendar";}
export type CalendarMode="day"|"week"|"month"|"list";
export const fixtureDay="2026-12-16";
const parse=(day:string)=>new Date(day+"T12:00:00Z");
export function iso(d:Date){return d.toISOString().slice(0,10);}
export function addDays(day:string,amount:number){const d=parse(day);d.setUTCDate(d.getUTCDate()+amount);return iso(d);}
export function moveDate(day:string,mode:CalendarMode,dir:number){if(mode!=="month")return addDays(day,dir*(mode==="week"?7:1));const d=parse(day);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+dir);return iso(d);}
export function calendarDays(day:string,mode:CalendarMode):string[]{
 if(mode==="list")return [];
 if(mode==="day")return [day];
 const d=parse(day);if(mode==="month"){d.setUTCDate(1);const first=iso(d),start=addDays(first,-((d.getUTCDay()+6)%7));d.setUTCMonth(d.getUTCMonth()+1);d.setUTCDate(0);const last=iso(d),end=addDays(last,(7-d.getUTCDay())%7);const out:string[]=[];for(let x=start;x<=end;x=addDays(x,1))out.push(x);return out;}
 const start=addDays(day,-((d.getUTCDay()+6)%7));return Array.from({length:7},(_,i)=>addDays(start,i));
}
