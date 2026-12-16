"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import Link from "next/link";
import {Building2,Palette,BriefcaseBusiness,ShieldCheck,ArrowUpRight,ArrowRight,LayoutDashboard,Target,FileCheck2,CalendarDays,ChartNoAxesCombined,Image,Share2,Globe,Workflow,Settings,Plug,Wallet,Users,Smartphone,ListChecks,Activity,CircleHelp,Bell,Menu,Search,X,CheckCircle2,Server,Receipt,FileText,LockKeyhole,SlidersHorizontal,type LucideIcon} from "lucide-react";
import {at,type AppMessage} from "../i18n/apps";
import {t,type Locale,type Message} from "../i18n/messages";
import type {Persona,Role} from "../domain/model";
import {apps,appRoles,href,navigation,pageAllowed,type AppId,type Page} from "./app-navigation";
import {AttentionAdapter,type Attention,type AttentionKind} from "../demo/attention-adapter";
import {BrowserStorage} from "../demo/storage";
import {Card,Status} from "./ui";
const adapter=new AttentionAdapter(new BrowserStorage());
const appIcons:Record<AppId,LucideIcon>={business:Building2,studio:Palette,agency:BriefcaseBusiness,control:ShieldCheck};
const pageIcons:Partial<Record<Page,LucideIcon>>={overview:LayoutDashboard,campaigns:Target,content:FileCheck2,calendar:CalendarDays,analytics:ChartNoAxesCombined,projects:Building2,assets:Image,media:Share2,sources:Globe,automation:Workflow,settings:Settings,integrations:Plug,billing:Wallet,onboarding:ListChecks,customers:Users,devices:Smartphone,jobs:ListChecks,qa:ShieldCheck,monitoring:Activity,finance:Wallet,plans:Receipt,subscriptions:FileText,ai:SlidersHorizontal,security:LockKeyhole,clients:Building2,team:Users,reports:ChartNoAxesCombined};
const label=(locale:Locale,page:Page)=>at(locale,page as AppMessage);
const description=(locale:Locale,page:Page)=>at(locale,(page+"D") as AppMessage);
export function AppCenter({locale,people,onPersona}:{locale:Locale;people:Persona[];onPersona:(id:string,path?:string,tenant?:string)=>void}){
 const options:Record<AppId,{id:string;text:AppMessage;tenant?:string}[]>={business:[{id:"master",text:"master"},{id:"salon",text:"salon"}],studio:[{id:"admin",text:"enter",tenant:"master"}],agency:[{id:"agency",text:"enter"}],control:[{id:"admin",text:"enter"}]};
 const roleKey:Record<string,Message>={master:"masterRole",salon:"salonRole",agency:"agencyRole",admin:"adminRole"};
 return <section className="app-center" id="applications"><div className="section-lead"><p className="eyebrow">Traffic Engine</p><h2>{at(locale,"appCenter")}</h2><p>{at(locale,"appIntro")}</p></div><div className="app-grid">{apps.map(app=>{const Icon=appIcons[app];return <article className={"app-tile app-tile-"+app} key={app}><span className="app-icon"><Icon size={28} aria-hidden="true"/></span><h3>{at(locale,app)}</h3><p>{at(locale,(app+"D") as AppMessage)}</p><div className="app-entry-actions">{options[app].map(o=><button key={o.id} className="primary" aria-label={app==="studio"?at(locale,"studio"):app==="control"?t(locale,"adminRole"):t(locale,roleKey[o.id])} disabled={!people.some(p=>p.id===o.id)} onClick={()=>onPersona(o.id,href(app,"overview"),o.tenant)}>{at(locale,o.text)}<ArrowUpRight size={16} aria-hidden="true"/></button>)}</div></article>;})}</div><p className="app-disclaimer">{at(locale,"appNote")}</p></section>;
}
export function AppNavigation({app,role,page,locale,onNavigate}:{app:AppId;role:Role;page:Page;locale:Locale;onNavigate:()=>void}){
 const Icon=appIcons[app];
 return <><div className="app-side-title"><Icon size={25} aria-hidden="true"/><strong>{at(locale,app)}</strong></div><nav aria-label={t(locale,"navigation")}>{navigation(app,role).map(group=><div className="app-nav-group" key={group.id}><span>{at(locale,group.id as AppMessage)}</span>{group.pages.map(p=>{const Item=pageIcons[p]??FileText;return <Link key={p} href={href(app,p)} aria-current={page===p?"page":undefined} onClick={onNavigate}><Item size={19} aria-hidden="true"/><span>{label(locale,p)}</span></Link>;})}</div>)}</nav></>;
}
export function MobileNavigation({app,role,page,locale,onMore}:{app:AppId;role:Role;page:Page;locale:Locale;onMore:()=>void}){
 const priority:Record<AppId,Page[]>={business:["overview","campaigns","content","calendar"],studio:["overview","campaigns","content","calendar"],agency:["overview","clients","reports"],control:["overview","customers","qa","finance"]};
 const available=priority[app].filter(p=>pageAllowed(role,app,p));
 return <nav className="app-bottom-nav" aria-label={at(locale,"work")}>{available.map(p=>{const Icon=pageIcons[p]??FileText;return <Link key={p} aria-current={page===p?"page":undefined} href={href(app,p)}><Icon size={21}/><span>{label(locale,p)}</span></Link>;})}<button onClick={onMore}><Menu size={21}/><span>{at(locale,"more")}</span></button></nav>;
}
function useAttention(persona:string,tenant:string,projectId:string,epoch:number){const [data,setData]=useState<Attention[]>([]),[error,setError]=useState(false),[loading,setLoading]=useState(true);useEffect(()=>{let active=true;setLoading(true);setError(false);setData([]);adapter.view({personaId:persona,tenantId:tenant},projectId).then(r=>{if(!active)return;setLoading(false);if(r.ok)setData(r.data);else setError(true);});return()=>{active=false;};},[persona,tenant,projectId,epoch]);return {data,error,loading};}
function actionFor(kind:AttentionKind,role:Role):{app:AppId;page:Page}|undefined{
 const owner=role==="clientOwner"||role==="clientStaff",app=owner?"business":"studio";
 switch(kind){
 case "setupNeeded":return owner?{app:"business",page:"onboarding"}:{app:"control",page:"projects"};
 case "reviewNeeded":return {app,page:"content"};
 case "calendarNeeded":return {app,page:"calendar"};
 case "connectionNeeded":return {app:owner?"business":"control",page:"integrations"};
 case "renewalNeeded":return owner?{app:"business",page:"billing"}:{app:"control",page:"subscriptions"};
 case "qaNeeded":return {app:"control",page:"jobs"};
 }
}
function AttentionRows({data,error,loading,role,locale,onNavigate}:{data:Attention[];error:boolean;loading:boolean;role:Role;locale:Locale;onNavigate?:()=>void}){
 if(loading)return <Status>{t(locale,"loading")}</Status>;
 if(error)return <Status kind="error">{t(locale,"UNAVAILABLE")}</Status>;
 const rows=data.flatMap(x=>{const target=actionFor(x.kind,role);return target&&pageAllowed(role,target.app,target.page)?[{...x,...target}]:[];});
 return rows.length?<div className="attention-rows">{rows.map(x=><Link className="attention-row" key={x.kind} href={href(x.app,x.page)} onClick={onNavigate}><span className="attention-count">{x.count}</span><span>{at(locale,x.kind)}</span><ArrowRight size={17} aria-hidden="true"/></Link>)}</div>:<p className="attention-empty"><CheckCircle2 size={19} aria-hidden="true"/>{at(locale,"noAttention")}</p>;
}
function ToolDialog({title,children,onClose,locale}:{title:string;children:ReactNode;onClose:()=>void;locale:Locale}){
 const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=ref.current,previous=document.activeElement;el?.showModal();return()=>{el?.close();if(previous instanceof HTMLElement&&previous.isConnected)previous.focus();};},[]);
 return <dialog ref={ref} className="app-tool-dialog" aria-label={title} onCancel={e=>{e.preventDefault();onClose();}}><div className="tool-dialog-head"><h2>{title}</h2><button aria-label={at(locale,"close")} onClick={onClose}><X size={21}/></button></div>{children}</dialog>;
}
export function WorkspaceTools({app,role,locale,persona,tenant,projectId,people,personaKeys,epoch,onPersona}:{app:AppId;role:Role;locale:Locale;persona:string;tenant:string;projectId:string;people:Persona[];personaKeys:Record<string,Message>;epoch:number;onPersona:(id:string)=>void}){
 const [open,setOpen]=useState<"help"|"attention"|null>(null),[query,setQuery]=useState(""),attention=useAttention(persona,tenant,projectId,epoch);
 const entries=apps.filter(a=>appRoles[a].includes(role)).flatMap(a=>navigation(a,role).flatMap(g=>g.pages.map(p=>({app:a,page:p,name:label(locale,p),description:description(locale,p)}))));
 const visible=entries.filter(x=>(x.name+" "+x.description+" "+at(locale,x.app)).toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale)));
 const count=attention.data.reduce((n,x)=>n+x.count,0);
 return <><div className="workspace-tools">{apps.filter(a=>a!==app&&appRoles[a].includes(role)).map(a=>{const Icon=appIcons[a];return <Link className="app-tool-button app-context-switch" key={a} href={href(a,"overview")} aria-label={at(locale,a)} title={at(locale,a)}><Icon size={19}/></Link>;})}<Link className="app-tool-button" href="/demo" aria-label={at(locale,"switchApps")} title={at(locale,"switchApps")}><Server size={19}/></Link><button className="app-tool-button" onClick={()=>setOpen("attention")} aria-label={at(locale,"attention")}><Bell size={20}/>{count>0&&<span className="tool-count">{count}</span>}</button><button className="app-tool-button" onClick={()=>{setQuery("");setOpen("help");}} aria-label={at(locale,"help")}><CircleHelp size={20}/></button><label className="demo-role"><span className="role-label">{at(locale,"demoRole")}</span><select aria-label={t(locale,"persona")} value={persona} onChange={e=>{setOpen(null);onPersona(e.target.value);}}>{people.map(p=><option key={p.id} value={p.id}>{t(locale,personaKeys[p.id])}</option>)}</select></label></div>
 {open==="help"&&<ToolDialog locale={locale} title={at(locale,"help")} onClose={()=>setOpen(null)}><p>{at(locale,"helpIntro")}</p><label className="help-search"><Search size={18}/><input autoFocus aria-label={at(locale,"searchHelp")} placeholder={at(locale,"searchHelp")} value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="help-results">{visible.map(x=><Link key={x.app+":"+x.page} href={href(x.app,x.page)} onClick={()=>setOpen(null)}><div><small>{at(locale,x.app)}</small><strong>{x.name}</strong><p>{x.description}</p></div><ArrowRight size={18}/></Link>)}{!visible.length&&<Status>{at(locale,"noMatch")}</Status>}</div><Link className="control-link" href="/demo" onClick={()=>setOpen(null)}>{at(locale,"guideTitle")}</Link></ToolDialog>}
 {open==="attention"&&<ToolDialog locale={locale} title={at(locale,"attention")} onClose={()=>setOpen(null)}><p>{at(locale,app==="agency"?"portfolioScope":"scopeHint")}</p><AttentionRows {...attention} role={role} locale={locale} onNavigate={()=>setOpen(null)}/></ToolDialog>}</>;
}
export function AttentionPanel({app,role,persona,tenant,projectId,locale,epoch}:{app:AppId;role:Role;persona:string;tenant:string;projectId:string;locale:Locale;epoch:number}){
 const attention=useAttention(persona,tenant,projectId,epoch),next:Record<AppId,Page[]>={business:["onboarding","campaigns","content","billing"],studio:["campaigns","content","calendar","analytics"],agency:["clients","reports","team"],control:["customers","projects","qa","finance"]};
 return <Card className="app-attention"><div className="control-heading"><h2>{at(locale,"attention")}</h2><Bell size={19} aria-hidden="true"/></div><AttentionRows {...attention} role={role} locale={locale}/><div className="app-quick-actions">{next[app].filter(p=>pageAllowed(role,app,p)).map(p=>{const Icon=pageIcons[p]??FileText;return <Link key={p} href={href(app,p)}><Icon size={18}/><span>{label(locale,p)}</span><ArrowRight size={15}/></Link>;})}</div></Card>;
}
export function PageIntro({locale,page,app,role}:{locale:Locale;page:Page;app:AppId;role:Role}){
 const next:Partial<Record<Page,Page>>={onboarding:"projects",projects:"campaigns",campaigns:"content",content:"calendar",calendar:"analytics",customers:"projects",devices:"qa",qa:"jobs",jobs:"monitoring",plans:"subscriptions",subscriptions:"finance",clients:"reports"};
 const n=next[page];return <div className="page-intro"><div><strong>{at(locale,"pageHelp")}</strong><p>{description(locale,page)}</p></div>{n&&pageAllowed(role,app,n)&&<Link className="page-next" href={href(app,n)}>{at(locale,"nextAction")}: {label(locale,n)}<ArrowRight size={16}/></Link>}</div>;
}
