// In-memory worlds exercise the same overview without files, a model or a server.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {view} from '../web/views.js';
import {
  settingSection, mapSetup, mapSection, fullMap, pointInfo, pointForm, pointChange
} from '../web/atlas.js';

const log = {id:'log', kind:'note', title:'Route <notes>', family:'primary',
  status:'analyzed', summary:'Sleds pass at <low tide>.'};
const chart = {id:'chart', kind:'file', title:'Draft & key', family:'visual',
  filename:'draft.PNG', status:'analyzed', summary:'The pass is on the east shore.'};
const setting = {actor:'ai', updated_at:'2026-02-01T00:00:00Z', stale:false,
  title:'<Tidal pass>', text:'Crossing & access', source_ids:[log.id],
  facts:[{title:'East <shore>', text:'Exact depths <unknown>.', source_ids:[chart.id, log.id]}]};
const task = {id:'check', title:'Confirm <depth>', kind:'task', status:'doing'};
const point = {title:'<Pier>', detail:'"High" & <dry>', x:1/3, y:0.5, task_id:task.id};
const map = {title:'Survey "A"', source_id:chart.id, points:[point]};
const world = {id:'first', revision:8, name:'Tidewood', description:'', sources:[log,chart],
  claims:[], tasks:[task], events:[], setting};

test('empty libraries and pending material offer a starting point without invented results',()=>{
  const empty=settingSection({sources:[]});
  const pending=settingSection({sources:[{...log,status:'pending'}]});
  assert.match(empty,/data-action="add"/);
  assert.match(pending,/data-id="sources"/);
  assert.doesNotMatch(empty+pending,/资料摘录|AI 整理|low tide|data-action="source"/);
});

test('one reviewed source can supply a labeled excerpt but never a synthesis',()=>{
  const html=settingSection({sources:[log,{...chart,status:'pending'}]});
  assert.match(html,/资料摘录/);
  assert.match(html,/Sleds pass at &lt;low tide&gt;/);
  assert.match(html,/data-action="source" data-id="log"/);
  assert.doesNotMatch(html,/east shore|data-id="chart"|<low tide>|AI 整理 ·/);
});

test('summary and details preserve separate source links and surface stale or missing evidence',()=>{
  const html=settingSection(world);
  const [lead,fact]=html.split('<details');
  assert.match(lead,/&lt;Tidal pass&gt;[^]*Crossing &amp; access/);
  assert.match(lead,/data-id="log"[^]*Route &lt;notes&gt;/);
  assert.doesNotMatch(lead,/data-id="chart"/);
  assert.match(fact,/East &lt;shore&gt;[^]*Exact depths &lt;unknown&gt;/);
  assert.match(fact,/data-id="chart"[^]*Draft &amp; key[^]*data-id="log"/);
  assert.match(html,/AI 整理/);
  assert.match(html,/引用 2 份资料/);
  const partial=settingSection({...world,sources:[...world.sources,{id:'unread',status:'pending'}]});
  assert.match(partial,/引用 2 份资料 · 另有 1 份待分析/);
  assert.doesNotMatch(html,/待复核|来源缺失/);
  const stale=settingSection({...world,setting:{...setting,stale:true},sources:[log]});
  assert.match(stale,/待复核/);
  assert.match(stale,/来源缺失/);
  assert.doesNotMatch(stale,/data-id="chart"/);
});

test('only a selected working map leads the overview, even for identically named worlds',()=>{
  const research=view(world,'overview');
  const design=view({...world,id:'other',map_overview:map},'overview');
  assert.match(research,/世界设定/);
  assert.doesNotMatch(research,/地图概览|\/map\?v=/);
  assert.match(design,/地图概览[^]*关键工作点[^]*世界设定/);
  assert.match(design,/src="\/api\/worlds\/other\/map\?v=chart"/);
  assert.doesNotMatch(design,/\/first\/map/);
});

test('map pins, index and point detail reflect the current task independently of the image',()=>{
  const w={...world,map_overview:map};
  for(const html of [mapSection(w),fullMap(w)]) {
    assert.match(html,/alt="Survey &quot;A&quot;"/);
    assert.match(html,/map-pin doing[^]*left:33\.333333%;top:50%/);
    assert.match(html,/aria-label="工作点 1，&lt;Pier&gt;"/);
  }
  const info=pointInfo(w,'0');
  assert.match(info,/进行中/);
  assert.match(info,/&quot;High&quot; &amp; &lt;dry&gt;/);
  assert.match(info,/data-action="task" data-id="check"[^]*Confirm &lt;depth&gt;/);
  const done={...w,tasks:[{...task,status:'done'}]};
  assert.match(mapSection(done),/map-pin done[^]*已完成/);
  assert.match(pointInfo(done,'0'),/已完成/);
  assert.doesNotMatch(mapSection(done)+info,/<Pier>|<depth>|<dry>/);
});

test('point edits retain the original precision, allow edge positions and preserve other pins',()=>{
  const w={...world,map_overview:map};
  const before=structuredClone(w);
  const form=pointForm(w,'0');
  assert.match(form,/name="x"[^>]*value="33\.333333"/);
  assert.match(form,/value="check" selected/);
  const edit=pointChange(w,'0',{x:'33.333333',y:'50',title:'Dock',detail:'',task_id:''});
  assert.deepEqual(edit,{action:'map_overview',expected_revision:w.revision,source_id:chart.id,
    title:map.title,points:[{x:1/3,y:0.5,title:'Dock',detail:''}]});
  const edge=pointChange(w,'',{x:'0',y:'100',title:'Bench',detail:'',task_id:task.id});
  assert.deepEqual(edge.points,[point,{x:0,y:1,title:'Bench',detail:'',task_id:task.id}]);
  const next={...w,map_overview:{...map,points:edge.points},revision:9};
  assert.match(mapSection(next),/left:0%;top:100%/);
  const removed=pointChange(next,'0',null);
  assert.deepEqual(removed.points,[edge.points[1]]);
  assert.equal(removed.expected_revision,next.revision);
  assert.equal(next.map_overview.points.length,2);
  assert.deepEqual(w,before);
});

test('a duplicate upload selects the reused record even when the old filename lacks an extension',()=>{
  const prior={...chart,id:'prior',filename:'original',title:'Earlier scan'};
  const w={...world,map_overview:map,_duplicate:true,sources:[...world.sources,prior]};
  const html=mapSetup(w,prior.id);
  assert.match(html,/value="prior" selected>Earlier scan/);
  assert.doesNotMatch(html,/value="chart" selected/);
  assert.throws(()=>mapSetup(w,'unknown'));
  assert.match(mapSetup({...w,sources:[log]}),/data-action="map-upload"/);
});
