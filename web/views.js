import {icon,esc,tag,options,button,empty,families,taskStates,claimStates,coverageStates,bases,kinds,shortDate,isQuestion} from './ui.js';
import {covers,coverKey,coverUrl,displayTitle} from './covers.js';

export const pages = {
  overview: ['dashboard','总览'], sources:['library','资料库'], claims:['layers','地理证据'],
  coverage:['map','调查覆盖'], tasks:['task','任务'], history:['history','动态']
};
const active = t => ['open','doing'].includes(t.status);
const newest = a => [...a].reverse();
const more = (page,label='查看全部') => `<button class="more" data-action="page" data-id="${page}">${label}${icon('right',14)}</button>`;
const tile = (symbol,color='') => `<span class="tile ${color}">${icon(symbol,20)}</span>`;
export const editIcon = `<button class="icon-btn" data-action="edit" aria-label="编辑世界信息" title="编辑世界信息">${icon('edit',16)}</button>`;
const part = (title,actions,content,cls='') => `<section class="panel ${cls}"><div class="panel-heading"><h2>${title}</h2>${actions}</div>${content}</section>`;

export function agentInfo(w) {
  const a=w.agent;
  const state=a?.state==='working' && Date.now()-Date.parse(a.updated_at)>120000 ? 'stale' : (a?.state || 'idle');
  const status={working:'AI 工作中',idle:'AI 空闲',waiting:'AI 等待中',error:'AI 任务异常',stale:'AI 报告已过期'}[state];
  return {state,status,detail:a? a.text : '尚无 AI 工作报告'};
}

export function bar(w,page,online) {
  return `<div class="bar-inner">
    <div class="brand"><img src="/mark.svg" width="33" height="33" alt=""><span>WorldCompiler</span></div>
    ${w?`<button class="switcher" data-action="switch" title="切换世界" aria-label="切换世界，当前为 ${esc(w.name)}">
      <strong>${esc(displayTitle(w))}</strong>${icon('down',16)}</button>`:''}
    <div class="spacer"></div>
    <span class="connection ${online?'':'offline'}"><i></i>${online?'本地已连接':'连接中断'}</span>
    <button class="icon-btn" data-action="help" aria-label="使用指南" title="使用指南">${icon('help',20)}</button>
    ${w?button('new','新建世界','plus','btn compact'):''}
  </div>`;
}

function banner(w) {
  const key=coverKey(w);
  const name=displayTitle(w);
  const parts=name.length>15?name.split(/\s+(?:·|—|\|)\s+/):[name];
  const caption=parts.slice(1).join(' · ')||(w.sample?'示例世界':'本地世界');
  const art=`<img src="${esc(coverUrl(w))}" alt="">`;
  return `<section class="hero ${key}">
    <div class="landscape">${art}${['suggestion','custom'].includes(key)?art:''}</div>
    <div class="hero-copy">
      <div class="hero-tag">${icon('compass',18)}<span>${esc(caption)}</span></div>
      <div class="title"><h1 title="${esc(w.name)}">${esc(parts[0])}</h1>${editIcon}</div>
      <div class="actions">${button('add','添加资料','plus','btn white')}${button('ai','AI 接入','spark','btn glass')}</div>
    </div>
    <button data-action="cover" class="change-cover" aria-label="更换封面" title="更换封面">${icon('photo',16)}<span>更换封面</span></button>
  </section>`;
}

function tabs(w,page) {
  const library=['sources','claims','coverage'];
  const current=library.includes(page)?'sources':page;
  const count=w.tasks.filter(active).length;
  return `<nav class="tabs" aria-label="世界导航">${['overview','sources','tasks','history'].map(id=>
    `<button data-action="page" data-id="${id}" ${id===current?'aria-current="page"':''}>
      ${icon(pages[id][0],18)}${pages[id][1]}${id==='tasks'&&count?`<span class="count">${count}</span>`:''}</button>`
  ).join('')}</nav>` + (current==='sources'?`<nav class="subtabs" aria-label="资料库分类">${library.map(id=>
    `<button data-action="page" data-id="${id}" ${id===page?'aria-current="page"':''}>${id==='sources'?'全部资料':pages[id][1]}</button>`
  ).join('')}</nav>`:'');
}

function progress(w) {
  const rows = [
    ['资料分析',w.sources,s=>s.status==='analyzed','sources'],
    ['证据核实',w.claims,c=>c.status==='verified','claims'],
    ['任务完成',w.tasks,t=>t.status==='done','tasks'],
  ];
  return part('建设进度',more('coverage','查看覆盖'),`<div class="meters">${rows.map(([label,items,done,page])=>{
    const n=items.filter(done).length;
    return `<button data-action="page" data-id="${page}"><span>${label}<b>${n} <em>/ ${items.length}</em></b></span>
      <progress value="${n}" max="${items.length||1}"></progress></button>`;
  }).join('')}</div>`,'progress');
}

function eventList(w,limit) {
  return `<ol class="timeline">${newest(w.events).slice(0,limit).map(ev => {
    const sym={source:'upload',analyze:'file',review:'verified',claim:'layers',create:'globe',task:'task',task_status:'check',activity:'spark',coverage:'map',duplicate:'copy',rename:'edit',cover:'photo',suggest_cover:'photo'}[ev.type];
    const dest=ev.claim_id?'claim':ev.task_id?'task':ev.source_id?'source':'';
    const content=`${esc(ev.text)}<small>${shortDate(ev.created_at)} · ${ev.actor==='ai'?'本地 AI':w.sample && ev.sample?'示例':'工作台'}</small>`;
    return `<li><span>${icon(sym||'history',14)}</span>${dest ? `<button data-action="${dest}" data-id="${esc(ev.claim_id||ev.task_id||ev.source_id)}">${content}</button>`:`<div>${content}</div>`}</li>`;
  }).join('')}</ol>`;
}

export function sourceRows(w,items) {
  if(!items.length) return empty('没有符合条件的资料','试试添加文件、链接或笔记');
  return `<div class="rows">${items.map(s=>`<button class="row source" data-action="source" data-id="${s.id}">
    ${tile(s.family==='visual'?'photo':s.kind,({visual:'violet',analog:'gold',community:'blue'})[s.family])}
    <span class="grow"><strong>${esc(s.title)}</strong><small>${families[s.family]} · ${kinds[s.kind]}${s.edition?' · '+esc(s.edition):''}</small></span>
    ${s.kind==='file'?`<span class="receipt" title="已接收">${icon('verified',15)}<span>已接收</span></span>`:''}
    ${s.status==='analyzed'?tag('已分析','green'):tag('待分析','gold')}${icon('right',15)}</button>`).join('')}</div>`;
}

function nextStep(w) {
  const remaining=w.tasks.filter(active);
  const requests=remaining.filter(t=>t.kind==='request'&&t.status==='open');
  const research=remaining.filter(t=>t.kind!=='request');
  const candidates=requests.length?requests:research.length?research:remaining;
  const t=candidates.find(t=>t.priority==='high')||candidates[0];
  const reply=isQuestion(t);
  const received=t?.kind==='request'&&t.status==='doing'&&t.source_id;
  const prompt=requests.length?(reply?'待你回答':'待你补充'):received?'已收到资料':t?'下一步':'任务已清空';
  const title=t?.title||'看看还有哪些空白区域';
  const hint=requests.length?(reply?'写一句话、上传文件或分享一条链接。':'可上传文件、粘贴链接或写一段说明。'):
    received?'核对收到的资料后，可以将任务标为已完成。':t?t.detail:'根据调查记录，决定下一轮要收集哪些资料。';
  const action=requests.length?button('supply',reply?'直接回答':'补充资料',reply?'edit':'upload','btn primary',t.id):
    t?button('task','查看任务','task','btn primary',t.id):button('page','调查覆盖','map','btn primary','coverage');
  return `<section class="panel focus">
    <div class="focus-label">${icon(requests.length?'spark':'compass',19)}${prompt}
      ${requests.length>1?button('requests',`共 ${requests.length} 项`,'','more'):''}</div>
    <h2>${esc(title)}</h2>
    <p>${esc(hint)}</p>
    <div class="actions">${action}${requests.length?button('task','查看详情','','btn quiet',t.id):''}</div>
  </section>`;
}

function overview(w) {
  const a=agentInfo(w);
  const disputed=w.claims.filter(c=>c.status==='disputed').length;
  return `<div class="columns">
    ${nextStep(w)}
    ${progress(w)}
  </div>
  ${disputed?`<button class="warning" data-action="page" data-id="disputes">${icon('alert',17)}有 ${disputed} 条地理证据存在争议，查看出处${icon('right',14)}</button>`:''}
  ${part(`最近动态 <button class="status ${a.state}" data-action="ai" title="${esc(a.detail)}"><i></i>${a.status}</button>`,more('history'),eventList(w,3),'events')}
  ${w.sources.length?part('最近资料',more('sources'),sourceRows(w,newest(w.sources).slice(0,3))):''}`;
}

function heading(title,action='') {
  return `<div class="heading">${title?`<h2>${title}</h2>`:''}${action}</div>`;
}
const tools=(placeholder,filters) => `<div class="tools">
  <label>${icon('search',16)}<input id="search" aria-label="搜索" type="search" placeholder="${placeholder}"></label>
  ${filters.map(([key,dict,label])=>`<select id="${key}" aria-label="${label}"><option value="">${label}</option>${options(dict)}</select>`).join('')}</div><div id="results"></div>`;

export function results(w,page,f) {
  const match=(...texts)=>texts.join(' ').toLowerCase().includes(f.search.trim().toLowerCase());
  if(page==='sources') return sourceRows(w,newest(w.sources).filter(s=>
    (!f.family||s.family===f.family)&&(!f.status||f.status===s.status)&&match(s.title,s.edition,s.text,s.summary,s.filename,s.url)));
  if(page==='tasks') {
    const rows=newest(w.tasks).filter(t=>(!f.kind||f.kind===t.kind)&&(!f.status||t.status===f.status)&&match(t.title,t.detail))
      .sort((a,b)=>Number(active(b))-Number(active(a)));
    return rows.map(t=>`<button class="row" data-action="task" data-id="${t.id}">
      ${tile(t.kind==='request'?'inbox':'task',t.kind==='request'?'gold':'')}
      <span class="grow"><strong>${esc(t.title)}</strong><small>${t.kind==='request'?'资料请求':'建设任务'} · ${t.priority==='high'?'高优先级':'普通优先级'}${t.source_id?' · 已收到资料':''}</small></span>
      ${tag(taskStates[t.status],{open:'gold',doing:'blue',done:'green'}[t.status])}${icon('right',16)}</button>`).join('')||empty('暂无匹配的任务');
  }
  const titles=Object.fromEntries(w.sources.map(s=>[s.id,s.title]));
  const claims=newest(w.claims).filter(c=>(!f.status||c.status===f.status)&&(!f.basis||c.basis===f.basis)&&match(c.text,c.locator,titles[c.source_id]));
  return claims.map(c=>`<button class="row claim" data-action="claim" data-id="${c.id}">
    <span class="grow"><strong>${esc(c.text)}</strong><small>${bases[c.basis]} · ${esc(titles[c.source_id])} · ${esc(c.locator)}</small></span>
    ${tag(claimStates[c.status],{pending:'gold',verified:'green',disputed:'rose'}[c.status])}${icon('right',16)}</button>`).join('')||empty('暂无匹配的地理证据','可从一份资料中提取带出处的主张。');
}

export function view(w,page) {
  if(!w) return `<section class="hero welcome mist">
    <div class="landscape"><img src="${covers.mist.url}" alt=""></div>
    <div class="hero-copy"><h1>我的世界</h1><p>用一个名字开始，或先浏览雾潮群岛示例。</p>
    <div class="actions">${button('new','新建世界','plus','btn white')}${button('sample','打开示例世界','compass','btn glass')}</div></div></section>`;
  const a=agentInfo(w);
  const live=w.agent && a.state!=='idle' && page!=='history'?
    `<button class="live ${a.state}" data-action="page" data-id="history">${icon('spark')} <b>${a.status}</b><span>${esc(a.detail)}</span>${icon('right',16)}</button>`:'';
  return banner(w)+tabs(w,page)+live+content(w,page);
}

function content(w,page) {
  if(page==='overview') return overview(w);
  if(page==='coverage') return `<div class="cover-list">${Object.entries(families).map(([key,name])=>{
      const c=w.coverage[key];
      const sources=w.sources.filter(s=>s.family===key);
      return part(name,button('coverage','更新','edit','more',key),`<div class="coverage-body">
      ${tag(coverageStates[c.status],{partial:'gold',covered:'green',unavailable:'rose'}[c.status])}
      <p>${esc(c.detail||'暂无调查记录。')}</p>
      <button class="more" data-action="family" data-id="${key}">${sources.length} 份资料 · ${sources.filter(s=>s.status==='analyzed').length} 份已分析 ${icon('right',14)}</button></div>`);
    }).join('')}</div>`;
  if(page==='history') {
    const a=agentInfo(w);
    return `<div class="panel full-log"><div class="log-info"><span class="status ${a.state}"><i></i>${a.status}</span>${esc(a.detail)}</div>${eventList(w)}</div>`;
  }
  const [title,action,placeholder,filters]={
    sources:[`全部资料 · ${w.sources.length}`,'','搜索名称、内容或版本',[['family',families,'全部来源'],['status',{analyzed:'已分析',pending:'待分析'},'全部状态']]],
    claims:[`地理证据 · ${w.claims.length}`,button('new-claim','记录证据','plus','btn primary'),'搜索主张或出处',[['basis',bases,'全部依据'],['status',claimStates,'全部状态']]],
    tasks:[`全部任务 · ${w.tasks.length}`,button('new-task','新建任务','plus','btn primary'),'搜索任务',[['kind',{request:'资料请求',task:'建设任务'},'全部类型'],['status',taskStates,'全部状态']]]
  }[page];
  return `<section class="panel list">${heading(title,action)}${tools(placeholder,filters)}</section>`;
}
