"use client";
import {useState,type ReactNode} from "react";
import {CalendarDays,ChevronLeft,ChevronRight,Plus} from "lucide-react";
import {Card,Status} from "../../components/ui";
import {mt} from "../../i18n/marketing";
import {ux} from "../../i18n/workspace";
import {t,type Locale} from "../../i18n/messages";
import type {Marketing,Placement} from "../../domain/marketing";
import {calendarDays,moveDate,fixtureDay,type CalendarMode} from "./workflow";
export function PublicationCalendar({m,locale,renderPlacement,renderSchedule,operator}:{m:Marketing;locale:Locale;renderPlacement:(x:Placement)=>ReactNode;renderSchedule?:(day:string)=>ReactNode;operator:boolean}){
 const [mode,setMode]=useState<CalendarMode>("week"),[day,setDay]=useState(fixtureDay),[campaign,setCampaign]=useState("all"),[channel,setChannel]=useState("all"),[selected,setSelected]=useState(""),[showSchedule,setShowSchedule]=useState(false);
 const tr=(k:Parameters<typeof mt>[1])=>mt(locale,k),x=(k:Parameters<typeof ux>[1])=>ux(locale,k);
 const days=calendarDays(day,mode),rows=m.placements.filter(p=>(campaign==="all"||p.campaignId===campaign)&&(channel==="all"||p.channelId===channel)).slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
 const visible=rows.filter(p=>mode==="list"||days.includes(p.date)),chosen=visible.find(p=>p.id===selected),show=chosen?[chosen]:visible;
 const fmt=(value:string,options:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat(locale,{...options,timeZone:"UTC"}).format(new Date(value+"T12:00:00Z"));
 const title=mode==="month"?fmt(day,{month:"long",year:"numeric"}):mode==="week"?fmt(days[0],{day:"numeric",month:"short"})+" – "+fmt(days[6],{day:"numeric",month:"short",year:"numeric"}):mode==="day"?fmt(day,{weekday:"long",day:"numeric",month:"long",year:"numeric"}):x("list");
 const change=(value:string)=>{if(/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(new Date(value+"T12:00:00Z").getTime())){setDay(value);setSelected("");}};
 const choose=(p:Placement)=>{setSelected(p.id);setShowSchedule(false);};
 return <Card className="calendar-workspace"><div className="control-heading"><div><h2><CalendarDays size={20}/>{tr("schedule")}</h2><p className="muted">{x("calendarD")} · {x("dateOnly")}</p></div>{operator&&renderSchedule&&<button className="primary" onClick={()=>{setShowSchedule(v=>!v);setSelected("");}}><Plus size={16}/>{x("newPlacement")}</button>}</div>
 <div className="ux-toolbar"><div className="ux-segments" aria-label={x("period")}>{(["day","week","month","list"] as const).map(v=><button key={v} aria-pressed={mode===v} onClick={()=>{setMode(v);setSelected("");}}>{x(v)}</button>)}</div><div className="actions"><button aria-label={x("previous")} onClick={()=>change(moveDate(day,mode,-1))}><ChevronLeft size={17}/></button><button onClick={()=>change(fixtureDay)}>{x("today")}</button><button aria-label={x("next")} onClick={()=>change(moveDate(day,mode,1))}><ChevronRight size={17}/></button></div></div>
 <div className="calendar-filters"><label>{x("selectDay")}<input type="date" aria-label={x("selectDay")} value={day} onChange={e=>change(e.target.value)}/></label><label>{tr("selectCampaign")}<select aria-label={tr("selectCampaign")+" · "+x("period")} value={campaign} onChange={e=>{setCampaign(e.target.value);setSelected("");}}><option value="all">{tr("allCampaigns")}</option>{m.campaigns.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label>{tr("channels")}<select aria-label={tr("channels")+" · "+x("period")} value={channel} onChange={e=>{setChannel(e.target.value);setSelected("");}}><option value="all">{tr("allChannels")}</option>{m.channels.map(c=><option key={c.id} value={c.id}>{tr(c.kind)}</option>)}</select></label></div>
 <h3 className="calendar-period">{title}</h3>
 {mode!=="list"&&<div className={"publication-grid "+mode}>{days.map(d=>{const events=rows.filter(p=>p.date===d);return <div key={d} className={"calendar-cell "+(d===day?"chosen ":"")+(mode==="month"&&d.slice(0,7)!==day.slice(0,7)?"other-month":"")}><button className="calendar-day" aria-pressed={d===day} aria-label={fmt(d,{dateStyle:"full"})} onClick={()=>{change(d);if(mode==="month"||mode==="week")setMode("day");}}><span>{fmt(d,{weekday:"short"})}</span><strong>{Number(d.slice(8))}</strong></button>{events.map(p=><button className={"calendar-event "+p.status} key={p.id} aria-pressed={selected===p.id} title={m.content.find(c=>c.id===p.contentId)?.title??p.id} aria-label={x("openPlacement")+" "+p.date+" "+(m.content.find(c=>c.id===p.contentId)?.title??p.id)+" · "+tr(p.status)} onClick={()=>choose(p)}><span className="calendar-event-dot"/><span>{m.content.find(c=>c.id===p.contentId)?.title??p.id}</span></button>)}</div>;})}</div>}
 {showSchedule&&operator&&renderSchedule&&<div className="calendar-schedule"><div className="control-heading"><h3>{x("newPlacement")} · {day}</h3><button onClick={()=>setShowSchedule(false)}>{t(locale,"close")}</button></div>{renderSchedule(day)}</div>}
 <div className="control-heading calendar-detail-head"><h3>{chosen?x("openPlacement"):tr("history")}</h3>{chosen&&<button onClick={()=>setSelected("")}>{x("list")}</button>}</div>
 {show.length?show.map(renderPlacement):<Status>{x("noPlacements")}</Status>}</Card>;
}
