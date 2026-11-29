import test,{beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import ts from 'typescript';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('../drizzle/0001_sharp_lady_ursula.sql',import.meta.url),'utf8'));
const adapter={
  prepare(sql){return {bind(...values){return makeStatement(sql,values);},...makeStatement(sql,[])};},
  async batch(statements){return statements.map(s=>s.execute());}
};
function makeStatement(sql,values){return {execute(){const statement=db.prepare(sql);if(sql.startsWith('SELECT'))return {results:statement.all(...values)};return {results:[],meta:{changes:statement.run(...values).changes}};},async run(){return this.execute();},async first(){return this.execute().results[0]??null;}};}
globalThis.__visitorTestEnv={DB:adapter,ANALYTICS_SALT:'unit-test-salt',ADMIN_EMAIL:'owner@example.com'};
globalThis.__visitorTestUser=null;
const moduleUrl=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const transpile=path=>ts.transpileModule(readFileSync(new URL('../'+path,import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const metricsUrl=moduleUrl(transpile('lib/visitor-metrics.ts'));
const authUrl=moduleUrl(transpile('lib/studio-auth.ts').replace('import { env } from "cloudflare:workers";','const env=globalThis.__visitorTestEnv;').replace('import { getChatGPTUser } from "@/app/chatgpt-auth";','const getChatGPTUser=async()=>globalThis.__visitorTestUser;'));
function replacements(source){return source.replace(/import \{\s*env\s*\} from "cloudflare:workers";/,'const env=globalThis.__visitorTestEnv;').replaceAll('"@/lib/visitor-metrics"',JSON.stringify(metricsUrl)).replaceAll('"@/lib/studio-auth"',JSON.stringify(authUrl));}
const statsUrl=moduleUrl(replacements(transpile('lib/visitor-stats.ts')));
const {getVisitorStats}=await import(statsUrl);
const {visitorDay,isTrackedPath,referralHost,recentVisitorDays}=await import(metricsUrl);
const {POST,GET:getPublicCount}=await import(moduleUrl(replacements(transpile('app/api/visits/route.ts')).replace('"@/lib/visitor-stats"',JSON.stringify(statsUrl))));
const {GET}=await import(moduleUrl(replacements(transpile('app/api/studio/visitors/route.ts')).replace('"@/lib/visitor-stats"',JSON.stringify(statsUrl))));
const origin='https://mysterytarotcard.com';
const payload=()=>({id:crypto.randomUUID(),path:'/pages/reading',referrer:'https://search.example/private?q=secret'});
const request=(body=payload(),headers={})=>new Request(origin+'/api/visits',{method:'POST',headers:{origin,'content-type':'application/json','user-agent':'Example browser','cf-connecting-ip':'192.0.2.1',...headers},body:typeof body==='string'?body:JSON.stringify(body)});
beforeEach(()=>{db.exec('DELETE FROM page_views');globalThis.__visitorTestUser=null;});
test('repeat page views count separately, retries deduplicate, daily visitors are estimated',async()=>{const body=payload();assert.equal((await POST(request(body))).status,204);await POST(request(body));await POST(request());let stats=await getVisitorStats();assert.equal(stats.today.views,2);assert.equal(stats.today.visitors,1);await POST(request(payload(),{'cf-connecting-ip':'192.0.2.2'}));stats=await getVisitorStats();assert.equal(stats.today.visitors,2);assert.equal(stats.active5Minutes,2);assert.equal(stats.daily.length,30);assert.equal(stats.pages[0].path,'/pages/reading');});
test('public count exposes only today’s estimated visitors',async()=>{
  db.prepare('INSERT INTO page_views VALUES (?,?,?,?,?,?,?)').run('old','2020-01-01','key','/','','',Date.now());
  const empty=await getPublicCount();
  assert.deepEqual(await empty.json(),{visitorsToday:0});
  await POST(request());
  await POST(request());
  const response=await getPublicCount();
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{visitorsToday:1});
});

test('stores no raw address or referrer query',async()=>{await POST(request());const row=db.prepare('SELECT * FROM page_views').get();assert.equal(row.referrer,'search.example');assert.match(row.visitor_key,/^[0-9a-f]{64}$/);assert.ok(!JSON.stringify(row).includes('192.0.2.1'));assert.ok(!JSON.stringify(row).includes('secret'));});
test('privacy signals, common bots, missing edge address, and signed-in owner are excluded',async()=>{for(const headers of [{dnt:'1'},{'sec-gpc':'1'},{'user-agent':'Googlebot'},{'cf-connecting-ip':''}])assert.equal((await POST(request(payload(),headers))).status,204);globalThis.__visitorTestUser={email:'OWNER@example.com'};assert.equal((await POST(request())).status,204);assert.equal((await getVisitorStats()).today.views,0);});
test('private routes, query strings, bad events, oversized and foreign requests are rejected',async()=>{for(const path of ['/studio','/studio/visitors','/account','/pages/reading?question=secret','//elsewhere','/api/enquiries'])assert.equal((await POST(request({...payload(),path}))).status,400);assert.equal((await POST(request(payload(),{origin:'https://other.example'}))).status,403);assert.equal((await POST(request('{'))).status,400);assert.equal((await POST(request('x'.repeat(2049)))).status,413);assert.equal((await getVisitorStats()).today.views,0);});
test('viewer statistics require the owner identity',async()=>{assert.equal((await GET()).status,403);globalThis.__visitorTestUser={email:'visitor@example.com'};assert.equal((await GET()).status,403);globalThis.__visitorTestUser={email:'owner@example.com'};const response=await GET();assert.equal(response.status,200);assert.match(response.headers.get('cache-control'),/no-store/);assert.equal((await response.json()).today.views,0);});
test('old page views expire while existing recent records remain',async()=>{db.prepare('INSERT INTO page_views VALUES (?,?,?,?,?,?,?)').run('old','2020-01-01','key','/','','',Date.now()-91*86400000);await POST(request());assert.equal(db.prepare('SELECT count(*) n FROM page_views').get().n,1);});
test('daily buckets use Eastern time, calendar dates cross year boundaries correctly',()=>{assert.equal(visitorDay(Date.parse('2026-10-23T02:00:00Z')),'2026-10-22');assert.deepEqual(recentVisitorDays('2027-01-01',3),['2026-12-30','2026-12-31','2027-01-01']);assert.equal(isTrackedPath('/pages/card/the-star'),true);assert.equal(referralHost(origin+'/pages/decks',origin),'');});

test('uses the hosting country header when request.cf is unavailable',async()=>{await POST(request(payload(),{'cf-ipcountry':'BG'}));assert.equal((await getVisitorStats()).recent[0].country,'BG');});
test('unknown and malformed country headers are not stored',async()=>{for(const code of ['XX','<script>','USA'])await POST(request(payload(),{'cf-ipcountry':code}));assert.ok((await getVisitorStats()).recent.every(row=>row.country===''));});
