import type {ControlView} from "../../demo/control-adapter";
import {groups,active,compatible,type Job} from "../../domain/control";
import type {Project} from "../../domain/model";
export function fleetSummary(d:ControlView,group?:string){
 const devices=d.devices.filter(x=>!group||x.group===group),busy=new Set(d.busyDeviceIds);
 return {total:devices.length,available:devices.filter(x=>x.status==="ready"&&!busy.has(x.id)).length,busy:devices.filter(x=>busy.has(x.id)).length,maintenance:devices.filter(x=>x.status==="maintenance").length,offline:devices.filter(x=>x.status==="offline").length};
}
export function groupSummaries(d:ControlView){return groups.map(group=>({group,...fleetSummary(d,group)}));}
export function testReadiness(d:ControlView,project:Project|undefined,profile:Job["profile"],group:Job["group"]){
 const authorized=!!project?.target&&project.target.owner===project.tenantId,valid=authorized&&!!project?.target&&compatible(project.target.fixture,profile),ready=d.devices.filter(x=>x.group===group&&x.status==="ready").length,queue=project?d.jobs.filter(j=>j.tenantId===project.tenantId&&active(j)).length:0;
 return {authorized,valid,queue,full:queue>=8,available:fleetSummary(d,group).available,ready,halted:d.halted,costMinor:profile==="load"?180:75,canQueue:authorized&&valid&&!d.halted&&queue<8&&ready>0};
}
export function deviceHistory(d:ControlView,id:string){return d.jobs.filter(j=>j.deviceId===id).slice().reverse();}
export function jobActivity(d:ControlView,j:Job){return d.audit.filter(a=>a.tenantId===j.tenantId&&a.projectId===j.projectId&&a.entityId===j.id).slice().reverse();}
