import {create} from "zustand";
import {detectLocale,type Locale} from "../i18n/messages";
type Theme="light"|"dark"|"system";
type Preferences={locale:Locale;theme:Theme;persona:string;tenant:string;project:string};
const KEY="te:v1:preferences";
const defaults:Preferences={locale:"en",theme:"system",persona:"admin",tenant:"internal",project:""};
function read():Preferences{try{const p=JSON.parse(localStorage.getItem(KEY)??"{}");return {locale:detectLocale(typeof p.locale==="string"?p.locale:navigator.language),theme:["light","dark","system"].includes(p.theme)?p.theme:"system",persona:typeof p.persona==="string"?p.persona:defaults.persona,tenant:typeof p.tenant==="string"?p.tenant:defaults.tenant,project:typeof p.project==="string"?p.project:""};}catch{return {...defaults,locale:detectLocale(navigator.language)};}}
export const usePreferences=create<Preferences&{ready:boolean;load:()=>void;update:(p:Partial<Preferences>)=>void}>((set,get)=>({...defaults,ready:false,load:()=>set({...read(),ready:true}),update:p=>{const current=get();const next={locale:current.locale,theme:current.theme,persona:current.persona,tenant:current.tenant,project:current.project,...p};set(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}}}));
