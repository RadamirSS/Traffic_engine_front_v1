import {describe,it,expect} from "vitest";
import {locales,keys as mainKeys,t} from "../../src/i18n/messages";
import {keys as controlKeys,ct} from "../../src/i18n/control";
import {keys as marketingKeys,mt} from "../../src/i18n/marketing";
import {keys as clientKeys,wt} from "../../src/i18n/client";
import {keys as billingKeys,bt} from "../../src/i18n/billing";
import {publicKeys,pt} from "../../src/i18n/public";
import {seed} from "../../src/demo/seed";
import {decode,MemoryStorage} from "../../src/demo/storage";
import {DemoAdapter} from "../../src/demo/adapter";
describe("commercial release",()=>{
 it("all declared keys resolve across all seven languages",()=>{for(const l of locales){for(const k of mainKeys)expect(t(l,k)).toBeTruthy();for(const k of controlKeys)expect(ct(l,k)).toBeTruthy();for(const k of marketingKeys)expect(mt(l,k)).toBeTruthy();for(const k of clientKeys)expect(wt(l,k)).toBeTruthy();for(const k of billingKeys)expect(bt(l,k)).toBeTruthy();for(const k of publicKeys)expect(pt(l,k)).toBeTruthy();}expect(locales).toHaveLength(7);});
 it("migrates schema versions 1 to 4, preserving tenant data and CRM capability mapping",()=>{for(const version of [1,2,3,4]){const value=structuredClone(seed()) as unknown as Record<string,unknown>;value.schemaVersion=version;delete value.billing;if(version<4)delete value.client;if(version<3)delete value.marketing;if(version<2)delete value.control;const migrated=decode(value);expect(migrated.schemaVersion).toBe(5);expect(migrated.tenants).toHaveLength(4);expect(migrated.billing.plans).toHaveLength(4);}const v4=seed();v4.client.connections.push({id:"old-crm",tenantId:"master",projectId:"p-master",revision:2,connected:true,imports:1});const migrated=decode({...v4,schemaVersion:4,billing:undefined});expect(migrated.billing.connectors[0]).toMatchObject({kind:"beauty",status:"connected",syncs:1});expect(migrated.billing.connectors[0].capabilities).toEqual(["services","availability","bookings"]);});
 it("reset restores domain fixtures and rejects non-admin reset",async()=>{const store=new MemoryStorage(),api=new DemoAdapter(store);await api.rename({personaId:"admin",tenantId:"internal"},"p-internal",{name:"Changed",expectedRevision:0});expect(await api.reset("master")).toEqual({ok:false,code:"FORBIDDEN"});expect((await store.read()).projects[0].name).toBe("Changed");expect(await api.reset("admin")).toEqual({ok:true,data:true});const s=await store.read();expect(s.projects[0].name).toBe("Traffic Engine Website");expect(s.billing.invoices).toHaveLength(0);expect(s.audit).toHaveLength(0);});
});