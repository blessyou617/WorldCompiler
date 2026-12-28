import {test} from 'node:test';
import assert from 'node:assert/strict';
import {geographyPage, geographyResults, placeDetail, relationDetail, placeForm,
  relationForm, geographyChange, updateBounds} from '../web/geography.js';

const sources=[
  {id:'chart',title:'潮汐图',status:'analyzed',edition:'初印'},
  {id:'note',title:'访谈',status:'pending'}
];
const claims=[
  {id:'c',source_id:'chart',text:'灯塔在港口北边',locator:'第 7 页',basis:'observation',status:'disputed'},
  {id:'d',source_id:'chart',text:'从东岸看见灯塔',locator:'第 8 页',basis:'inference',status:'pending'},
  {id:'e',source_id:'note',text:'未分析的资料',locator:'庭院',basis:'statement',status:'pending'}
];
const places=['a','b','c'].map((id,i)=>({id,name:['灯塔','港口','东岸'][i],claim_ids:['c'],kind:'地标',aliases:i?[]:['Beacon']}));
const link={id:'r1',from_id:'a',to_id:'b',predicate:'north_of',edition:'旧版',period:'洪水前',scenario:'甲',conditions:'沿海',detail:'复核方位',claim_ids:['c']};
const relations=[link,{...link,id:'r2',predicate:'south_of'},{
  ...link,id:'r3',to_id:'c',predicate:'visible_from',edition:'新版',period:'洪水后',scenario:'乙',claim_ids:['d']
}];
const w={revision:4,sources,claims,places,relations,relation_checks:[{kind:'cycle',relation_ids:['r1','r2']}]};

test('an empty or older library offers the next available action',()=>{
  assert.match(geographyPage({sources:[]}),/data-action="add"/);
  assert.match(placeForm({sources:[sources[1]]}),/data-id="sources"/);
  assert.match(geographyPage({sources,claims:[claims[2]]}),/data-action="new-claim" data-id="chart"/);
  assert.match(geographyPage({sources,claims}),/data-action="new-place"/);
  assert.match(relationForm({...w,places:[places[0]]}),/至少需要两个不同的地点/);
  assert.equal(geographyResults({sources:[]}), '');
  assert.doesNotMatch(geographyPage({...w,places:[],relations:[]}),/new-relation/);
});

test('search finds aliases and exact scope filters retain both ends of a relation',()=>{
  const page=geographyPage(w);
  for(const id of ['search','edition','period','scenario','results']) assert.ok(page.includes('id="'+id+'"'));
  const one=geographyResults(w,{search:' beacon '});
  assert.match(one,/data-action="place" data-id="a"/);
  assert.doesNotMatch(one,/data-action="place" data-id="[bc]"/);
  assert.match(one,/关系构成循环/);
  assert.match(one,/data-id="r1"/);
  assert.match(one,/data-id="r2"/);
  for(const key of ['edition','period','scenario']) {
    const rows=geographyResults(w,{[key]:relations[2][key]});
    assert.match(rows,/data-id="a"/);
    assert.match(rows,/data-id="c"/);
    assert.match(rows,/从 东岸 能看见 灯塔/);
    assert.doesNotMatch(rows,/data-id="b"|可能冲突|洪水前/);
  }
  assert.match(geographyResults(w,{edition:'旧版',period:'洪水后'}),/没有符合条件的地点/);
  assert.doesNotMatch(placeDetail(w,'a',{scenario:'乙'}),/data-id="r1"/);
});

test('place and relation details trace evidence, scope and every potential conflict',()=>{
  for(const detail of [placeDetail(w,'a'),relationDetail(w,'r1')]) {
    assert.match(detail,/data-action="claim" data-id="c"/);
    assert.match(detail,/data-action="source" data-id="chart"/);
    assert.match(detail,/观测[^]*有争议[^]*潮汐图 · 初印 · 第 7 页/);
    assert.match(detail,/旧版[^]*洪水前[^]*甲[^]*沿海/);
    assert.match(detail,/data-action="relation" data-id="r2"/);
  }
  const detail=relationDetail(w,'r1');
  assert.match(detail,/灯塔 在 港口 以北[^]*复核方位/);
  assert.match(detail,/可能冲突/);
  assert.doesNotMatch(detail,/已采纳|未分析的资料|洪水后/);
  assert.match(relationDetail(w,'r3'),/推断[^]*待核实/);
  const numeric={...w,relations:[1,3].map(n=>({...link,id:String(n),predicate:'travel_time',bounds:{min:n,max:n+1,unit:'h'}})),
    relation_checks:[{kind:'disjoint',relation_ids:['1','3']}]};
  assert.match(relationDetail(numeric,'1'),/1–2 小时[^]*没有共同交集[^]*3–4 小时/);
});

test('untrusted names, filters and source text stay inert and homonyms are distinguishable',()=>{
  const text='"><img src=x> & </option>';
  const other={...w,places:places.map(p=>({...p,name:text,aliases:[text]})),relations:[{...link,edition:text,conditions:text,detail:text,scenario:'__proto__'}],
    sources:[{...sources[0],title:text}],claims:[{...claims[0],locator:text,text}]};
  const html=[geographyPage(other),geographyResults(other,{scenario:'__proto__'}),placeDetail(other,'a'),
    relationDetail(other,'r1'),placeForm(other),relationForm(other)].join('');
  assert.doesNotMatch(html,/<img|undefined|\[object Object\]/);
  assert.match(html,/&lt;img src=x&gt; &amp; &lt;\/option&gt; · a/);
  assert.match(html,/&lt;img src=x&gt; &amp; &lt;\/option&gt; · b/);
  assert.match(html,/value="__proto__"/);
});

function form(values={}) {
  const data=new FormData();
  for(const [key,value] of Object.entries(values)) data.append(key,value);
  data.append('claim_ids','c');
  data.append('claim_ids','d');
  return data;
}

test('creation keeps every selected claim, protects revisions and offers only analyzed sources',()=>{
  for(const html of [placeForm(w),relationForm(w,'b')]) {
    assert.match(html,/name="claim_ids" value="c"/);
    assert.match(html,/name="claim_ids" value="d"/);
    assert.doesNotMatch(html,/value="e"|未分析的资料/);
  }
  assert.match(relationForm(w,'b'),/name="from_id"[^]*value="b" selected/);
  const data=form({name:'灯塔',kind:'地标',aliases:'北塔, 塔楼，Beacon'});
  assert.deepEqual(geographyChange(w,'place',data),{
    action:'place',expected_revision:4,name:'灯塔',kind:'地标',aliases:['北塔','塔楼','Beacon'],claim_ids:['c','d']
  });
  data.delete('claim_ids');
  assert.throws(()=>geographyChange(w,'place',data),/证据/);
});

test('numeric predicates require ordered, finite and explicit bounds, including zero',()=>{
  const data=form({from_id:'b',to_id:'a',edition:'旧版',period:'洪水前',conditions:'沿海',scenario:'甲',detail:'',min:0,max:1.25});
  for(const [key,unit] of [['distance','m'],['route_length','m'],['travel_time','h']]) {
    data.set('predicate',key);
    const r=geographyChange(w,'relation',data);
    assert.deepEqual(r.bounds,{min:0,max:1.25,unit});
    assert.equal(r.expected_revision,4);
    assert.equal(r.conditions,'沿海');
    assert.deepEqual(r.claim_ids,['c','d']);
  }
  for(const min of ['','-1','1.26','Infinity','NaN']) {
    data.set('min',min);
    assert.throws(()=>geographyChange(w,'relation',data),/范围/);
  }
  data.set('predicate','above');
  assert.equal('bounds' in geographyChange(w,'relation',data),false);
  data.set('from_id','a');
  assert.throws(()=>geographyChange(w,'relation',data),/不同的地点/);
});

test('changing the predicate clears incompatible units and disables hidden inputs',()=>{
  const title={},inputs=[{value:'1'},{value:'2'}];
  const box={querySelector:()=>title,querySelectorAll:()=>inputs};
  const f={elements:{predicate:{value:'travel_time'}},querySelector:()=>box};
  updateBounds(f);
  assert.equal(box.hidden,false);
  assert.match(title.textContent,/小时/);
  assert.ok(inputs.every(i=>!i.disabled&&i.value===''));
  f.elements.predicate.value='north_of';
  updateBounds(f);
  assert.equal(box.hidden,true);
  assert.ok(inputs.every(i=>i.disabled));
});
