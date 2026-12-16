"use client";
import {useId,cloneElement,type ReactElement} from "react";
import type {BillingCommand} from "../../domain/billing";
import type {BillingMessage} from "../../i18n/billing";
export type Run=(cmd:BillingCommand)=>Promise<boolean>;
export type Tr=(key:BillingMessage)=>string;
export function Field({name,children}:{name:string;children:ReactElement<{id?:string;"aria-label"?:string}>}){const id=useId();return <div className="control-field"><label htmlFor={id}>{name}</label>{cloneElement(children,{id,"aria-label":name})}</div>;}
export const cents=(x:string)=>Math.round(Number(x)*100);
export const requestKey=()=>crypto.randomUUID();
