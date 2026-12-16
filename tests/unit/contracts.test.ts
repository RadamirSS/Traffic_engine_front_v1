import {describe,it,expect} from "vitest";
import spec from "../../contracts/openapi.json";
import {commandSchema} from "../../src/domain/control";
import {marketingCommand} from "../../src/domain/marketing";
import {clientCommand} from "../../src/domain/client";
import {billingCommand} from "../../src/domain/billing";
describe("draft contract inventory",()=>{it("covers every local command discriminator",()=>{const pairs=[[commandSchema,spec.components.schemas.ControlCommand],[marketingCommand,spec.components.schemas.MarketingCommand],[clientCommand,spec.components.schemas.ClientCommand],[billingCommand,spec.components.schemas.BillingCommand]] as const;for(const [domain,contract] of pairs){expect(contract.oneOf.map(x=>x.properties.type.const).sort()).toEqual(domain.options.map(x=>x.shape.type.value).sort());}expect(spec.servers[0].url.endsWith(".invalid")).toBe(true);});});
