import {stateSchema,type State} from "../domain/model";
import {seed} from "./seed";
import {seedControl} from "../domain/control";
import {seedMarketing} from "../domain/marketing";
const DB="traffic-engine-v1", STORE="domain", KEY="state";
export interface Storage {read():Promise<State>; mutate<T>(fn:(state:State)=>{state:State;result:T}):Promise<T>;}
export class MemoryStorage implements Storage {private value=seed(); async read(){return structuredClone(this.value);} async mutate<T>(fn:(state:State)=>{state:State;result:T}){const next=fn(structuredClone(this.value));this.value=structuredClone(stateSchema.parse(next.state));return next.result;}}
function open():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{req.result.createObjectStore(STORE);req.result.createObjectStore("assets");};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error("blocked"));});}
function decode(value:unknown):State{if(value===undefined)return seed();if(typeof value==="object"&&value!==null&&"schemaVersion" in value&&value.schemaVersion===1)return stateSchema.parse({...value,schemaVersion:3,control:seedControl(),marketing:seedMarketing()});if(typeof value==="object"&&value!==null&&"schemaVersion" in value&&value.schemaVersion===2)return stateSchema.parse({...value,schemaVersion:3,marketing:seedMarketing()});return stateSchema.parse(value);}
export class BrowserStorage implements Storage {
 async read():Promise<State>{const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readonly");const req=tx.objectStore(STORE).get(KEY);req.onsuccess=()=>{try{resolve(decode(req.result));}catch(e){reject(e);}};req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();tx.onabort=()=>{db.close();reject(tx.error);};});}
 async mutate<T>(fn:(state:State)=>{state:State;result:T}):Promise<T>{const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite"),store=tx.objectStore(STORE);let result:T;let changed=false;const req=store.get(KEY);req.onsuccess=()=>{try{const current=decode(req.result);const next=fn(current);result=next.result;changed=next.state!==current;if(changed)store.put(stateSchema.parse(next.state),KEY);}catch(e){reject(e);tx.abort();}};tx.oncomplete=()=>{db.close();if(changed){try{localStorage.setItem("te:v1:revision",crypto.randomUUID());}catch{}}resolve(result);};tx.onabort=()=>{db.close();reject(tx.error);};tx.onerror=()=>reject(tx.error);});}
}
