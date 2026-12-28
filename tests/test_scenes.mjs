import {test} from 'node:test';
import assert from 'node:assert/strict';
import {currentScenes,scenePage,sceneResults,sceneForm,sceneDetail,sceneData,updateSceneChecks} from '../web/scenes.js';
import {view,results} from '../web/views.js';
import {placeDetail} from '../web/geography.js';
import {ideaForm} from '../web/ideas.js';

const first={id:'first',actor:'owner',created_at:'2026-01-02',kind:'memory',title:'记忆中的墨坊',text:'忽明忽暗。'};
const design={...first,id:'design',kind:'design',title:'从桥上看',text:'试一试高处的视角。'};
const current={...first,id:'last',replaces:first.id,kind:'source',title:'水上光斑',text:'船过时，天花板暗了下来。',
  scope:'旧版',place_id:'north',target_id:'south',viewpoint:'靠窗坐着',landmark:'南岸白墙',
  atmosphere:'木头的味道',weather:'晴天',lighting:'水面反光',reveal:'转角后看见河面',invitation:'想循着光去找船',
  checks:{terrain:{result:'clear',detail:'河岸较低'},weather:{result:'unknown',detail:'能见度不详'}},
  idea_id:'note',claim_ids:['c'],stale:true};
const w={
  name:'灯河',tasks:[],events:[],relations:[],
  scenes:[first,design,current],
  ideas:[{id:'note',kind:'note',title:'追光'},{id:'prompt',kind:'prompt',title:'喜欢哪段路？'}],
  places:[{id:'north',name:'墨坊',claim_ids:['c']},{id:'south',name:'墨坊',claim_ids:['c']}],
  sources:[{id:'s',title:'画册',kind:'note',family:'visual',status:'analyzed',edition:'初印'},
    {id:'p',title:'未分析',kind:'note',family:'primary',status:'pending'}],
  claims:[{id:'c',source_id:'s',text:'南墙可见',basis:'observation',locator:'插页 4',status:'disputed'},
    {id:'d',source_id:'p',text:'暂不可选',basis:'statement',locator:'上卷',status:'pending'}]
};

function fields(values={}) {
  const data=new FormData();
  for(const [key,value] of Object.entries({title:first.title,kind:'memory',text:first.text,...values})) data.append(key,value);
  return data;
}

test('a memory can start in an older project without places, checks or citations',()=>{
  assert.match(scenePage({}),/data-action="new-scene"/);
  assert.match(sceneResults({}),/一段记忆/);
  const html=sceneForm({});
  assert.match(html,/data-form="scene"/);
  assert.match(html,/先分析资料并记录直接记载或观测/);
  assert.match(html,/value="memory" selected/);
  assert.doesNotMatch(html,/name="replaces"|name="idea_id"|name="place_id"/);
  const text='  灯灭了。\n耳边还有船声。\n';
  assert.deepEqual(sceneData(fields({text,place_id:'',target_id:'',idea_id:'',weather_result:'',weather_detail:' '})),
    {action:'scene',title:first.title,kind:'memory',text,claim_ids:[],checks:{}});
});

test('listing filters current scenes by detail, linked place, origin and review flag without modifying history',()=>{
  const before=structuredClone(w);
  assert.deepEqual(currentScenes(w),[design,current]);
  assert.match(scenePage(w),/场景与氛围 · 2/);
  const list=sceneResults(w);
  assert.match(list,/需复核[^]*水上光斑[^]*探索假设 · 想循着光去找船[^]*设计构想/);
  assert.doesNotMatch(list,/记忆中的墨坊/);
  for(const filter of [{search:' 墨坊 '},{search:'木头'},{search:'反光'},{search:'转角'},{kind:'source'},{status:'stale'}]) {
    const html=sceneResults(w,filter);
    assert.match(html,/data-action="scene" data-id="last"/);
    assert.doesNotMatch(html,/data-id="design"/);
  }
  assert.match(sceneResults(w,{kind:'design',status:'stale'}),/没有符合条件/);
  assert.deepEqual(w,before);
});

test('details distinguish an unchecked factor from missing measurements and trace current evidence and versions',()=>{
  const html=sceneDetail(w,current);
  assert.match(html,/探索假设/);
  assert.match(html,/河岸较低[^]*data-action="claim" data-id="c"[^]*前景遮挡/);
  assert.match(html,/地形起伏[^]*不受阻[^]*河岸较低[^]*前景遮挡[^]*未核查[^]*天气[^]*资料不足[^]*能见度不详/);
  assert.match(html,/有争议[^]*南墙可见[^]*画册 · 初印 · 插页 4/);
  assert.doesNotMatch(html,/已采纳|已核实/);
  for(const [action,id] of [['place','north'],['place','south'],['claim','c'],['source','s'],['idea','note'],
    ['scene','first'],['revise-scene','last']]) assert.ok(html.includes(`data-action="${action}" data-id="${id}"`));
  const history=sceneDetail(w,first);
  assert.match(history,/历史版本[^]*data-action="scene" data-id="last"/);
  assert.doesNotMatch(history,/revise-scene/);
});

test('forms carry linked defaults, preserve all revision fields and exclude unreviewed sources and prompts',()=>{
  assert.match(sceneForm(w,null,{idea_id:'note'}),/value="design" selected[^]*value="note" selected/);
  assert.match(sceneForm(w,null,{place_id:'north'}),/value="north" selected/);
  const html=sceneForm(w,current);
  assert.match(html,/探索假设/);
  assert.match(html,/沿用场景的唯一证据/);
  assert.match(html,/至少要引用一条直接记载或观测/);
  assert.match(html,/name="replaces" value="last"/);
  assert.match(html,/value="north" selected>墨坊 · north[^]*value="south" selected>墨坊 · south/);
  for(const key of ['text','scope','viewpoint','landmark','atmosphere','lighting','weather','reveal','invitation']) {
    assert.ok(html.includes(current[key]));
  }
  assert.match(html,/value="c" checked/);
  assert.doesNotMatch(html,/暂不可选|喜欢哪段路/);
  assert.match(html,/逐项复核[^]*value="clear" selected[^]*河岸较低[^]*value="unknown" selected[^]*能见度不详/);
});

test('check notes alone mean unknown, and scoped conclusions require a reason, evidence and two ends',()=>{
  const data=fields({kind:'source',replaces:'first',weather:'晴天',weather_detail:'能见度不详'});
  assert.throws(()=>sceneData(data),/地理证据/);
  data.set('kind','memory');
  assert.deepEqual(sceneData(data).checks,{weather:{result:'unknown',detail:'能见度不详'}});
  data.set('lighting_result','partial');
  assert.throws(()=>sceneData(data),/光照.*依据/);
  data.set('lighting_detail','逆光');
  assert.throws(()=>sceneData(data),/地理证据/);
  data.append('claim_ids','c');
  data.append('claim_ids','second');
  data.set('place_id','north');
  assert.throws(()=>sceneData(data),/地标/);
  data.set('landmark','南墙');
  assert.throws(()=>sceneData(data),/光照.*对应的证据/);
  data.set('lighting_claim_ids','outside');
  assert.throws(()=>sceneData(data),/本场景/);
  data.set('lighting_claim_ids','second');
  const saved=sceneData(data);
  assert.equal(saved.replaces,'first');
  assert.equal(saved.weather,'晴天');
  assert.deepEqual(saved.claim_ids,['c','second']);
  assert.deepEqual(saved.checks.lighting,{result:'partial',detail:'逆光',claim_ids:['second']});
  assert.deepEqual(saved.checks.weather,{result:'unknown',detail:'能见度不详'});
  data.append('lighting_claim_ids','c');
  assert.deepEqual(sceneData(data).checks.lighting.claim_ids,['second','c']);
});

test('multi-claim views keep the evidence for each factor separate and only offer scene references',()=>{
  const claims=[...w.claims,{...w.claims[0],id:'b',text:'雾遮水面'},{...w.claims[0],id:'a',text:'未勾选'}];
  const entry={...current,claim_ids:['c','b'],checks:{
    terrain:{...current.checks.terrain,claim_ids:['c']},weather:{...current.checks.weather,claim_ids:['b']}
  }};
  const form=sceneForm({...w,claims},entry);
  assert.match(form,/name="terrain_claim_ids" value="c" checked/);
  assert.match(form,/name="weather_claim_ids" value="b" checked/);
  assert.doesNotMatch(form,/name="\w+_claim_ids" value="[ad]"|name="terrain_claim_ids" value="b" checked/);
  const detail=sceneDetail({...w,claims},entry).split('视线核查')[1].split('引用证据')[0];
  assert.match(detail,/河岸较低[^]*南墙可见[^]*前景遮挡[^]*能见度不详[^]*雾遮水面/);
  assert.equal(detail.match(/data-action="claim"/g).length,2);
});

test('changing references preserves valid choices and never silently reassigns a check to a different source',t=>{
  const b={...w.claims[0],id:'b',text:'夕照<img src=x>'};
  const project={...w,claims:[...w.claims,b]};
  const data=fields({terrain_result:'clear',claim_ids:'c',terrain_claim_ids:'c'});
  data.append('claim_ids','b');
  const nodes={};
  const form={querySelector(selector){return nodes[selector]??={};}};
  t.mock.method(globalThis,'FormData',function(element){assert.equal(element,form);return data;});
  const terrain=()=>nodes['[data-factor="terrain"]'].innerHTML;
  updateSceneChecks(form,project);
  assert.match(terrain(),/value="c" checked[^]*夕照&lt;img src=x&gt;/);
  assert.doesNotMatch(terrain(),/<img|暂不可选/);
  data.set('claim_ids','b');
  updateSceneChecks(form,project);
  assert.match(terrain(),/原依据已移除[^]*terrain_reselect[^]*value="b"/);
  assert.doesNotMatch(terrain(),/value="c"|南墙可见/);
  data.set('terrain_detail','树梢较低');
  data.set('viewpoint','桥边');
  data.set('landmark','塔尖');
  data.set('terrain_reselect','1');
  data.delete('terrain_claim_ids');
  updateSceneChecks(form,project);
  assert.match(terrain(),/原依据已移除/);
  assert.throws(()=>sceneData(data),/地形起伏.*对应的证据/);
  data.set('terrain_claim_ids','b');
  assert.deepEqual(sceneData(data).checks.terrain.claim_ids,['b']);
  updateSceneChecks(form,project);
  assert.match(terrain(),/沿用场景的唯一证据/);
  data.set('terrain_result','');
  updateSceneChecks(form,project);
  assert.equal(terrain(),'');
});

test('untrusted scene data stays inert in lists, form values and detailed views',()=>{
  const text='"></textarea><img src=x> &';
  const entry={...current,title:text,text,scope:text,checks:{lighting:{result:'blocked',detail:text}}};
  const other={...w,scenes:[entry],ideas:[{...w.ideas[0],title:text}]};
  for(const html of [sceneResults(other),sceneForm(other,entry),sceneDetail(other,entry)]) {
    assert.match(html,/&lt;img src=x&gt; &amp;/);
    assert.doesNotMatch(html,/<img|undefined|\[object Object\]/);
  }
});

test('the overview only previews current source scenes with undisputed references and no stale flag',()=>{
  const scenes=[first,{...current,stale:false},design];
  const claims=[{...w.claims[0],status:'verified'}];
  assert.match(view({...w,scenes,claims},'overview'),/data-action="scene" data-id="last"[^]*水上光斑/);
  assert.match(view({...w,scenes,claims:[{...claims[0],status:'pending'}]},'overview'),/资料记载 · 证据待核实/);
  for(const world of [
    {...w,scenes}, {...w,claims}, {...w,scenes,claims:[]},
    {...w,claims,scenes:[...scenes,{...design,id:'third',replaces:'last'}]}
  ]) assert.doesNotMatch(view(world,'overview'),/水上光斑|从桥上看|记忆中的墨坊/);
});

test('either end of a view and the linked idea can reopen its current version',()=>{
  const scenes=currentScenes({...w,scenes:[{...first,place_id:'north',idea_id:'note'},current]});
  for(const id of ['north','south']) {
    const page=placeDetail(w,id,{},scenes);
    assert.ok(page.includes(`data-action="scene-here" data-id="${id}"`));
    assert.match(page,/data-action="scene" data-id="last"/);
    assert.doesNotMatch(page,/记忆中的墨坊/);
  }
  const idea=ideaForm(w,w.ideas[0],null,scenes);
  assert.match(idea,/data-action="scene" data-id="last"/);
  assert.match(idea,/data-action="scene-idea" data-id="note"/);
  assert.doesNotMatch(idea,/记忆中的墨坊/);
  assert.doesNotMatch(ideaForm(w,w.ideas[1],null,scenes),/scene-idea/);
});

test('library routing opens the latest version while the activity log links to the original memory',()=>{
  const event={type:'scene',scene_id:first.id,text:first.title,created_at:first.created_at,actor:first.actor};
  const project={...w,events:[event]};
  assert.match(view(project,'scenes'),/data-id="scenes" aria-current="page"/);
  assert.equal(results(project,'scenes',{kind:'source'}),sceneResults(w,{kind:'source'}));
  assert.match(view(project,'history'),/data-action="scene" data-id="first"[^]*记忆中的墨坊/);
  assert.equal(view(project,'overview'),view(w,'overview'));
});
