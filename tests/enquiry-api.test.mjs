import test,{beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import ts from 'typescript';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('../drizzle/0000_lean_blade.sql',import.meta.url),'utf8'));
globalThis.__tarotTestEnv = {
  DB: {
    prepare(sql) {
      const statement = db.prepare(sql);
      return {
        bind(...values) {
          return {
            async first() { return statement.get(...values) || null; },
            async run() { return { meta: { changes: Number(statement.run(...values).changes) } }; }
          };
        }
      };
    }
  }
};
const moduleUrl=text=>'data:text/javascript;base64,'+Buffer.from(text).toString('base64');
let source=ts.transpileModule(readFileSync(new URL('../app/api/enquiries/route.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
source=source.replace('import { env } from "cloudflare:workers";','const env=globalThis.__tarotTestEnv;').replace('"@/lib/enquiry-validation.mjs"',JSON.stringify(new URL('../lib/enquiry-validation.mjs',import.meta.url).href));
const {POST}=await import(moduleUrl(source));
const origin='https://mysterytarotcard.com';
const payload=()=>({requestId:crypto.randomUUID(),kind:'contact',name:'Test visitor',email:'test@example.com',message:'Please tell me about these cards.',details:{},consent:true});
const request=(body,headers={})=>new Request(origin+'/api/enquiries',{method:'POST',headers:{origin,'content-type':'application/json','cf-connecting-ip':'192.0.2.1',...headers},body:typeof body==='string'?body:JSON.stringify(body)});
beforeEach(()=>db.exec('DELETE FROM enquiries'));
test('enquiry persists, and a retried request has one record',async()=>{const data=payload();const first=await POST(request(data));assert.equal(first.status,201);const retry=await POST(request(data));assert.equal(retry.status,200);assert.deepEqual(await retry.json(),await first.json());assert.equal(db.prepare('SELECT count(*) n FROM enquiries').get().n,1);assert.equal(db.prepare('SELECT consent FROM enquiries').get().consent,1);});
test('cross-origin, malformed, oversized and missing consent submissions write nothing',async()=>{assert.equal((await POST(request(payload(),{origin:'https://foreign.example'}))).status,403);assert.equal((await POST(request('{'))).status,400);assert.equal((await POST(request('x'.repeat(12001)))).status,413);assert.equal((await POST(request({...payload(),consent:false}))).status,400);assert.equal((await POST(request({...payload(),website:'spam.example'}))).status,400);assert.equal(db.prepare('SELECT count(*) n FROM enquiries').get().n,0);});
test('rapid repeated submissions are limited, a separate source is unaffected',async()=>{for(let n=0;n<5;n++)assert.equal((await POST(request(payload()))).status,201);assert.equal((await POST(request(payload()))).status,429);assert.equal((await POST(request(payload(),{'cf-connecting-ip':'192.0.2.2'}))).status,201);});
test('database failure returns an honest error, never a success',async()=>{const original=globalThis.__tarotTestEnv.DB;globalThis.__tarotTestEnv.DB=undefined;assert.equal((await POST(request(payload()))).status,503);globalThis.__tarotTestEnv.DB=original;});
