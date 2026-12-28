import {icon,esc,tag,options,button,empty,bases,claimStates} from './ui.js';
import {wrap,input,area,note,field} from './dialogs.js';

const predicates={
  north_of:'A 在 B 以北',south_of:'A 在 B 以南',east_of:'A 在 B 以东',west_of:'A 在 B 以西',
  above:'A 高于 B',below:'A 低于 B',inside:'A 位于 B 内',adjacent:'A 与 B 相邻',
  upstream_of:'A 在 B 上游',visible_from:'从 B 能看见 A',connected_to:'从 A 可通往 B',
  distance:'A 与 B 的直线距离',route_length:'从 A 到 B 的路线长度',travel_time:'从 A 到 B 的旅行时间'
};
const units={distance:'m',route_length:'m',travel_time:'h'};
const dimensions={edition:'版本',period:'时期',scenario:'方案'};
const scoped=f=>Object.keys(dimensions).some(k=>f[k]);
const matches=(r,f)=>Object.keys(dimensions).every(k=>!f[k]||r[k]===f[k]);
const cited=(w)=>new Map((w.sources||[]).filter(s=>s.status==='analyzed').map(s=>[s.id,s]));

// Only disambiguate homonyms. Keep the original IDs for links and form values.
export function placeNames(places) {
  const seen=new Set(), repeated=new Set(), prefixes=new Set(), ambiguous=new Set();
  for(const p of places) {
    if(seen.has(p.name)) repeated.add(p.name);
    seen.add(p.name);
    const prefix=p.id.slice(0,8);
    if(prefixes.has(prefix)) ambiguous.add(prefix);
    prefixes.add(prefix);
  }
  return new Map(places.map(p=>{
    const prefix=p.id.slice(0,8);
    return [p.id,repeated.has(p.name)?`${p.name} · ${ambiguous.has(prefix)?p.id:prefix}`:p.name];
  }));
}
function sentence(r,names) {
  const text=predicates[r.predicate].replace(/[AB]/g,key=>names.get(key==='A'?r.from_id:r.to_id));
  if(!r.bounds) return text;
  const {min,max,unit}=r.bounds;
  return `${text} · ${min===max?min:min+'–'+max} ${unit==='h'?'小时':'米'}`;
}
function scope(r) {
  return Object.entries(dimensions).filter(([k])=>r[k]).map(([k,label])=>label+' '+r[k]).join(' · ')||'版本、时期和方案未注明';
}
function relationRow(r,names) {
  return `<button type="button" class="row geo-line" data-action="relation" data-id="${esc(r.id)}">
    <span class="grow"><strong>${esc(sentence(r,names))}</strong>
    <small>${esc(scope(r))}${r.conditions?' · '+esc(r.conditions):''}</small></span>${icon('right',15)}</button>`;
}

function nextStep(w) {
  if(!w.sources?.length) return note('先添加一份提到地点的资料，再分析并记录地理证据。')+button('add','添加资料','plus','btn primary');
  const sources=cited(w);
  if(!sources.size) return note('先在研究资料中保存分析，再从中记录地理证据。')+button('page','查看研究资料','library','btn','sources');
  if(!w.claims?.some(c=>sources.has(c.source_id))) return note('从已分析的资料中记录一条地理证据，即可引用它来创建地点。')+
    button('new-claim','记录地理证据','plus','btn primary',sources.keys().next().value);
  return '';
}

export function geographyPage(w) {
  const places=w.places||[], relations=w.relations||[];
  const step=nextStep(w);
  const selectors=Object.entries(dimensions).map(([key,label])=>{
    const values=new Set(relations.map(r=>r[key]).filter(Boolean));
    return values.size?`<select id="${key}" aria-label="按${label}筛选关系"><option value="">全部${label}</option>
      ${[...values].map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select>`:'';
  }).join('');
  return `<section class="panel list geography">
    <div class="heading"><h2>${places.length} 处地点 · ${relations.length} 条关系</h2>
    <div class="actions">${step?'':button('new-place','添加地点','plus','btn compact primary')}
      ${places.length>=2?button('new-relation','添加关系','link','btn compact'):''}</div></div>
    ${step?`<div class="geo-step">${step}</div>`:''}
    ${places.length?`<div class="tools"><label>${icon('search',16)}<input id="search" aria-label="搜索地点" type="search" placeholder="搜索地名、别名或类型"></label>${selectors}</div>`:''}
    <div id="results"></div></section>`;
}

function checks(groups,relations,names) {
  if(!groups.length) return '';
  const lookup=new Map(relations.map(r=>[r.id,r]));
  groups=groups.filter(g=>g.relation_ids.every(id=>lookup.has(id)));
  if(!groups.length) return '';
  return `<details class="geo-warning"><summary>${groups.length} 组关系可能冲突 · 展开比对</summary>
    <p>仅比对版本、时期、方案和条件相同的记录。未注明的字段只与同样留空的字段匹配。请对照出处核查。</p>
    ${groups.map(g=>`<div><strong>${g.kind==='cycle'?'关系构成循环':'数值范围没有共同交集'}</strong>
      ${g.relation_ids.map(id=>relationRow(lookup.get(id),names)).join('')}</div>`).join('')}</details>`;
}

export function geographyResults(w,f={}) {
  const places=w.places||[];
  if(!places.length) return nextStep(w)?'':empty('先记下两个地点','引用地理证据，连接它们的位置、通路或旅行时间。');
  const names=placeNames(places);
  const relations=(w.relations||[]).filter(r=>matches(r,f));
  const links=new Map(places.map(p=>[p.id,[]]));
  for(const r of relations) {
    links.get(r.from_id)?.push(r);
    links.get(r.to_id)?.push(r);
  }
  const query=(f.search||'').trim().toLowerCase();
  const visible=places.filter(p=>(!scoped(f)||links.get(p.id).length)&&
    [p.name,p.kind,...(p.aliases||[])].join(' ').toLowerCase().includes(query));
  if(!visible.length) return empty('没有符合条件的地点','试试其他地名，或清除版本、时期和方案筛选。');
  // Keep the entire warning group, even when only one endpoint matched the search.
  const selected=new Set(visible.flatMap(p=>links.get(p.id).map(r=>r.id)));
  const groups=(w.relation_checks||[]).filter(g=>g.relation_ids.some(id=>selected.has(id)));
  const notice=checks(groups,relations,names);
  return notice+`<div class="rows">${visible.map(p=>{
    const linked=links.get(p.id);
    const description=[p.kind,...(p.aliases||[])].filter(Boolean).join(' · ');
    return `<button type="button" class="row" data-action="place" data-id="${esc(p.id)}">
      <span class="tile blue">${icon('compass')}</span><span class="grow"><strong>${esc(names.get(p.id))}</strong>
        ${description?`<small>${esc(description)}</small>`:''}
        ${linked.length===1?`<small class="geo-preview">记录 · ${esc(sentence(linked[0],names))} · ${esc(scope(linked[0]))}</small>`:''}</span>
        ${tag(linked.length+' 条关系',linked.length?'blue':'')}${icon('right',16)}</button>`;
  }).join('')}</div>`;
}

export function evidence(w,item) {
  const sources=new Map(w.sources.map(s=>[s.id,s])), claims=new Map(w.claims.map(c=>[c.id,c]));
  return `<div class="geo-evidence"><h3>引用证据 · ${item.claim_ids.length}</h3>
    ${item.claim_ids.map(id=>{
      const c=claims.get(id), s=sources.get(c?.source_id);
      if(!c||!s) return note('这条引用的证据或原始资料缺失。');
      return `<article><div class="meta">${tag(bases[c.basis])}${tag(claimStates[c.status],c.status==='disputed'?'rose':c.status==='verified'?'green':'gold')}</div>
        ${button('claim',c.text,'','jump geo-claim',c.id)}
        ${button('source',[s.title,s.edition,c.locator].filter(Boolean).join(' · '),'book','jump',s.id)}</article>`;
    }).join('')}</div>`;
}

export function placeDetail(w,id,f={},scenes=[]) {
  const p=w.places.find(item=>item.id===id);
  if(!p) throw new Error('找不到此地点，请刷新重试。');
  const names=placeNames(w.places);
  const views=scenes.filter(s=>s.place_id===id||s.target_id===id);
  const relations=(w.relations||[]).filter(r=>(r.from_id===id||r.to_id===id)&&matches(r,f));
  const info=[p.kind,p.aliases?.length?'别名 · '+p.aliases.join('、'):''].filter(Boolean);
  return wrap(names.get(id),info.map(note).join('')+
    `<div><div class="pair"><h3>${scoped(f)?'筛选范围内的关系':'关联地点'} · ${relations.length}</h3>
      ${w.places.length>=2?button('new-relation','添加关系','link','btn compact',id):button('new-place','添加地点','plus','btn compact')}</div>
    ${relations.length?relations.map(r=>relationRow(r,names)).join(''):note('尚无相关记录。')}</div>`+
    `<div><div class="pair"><h3>场景与氛围 · ${views.length}</h3>
      ${button('scene-here','记录场景','plus','btn compact',id)}</div>
    ${views.map(s=>button('scene',(s.place_id===id?'在这里 · ':'望向这里 · ')+s.title,'compass','jump',s.id)).join('')}</div>`+
    evidence(w,p)+note('地点编号 · '+id));
}

export function relationDetail(w,id) {
  const r=w.relations.find(item=>item.id===id);
  if(!r) throw new Error('找不到此关系，请刷新重试。');
  const names=placeNames(w.places);
  const groups=(w.relation_checks||[]).filter(g=>g.relation_ids.includes(id));
  return wrap(sentence(r,names),
    `<div class="callout">${field(scope(r))}${r.conditions?field('条件 · '+r.conditions):''}</div>
      <div class="geo-endpoints">${[r.from_id,r.to_id].map(key=>button('place',names.get(key),'compass','jump',key)).join('')}</div>`+
    (r.detail?field(r.detail):'')+checks(groups,w.relations,names)+evidence(w,r)+note('关系编号 · '+id));
}

export function claimPicker(w,selected=[],legend='引用证据 · 至少选一条') {
  const sources=cited(w);
  return `<fieldset class="geo-picker"><legend>${esc(legend)}</legend>
    ${w.claims.filter(c=>sources.has(c.source_id)).map(c=>{
      const s=sources.get(c.source_id);
      return `<label><input type="checkbox" name="claim_ids" value="${esc(c.id)}"${selected.includes(c.id)?' checked':''}>
        <span>${esc(c.text)}<small>${esc([bases[c.basis],claimStates[c.status],s.title,s.edition,c.locator].filter(Boolean).join(' · '))}</small></span></label>`;
    }).join('')}</fieldset>`;
}

export function placeForm(w) {
  const step=nextStep(w);
  if(step) return wrap('添加地点',step);
  return wrap('添加地点',input('name','地点名称','例如灯塔港','',true,200)+
    input('kind','类型（选填）','例如城市、河流、洞穴','',false,80)+
    input('aliases','别名（选填）','多个别名用逗号分隔','',false,10049)+claimPicker(w),'place','保存地点');
}

export function relationForm(w,id='') {
  if((w.places||[]).length<2) return wrap('添加关系',note('至少需要两个不同的地点。')+button('new-place','添加地点','plus','btn'));
  const step=nextStep(w);
  if(step) return wrap('添加关系',step);
  const names=Object.fromEntries(placeNames(w.places));
  const place=(key,label,current)=>`<label>${label}<select name="${key}" required><option value="">选择地点</option>${options(names,current)}</select></label>`;
  const bound=(key,label)=>`<label>${label}<input type="number" name="${key}" min="0" step="any" required disabled></label>`;
  return wrap('添加关系',`<div class="split">${place('from_id','地点 A',id)}${place('to_id','地点 B')}</div>
    <label>关系<select name="predicate" required><option value="">选择关系</option>${options(predicates)}</select></label>
    <div class="geo-bounds" hidden><strong></strong><div class="split">${bound('min','最小值')}${bound('max','最大值')}</div></div>
    <div class="split">${input('edition','版本（选填）','例如初版','',false)}${input('period','时期（选填）','例如洪水前','',false)}</div>
    <details class="form-options"><summary>方案、适用条件与说明（选填）</summary>
      ${input('scenario','方案','例如最小推测版','',false)}
      ${input('conditions','适用条件','例如沿海路、骑马、枯水期','',false,2000)}
      ${area('detail','说明','推算依据、限制或待验证的问题','',false)}</details>`+
    claimPicker(w),'relation','保存关系');
}

export function updateBounds(form) {
  const unit=units[form.elements.predicate.value];
  const box=form.querySelector('.geo-bounds');
  box.hidden=!unit;
  box.querySelector('strong').textContent=unit==='h'?'时间范围（小时）':'距离范围（米）';
  for(const input of box.querySelectorAll('input')) {
    input.disabled=!unit;
    input.value='';
  }
}

export function geographyChange(w,action,data) {
  const claim_ids=data.getAll('claim_ids');
  if(!claim_ids.length||claim_ids.length>100) throw new Error('请选择 1 到 100 条地理证据。');
  const change={action,expected_revision:w.revision,claim_ids};
  if(action==='place') {
    const aliases=data.get('aliases').split(/[,，]/).map(s=>s.trim()).filter(Boolean);
    return {...change,name:data.get('name'),kind:data.get('kind'),aliases};
  }
  const predicate=data.get('predicate'), unit=units[predicate];
  if(data.get('from_id')===data.get('to_id')) throw new Error('请选择两个不同的地点。');
  for(const key of ['from_id','to_id','predicate','edition','period','scenario','conditions','detail']) change[key]=data.get(key);
  if(unit) {
    const min=Number(data.get('min')), max=Number(data.get('max'));
    if(!data.get('min')?.trim()||!data.get('max')?.trim()||!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<min) {
      throw new Error('请填写有效范围，最小值不能小于 0 或超过最大值。');
    }
    change.bounds={min,max,unit};
  }
  return change;
}
