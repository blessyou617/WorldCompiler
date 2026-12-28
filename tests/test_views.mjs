// Optional presentation checks. Run with Node 22, no packages or server needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { agentInfo, pages, results, view } from '../web/views.js';
import { coverForm, addForm, claimForm, sourceForm, taskForm, worldForm } from '../web/dialogs.js';
import { covers } from '../web/covers.js';

const sample = {
  id: 'local', name: 'North Inlet', description: 'Working copy', agent: null,
  sources: [{id: 's', kind: 'note', title: '<chart>', text: 'River & hill',
             family: 'primary', status: 'pending', created_at: '2026-01-01T00:00:00Z'}],
  claims: [{id: 'c', source_id: 's', text: 'Lighthouse west', locator: 'p. 1',
            basis: 'inference', status: 'disputed'}],
  tasks: [{id: 't', title: 'Missing legend', kind: 'request', status: 'open'}],
  events: [],
  coverage: Object.fromEntries(['primary', 'visual', 'community', 'analog']
    .map(family => [family, {status: 'unchecked', detail: ''}]))
};

test('the local shell provides its startup elements and every registered cover', () => {
  const shell = readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
  for (const [element,id] of [['header','bar'],['main','main'],['dialog','modal'],['div','toast']]) {
    assert.match(shell,new RegExp(`<${element}\\b[^>]* id="${id}"`));
  }
  for (const {url} of Object.values(covers)) {
    const art = readFileSync(new URL('../web'+url,import.meta.url));
    assert.ok(art.length > 0, url);
    assert.equal(art[0],url.endsWith('.png')?0x89:0xff, url);
  }
});

test('every view and all three source forms render without a running agent', () => {
  for (const page of Object.keys(pages)) assert.ok(view(sample, page).length > 0);
  assert.match(worldForm(), /name="name"/);
  for (const [kind, field] of [['file','file'], ['note','text'], ['link','url']]) {
    assert.ok(addForm(sample.tasks[0], kind).includes('name="' + field + '"'));
  }
  assert.match(view(sample, 'overview'), /查看资料请求/);
  assert.match(results(sample, 'tasks', {search:'',kind:'request',status:'open'}), /Missing legend/);
  for (const status of ['deferred', 'unavailable', 'done']) {
    const world = {...sample, tasks: [{...sample.tasks[0], status}]};
    assert.doesNotMatch(view(world, 'overview'), /查看资料请求|Missing legend/);
    assert.match(results(world, 'tasks', {search: ''}), /Missing legend/);
  }
});

test('disputes remain discoverable and source text is inert', () => {
  const html = results(sample, 'claims', {search: 'chart', status: 'disputed'});
  assert.match(html, /Lighthouse west/);
  assert.match(claimForm(sample, sample.claims[0]), /&lt;chart&gt;/);
  assert.doesNotMatch(results(sample, 'claims', {search:'', status:'verified'}), /Lighthouse west/);
  assert.match(sourceForm(sample, sample.sources[0]), /River &amp; hill/);
  const page = view({...sample, name:'<img onerror=alert()>'}, 'overview');
  assert.doesNotMatch(page, /<img\s+onerror=/);
  assert.match(page, /&lt;img onerror=alert\(\)&gt;/);
});

test('replying to the last open request leaves a route to work in progress', () => {
  const w={...sample,tasks:[{...sample.tasks[0],status:'doing',source_id:'s'}]};
  const filter={kind:'request',status:'open',search:''};
  assert.doesNotMatch(results(sample,'tasks',filter), /all-requests/);
  const cleared=results(w,'tasks',filter);
  assert.match(cleared, /还有 1 项进行中/);
  assert.match(cleared, /data-action="all-requests"/);
  assert.match(results(w,'tasks',{...filter,status:''}), /Missing legend[^]*已收到资料[^]*进行中/);
  assert.doesNotMatch(results(w,'tasks',{...filter,search:'other'}), /暂无待处理/);
});

test('working reports expire and waiting stays distinct from idle', () => {
  assert.equal(agentInfo(sample).state, 'idle');
  const report = {state:'working', text:'Checking sources', updated_at:new Date().toISOString()};
  assert.equal(agentInfo({agent: report}).state, 'working');
  const old = {...report, updated_at: new Date(Date.now() - 121000).toISOString()};
  assert.equal(agentInfo({agent: old}).state, 'stale');
  assert.equal(agentInfo({agent: {...old, state:'waiting'}}).state, 'waiting');
});

test('the overview counts requests without promoting their wording, even in older worlds', () => {
  const question = {...sample.tasks[0], title:'从哪里出发？', priority:'high', id:'q'};
  const event = {type:'task',task_id:question.id,text:question.title,created_at:'2026-02-01T10:00:00Z'};
  const w = {...sample, name:'星河高原', tasks:[...sample.tasks,question], events:[event]};
  const before=structuredClone(w);
  const html = view(w, 'overview');
  assert.match(html, /src="\/highlands.png"/);
  assert.doesNotMatch(html, /Missing legend|从哪里出发|直接回答|data-action="supply"/);
  assert.match(html, /data-action="requests"[^]*查看资料请求<\/span><b>2<\/b>/);
  assert.match(view(w,'history'), /从哪里出发？/);
  assert.match(results(w,'tasks',{search:'',kind:'request',status:'open'}), /从哪里出发？/);
  assert.match(taskForm(w,question), /data-action="supply" data-id="q"[^]*直接回答/);
  assert.match(taskForm(w,question), /data-action="move-idea" data-id="q"/);
  assert.match(html, /data-id="disputes"/);
  assert.match(view({...w,cover:'mist'},'tasks'), /src="\/mist.png"/);
  assert.match(coverForm(w), /value="auto" checked/);
  assert.match(coverForm({...w,cover:'custom'}), /value="custom" checked/);
  const afterReply = view({...w,tasks:[{...question,status:'doing',source_id:'s'}]},'overview');
  assert.doesNotMatch(afterReply, /data-action="supply"|查看资料请求/);
  assert.deepEqual(w,before);
});

test('optional prompts and responses stay in the library regardless of world name',()=>{
  const prompt={id:'p',kind:'prompt',title:'What would you enjoy?',text:'',created_at:'2026-02-01T10:00:00Z'};
  const note={...prompt,id:'n',kind:'note',prompt_id:prompt.id,title:'Riding a ferry',text:'At dusk.'};
  const w={...sample,tasks:[],ideas:[prompt,note],events:[{type:'idea',text:prompt.title,idea_id:prompt.id}]};
  for (const name of ['Peaktown','木风城','']) {
    const testWorld={...w,name};
    assert.equal(view(testWorld,'overview'),view({...testWorld,ideas:[],events:[]},'overview'));
    assert.match(view(testWorld,'ideas'),/Riding a ferry[^]*What would you enjoy/);
    assert.doesNotMatch(results(testWorld,'tasks',{search:''}), /ferry|enjoy/);
  }
});

test('a project-specific recommendation displays local artwork with an escaped explanation', () => {
  const w = {...sample,name:'Unknown world',cover:'auto',cover_suggestion:{
    version:'file.png', title:'Northern Pass', origin:'<photo> & team', reason:'The ridge above the port'
  }};
  assert.match(view(w,'overview'), /src="\/api\/worlds\/local\/cover\?suggestion=1&amp;v=file.png"/);
  const dialog=coverForm({...w,cover:'mist'});
  assert.match(dialog,/Northern Pass/);
  assert.match(dialog,/&lt;photo&gt; &amp; team/);
  assert.match(dialog,/The ridge above the port/);
  assert.match(dialog,/value="mist" checked/);
  assert.doesNotMatch(view({...w,cover:'mist'},'overview'), /cover\?suggestion/);
});

test('navigation keeps the research tools discoverable across subpages', () => {
  for (const page of ['sources','claims','coverage']) {
    const html = view(sample,page);
    assert.match(html, /data-id="sources" aria-current="page"/);
    assert.match(html, /地理证据/);
    assert.match(html, /调查覆盖/);
  }
  const idle = view({...sample,tasks:[],sources:[],claims:[]},'overview');
  assert.match(idle, /世界设定[^]*从第一份资料开始/);
  assert.doesNotMatch(idle, /任务已清空|data-action="supply"|查看资料请求|NaN|undefined/);
  const routine = {...sample.tasks[0],kind:'task',title:'Review scale'};
  assert.doesNotMatch(view({...sample,tasks:[routine]},'overview'), /Review scale|查看资料请求/);
});
