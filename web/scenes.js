import {icon,esc,tag,options,button,empty,shortDate} from './ui.js';
import {wrap,input,area,select,note,field} from './dialogs.js';
import {placeNames,claimPicker,evidence} from './geography.js';

const kinds={memory:'个人记忆',source:'资料记载',design:'设计构想'};
const factors={terrain:'地形起伏',occlusion:'前景遮挡',weather:'天气',lighting:'光照'};
const outcomes={'':'未核查',unknown:'资料不足',clear:'不受阻',partial:'部分受阻',blocked:'完全受阻'};
const prompts={
  viewpoint:['观察位置','站在哪里？视线有多高，朝向哪里？'],
  landmark:['地标细节','地标的哪一部分最先吸引了你的目光？'],
  scope:['适用范围','版本、时期、地图版本或其他条件'],
  atmosphere:['氛围','风声、气味、脚下的触感，或当时的心情…'],
  lighting:['光线','光从哪里来？哪里亮，哪里暗？'],
  weather:['天气','风雨、雾气和远处的能见度…'],
  reveal:['沿途变化','走到哪里时，什么从视野中出现或消失？'],
  invitation:['探索假设','什么可能让人走近、转向或停留？实际发生的事请写在场景描述里。']
};

export function currentScenes(w) {
  const scenes=w.scenes||[];
  const replaced=new Set(scenes.map(s=>s.replaces));
  return scenes.filter(s=>!replaced.has(s.id));
}

export function scenePage(w) {
  const count=currentScenes(w).length;
  return `<section class="panel list scenes">
    <div class="heading"><h2>场景与氛围 · ${count}</h2>${button('new-scene','记录场景','plus','btn compact primary')}</div>
    ${count?`<div class="tools">
      <label>${icon('search',16)}<input id="search" aria-label="搜索场景" type="search" placeholder="搜索地点、地标或场景细节"></label>
      <select id="kind" aria-label="按场景类型筛选"><option value="">全部类型</option>${options(kinds)}</select>
      <select id="status" aria-label="按复核状态筛选"><option value="">全部状态</option><option value="stale">需复核</option></select>
    </div>`:''}
    <div id="results"></div></section>`;
}

function badges(s) {
  return tag(kinds[s.kind],s.kind==='source'?'blue':'')+(s.stale?tag('需复核','gold'):'');
}

export function sceneResults(w,f={}) {
  const scenes=currentScenes(w);
  if(!scenes.length) return empty('哪个瞬间让你停下了脚步？','可以从一段记忆写起，稍后再补地点和出处。');
  const names=placeNames(w.places||[]);
  const query=(f.search||'').trim().toLowerCase();
  const cards=scenes.reverse().filter(s=>{
    if((f.kind&&s.kind!==f.kind)||(f.status==='stale'&&!s.stale)) return false;
    return !query||[s.title,s.text,names.get(s.place_id),names.get(s.target_id),...Object.keys(prompts).map(k=>s[k])]
      .some(value=>value?.toLowerCase().includes(query));
  }).map(s=>{
    const where=[names.get(s.place_id)||s.viewpoint,names.get(s.target_id)||s.landmark,s.scope].filter(Boolean).join(' · ');
    return `<button type="button" class="idea-card scene-card" data-action="scene" data-id="${esc(s.id)}">
      <span class="meta">${badges(s)}</span>
      <span class="pair"><strong>${esc(s.title)}</strong>${icon('right',16)}</span>
      ${where?`<small class="idea-preview">${esc(where.slice(0,200))}</small>`:''}
      <span class="idea-preview">${esc(s.text.slice(0,220))}</span>
      ${s.invitation?`<small class="idea-link">${icon('compass',15)}<span>探索假设 · ${esc(s.invitation.slice(0,140))}</span></small>`:''}
    </button>`;
  });
  return cards.length?`<div class="idea-grid">${cards.join('')}</div>`:empty('没有符合条件的场景','试试其他关键词或清除筛选。');
}

function references(w,ids) {
  const selected=new Set(ids);
  const titles=new Map((w.sources||[]).map(s=>[s.id,s.title]));
  return new Map((w.claims||[]).filter(c=>selected.has(c.id)).map(c=>{
    const text=c.text.length>64?c.text.slice(0,64)+'…':c.text;
    return [c.id,[text,titles.get(c.source_id),c.locator].filter(Boolean).join(' · ')];
  }));
}

function checks(w,s) {
  if(!Object.keys(s.checks||{}).length) return note('视线尚未核查。');
  const claims=references(w,s.claim_ids);
  return `<section class="scene-checks"><h3>视线核查</h3>
    ${note('每项只说明一个因素对视线的影响，不代表整体可见。')}
    ${Object.entries(factors).map(([key,label])=>{
      const item=s.checks?.[key];
      const ids=item?.claim_ids||(item&&item.result!=='unknown'&&s.claim_ids?.length===1?s.claim_ids:[]);
      return `<div><div class="pair">${label}${tag(outcomes[item?.result||''],item?.result==='blocked'?'rose':'')}</div>
        ${item?field(item.detail):''}
        ${item&&item.result!=='unknown'&&!ids.length?note('本项未指明依据。'):''}
        ${ids.map(id=>button('claim',claims.get(id)||id,'book','jump',id)).join('')}</div>`;
    }).join('')}</section>`;
}

export function sceneDetail(w,s) {
  const next=w.scenes.find(row=>row.replaces===s.id);
  const names=placeNames(w.places||[]);
  const idea=s.idea_id&&w.ideas?.find(i=>i.id===s.idea_id);
  const details=Object.entries(prompts).map(([key,[label]])=>{
    const place=key==='viewpoint'?s.place_id:key==='landmark'?s.target_id:null;
    if(!s[key]&&!place) return '';
    const link=place?button('place',names.get(place)||place,'compass','jump',place):'';
    return `<dt>${label}</dt><dd>${link}${s[key]?field(s[key]):''}</dd>`;
  }).join('');
  return wrap(s.title,`<div class="meta">${badges(s)}${next?tag('历史版本'):''}
      <small>${s.actor==='ai'?'本地 AI':'工作台'} · ${shortDate(s.created_at)}</small></div>
    ${s.stale?`<p class="warning">${icon('alert')}项目范围或关联内容已变化，请对照当前资料复核场景。</p>`:''}
    ${field(s.text)}
    ${details?`<dl class="scene-details">${details}</dl>`:''}
    ${idea?button('idea','个人创想 · '+idea.title,'spark','jump',idea.id):''}
    ${checks(w,s)}
    ${s.claim_ids?.length?evidence(w,s):note('本版未引用地理证据。')}
    <div class="actions">
      ${s.replaces?button('scene','上一版','history','btn compact',s.replaces):''}
      ${next?button('scene','下一版','arrow','btn compact',next.id):button('revise-scene','修订场景','edit','btn compact primary',s.id)}
    </div>`);
}

const fold=(label,content,open=false)=>`<details class="form-options scene-options" ${open?'open':''}><summary>${label}</summary>${content}</details>`;

function factorPicker(key,result,claims,picked=[],reselect=false) {
  if(!result) return '';
  const optional=result==='unknown';
  const lost=!optional&&(reselect||picked.length>0)&&!picked.some(id=>claims.has(id));
  const warning=lost?note('原依据已移除，请重新选择本项依据。')+
    `<input type="hidden" name="${key}_reselect" value="1">`:'';
  if(!claims.size) return warning;
  if(!optional&&!lost&&claims.size===1) {
    const [id,text]=claims.entries().next().value;
    return note('沿用场景的唯一证据 · '+text)+
      `<input type="hidden" name="${key}_claim_ids" value="${esc(id)}">`;
  }
  const label=factors[key]+'依据'+(optional?'（选填）':' · 至少选一条');
  return warning+`<fieldset class="geo-picker"><legend>${label}</legend>
    ${[...claims].map(([id,text])=>`<label><input type="checkbox" name="${key}_claim_ids" value="${esc(id)}"${picked.includes(id)?' checked':''}>
      <span>${esc(text)}</span></label>`).join('')}</fieldset>`;
}

export function updateSceneChecks(form,w) {
  const data=new FormData(form);
  const claims=references(w,data.getAll('claim_ids'));
  for(const key of Object.keys(factors)) {
    form.querySelector('[data-factor="'+key+'"]').innerHTML=
      factorPicker(key,data.get(key+'_result'),claims,data.getAll(key+'_claim_ids'),data.has(key+'_reselect'));
  }
}

function checkForm(w,s) {
  const previous=Object.keys(s.checks||{}).length>0;
  const claims=references(w,s.claim_ids);
  return fold('视线核查',note('按因素分别记录。只写说明会记为「资料不足」。判断有无阻挡时，请注明观察位置、地标并引用证据。')+
    (previous?note('已带入上一版判断，请逐项复核。选「未核查」并清空说明可移除该项。'):'')+
    Object.entries(factors).map(([key,label])=>{
      const item=s.checks?.[key];
      return `<div class="scene-factor">${select(key+'_result',label,outcomes,item?.result||'')}
        ${area(key+'_detail',label+'说明','判断依据或缺少的信息',item?.detail,false)}
        <div data-factor="${key}">${factorPicker(key,item?.result,claims,item?.claim_ids)}</div></div>`;
    }).join(''),previous);
}

export function sceneForm(w,previous=null,defaults={}) {
  const s=previous||defaults;
  const names=Object.fromEntries(placeNames(w.places||[]));
  const ideas=Object.fromEntries((w.ideas||[]).filter(i=>i.kind==='note').map(i=>[i.id,i.title]));
  const optional=key=>area(key,...prompts[key],s[key],false);
  const places=w.places?.length?`<div class="split">
    ${select('place_id','所在地点',{'':'不关联',...names},s.place_id)}
    ${select('target_id','目标地点',{'':'不关联',...names},s.target_id)}</div>`:'';
  const analyzed=new Set((w.sources||[]).filter(source=>source.status==='analyzed').map(source=>source.id));
  const canCite=w.claims?.some(c=>analyzed.has(c.source_id));
  const citations=canCite?claimPicker(w,s.claim_ids,'地理证据 · 资料记载需有直接记载或观测')
    :note('请先在「研究资料」中保存分析并记录地理证据，再来引用。');
  return wrap(previous?'修订场景':'记录场景',
    (previous?`<input type="hidden" name="replaces" value="${esc(previous.id)}">`:'')+
    `<div class="split">${input('title','场景标题','例如 雾散时的钟楼',s.title,true,200)}
      ${select('kind','记录类型',kinds,s.kind||(s.idea_id?'design':'memory'))}</div>`+
    area('text','场景描述','当时身在何处？有什么让你停下来多看了一眼？',s.text)+
    note(canCite?'「资料记载」至少要引用一条直接记载或观测。保存场景不会改动底图。'
      :'可以先写个人记忆或设计构想。要选「资料记载」，请先分析资料并记录直接记载或观测。')+
    fold('观察位置、地标与适用范围',places+optional('viewpoint')+optional('landmark')+optional('scope'),s.place_id||s.target_id)+
    fold('氛围、光线与天气',optional('atmosphere')+optional('lighting')+optional('weather'))+
    fold('沿途变化与探索假设',optional('reveal')+optional('invitation'))+
    fold('引用证据与关联创想',citations+(Object.keys(ideas).length?select('idea_id','个人创想',{'':'不关联',...ideas},s.idea_id):''),
      s.kind==='source'||s.claim_ids?.length||s.idea_id)+checkForm(w,s),
    'scene',previous?'另存新版':'保存场景',previous?.id);
}

export function sceneData(form) {
  const fields=form instanceof FormData?form:new FormData(form);
  const data={action:'scene',text:fields.get('text'),claim_ids:fields.getAll('claim_ids'),checks:{}};
  for(const key of ['title','kind',...Object.keys(prompts),'place_id','target_id','idea_id','replaces']) {
    const value=fields.get(key)?.trim();
    if(value) data[key]=value;
  }
  if(data.kind==='source'&&!data.claim_ids.length) throw new Error('请在「引用证据与关联创想」中选取至少一条属于直接记载或观测的地理证据。');
  for(const [key,label] of Object.entries(factors)) {
    const result=fields.get(key+'_result');
    const detail=fields.get(key+'_detail')?.trim();
    if(!result&&!detail) continue;
    if(!detail) throw new Error('请补充「'+label+'」的判断依据或缺少的信息。');
    if(result&&result!=='unknown'&&(!data.claim_ids.length||!(data.viewpoint||data.place_id)||!(data.landmark||data.target_id))) {
      throw new Error('判断「'+label+'」是否阻挡视线，需要注明观察位置、地标并引用地理证据。');
    }
    const ids=fields.getAll(key+'_claim_ids');
    if(ids.some(id=>!data.claim_ids.includes(id))) throw new Error('「'+label+'」的依据必须来自本场景引用的证据。');
    if(result&&result!=='unknown'&&(data.claim_ids.length>1||fields.has(key+'_reselect'))&&!ids.length) {
      throw new Error('请为「'+label+'」选择对应的证据。');
    }
    data.checks[key]={result:result||'unknown',detail,...(ids.length?{claim_ids:ids}:{})};
  }
  return data;
}
