import type {BillingView} from "../../demo/billing-adapter";
import {invoiceBalance} from "../../domain/billing";
export function financeSummary(d:BillingView){return d.invoices.reduce((a,x)=>{const b=invoiceBalance(x,d.entries);return {due:a.due+b.due,net:a.net+b.net,credits:a.credits+b.credits,count:a.count+1};},{due:0,net:0,credits:0,count:0});}
export function invoiceTransactions(d:BillingView,id:string){const invoice=d.invoices.find(x=>x.id===id);return invoice?d.entries.filter(x=>x.invoiceId===id&&x.tenantId===invoice.tenantId).slice().reverse():[];}
