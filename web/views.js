import {icon,esc,tag,options,button,empty,families,taskStates,claimStates,coverageStates,bases,kinds,shortDate} from './ui.js';

export const pages = {
  overview: ['dashboard','世界总览'], sources:['library','资料库'], claims:['layers','地理证据'],
  coverage:['map','调查覆盖'], tasks:['task','待办事项'], history:['history','建设记录']
};
const active = t => ['open','doing'].includes(t.status);
const newest = a => [...a].reverse();
const more = (page,label='查看全部') => `<button class="more" data-action="page" data-id="${page}">${label}${icon('right',14)}</button>`;
const tile = (symbol,color='') => `<span class="tile ${color}">${icon(symbol,20)}</span>`;
export const editIcon = `<button class="icon-btn" data-action="edit" aria-label="编辑世界信息" title="编辑世界信息">${icon('edit',16)}</button>`;
const part = (title,actions,content,cls='') => `<section class="panel ${cls}"><div class="panel-heading"><h2>${title}</h2>${actions}</div>${content}</section>`;

export function sidebar(w,page) {
  return `<div class="brand"><img src="/mark.svg" alt="" width="34" height="34">WorldCompiler</div>
    ${w?`<button class="switcher" data-action="switch"><span class="thumb ${w.sample?'isles':''}">${w.sample?'':icon('globe',19)}</span><strong>${esc(w.name)}</strong>${icon('switch',16)}</button>
    <nav>${Object.entries(pages).map(([id,[sym,label]])=>`<button class="navitem" data-action="page" data-id="${id}" ${id===page?'aria-current="page"':''}>${icon(sym,19)}${label}
      ${id==='tasks'&& w.tasks.some(active)?`<span class="count">${w.tasks.filter(active).length}</span>`:''}</button>`).join('')}</nav>`:''}
    <div class="side-foot">
      ${button('new','新建世界','plus','navitem create-world')}
      ${button('help','使用指南','book','navitem')}
    </div>`;
}

export function agentInfo(w) {
  const a=w.agent;
  const state=a?.state==='working' && Date.now()-Date.parse(a.updated_at)>120000 ? 'stale' : (a?.state || 'idle');
  const status={working:'AI 工作中',idle:'AI 空闲',waiting:'AI 等待中',error:'AI 任务异常',stale:'AI 报告已过期'}[state];
  return {state,status,detail:a? a.text : '尚无 AI 工作报告'};
}

export function bar(w,page,online) {
  return `<button class="icon-btn" data-action="menu" aria-label="切换导航"><span class="wide">${icon('panel',19)}</span><span class="narrow">${icon('menu',20)}</span></button>
    <span class="crumb">工作台</span><span class="crumb divider">/</span>
    <b>${w?pages[page][1]:'我的世界'}</b><div class="spacer"></div>
    <span class="connection ${online?'':'offline'}"><i></i>${online?'本地已连接':'连接中断'}</span>
    ${w?button('ai','AI 接入','terminal','btn compact')+button('new','新建世界','plus','btn compact narrow'):''}`;
}

function progress(w) {
  const rows = [
    ['资料分析',w.sources,s=>s.status==='analyzed','sources'],
    ['证据核实',w.claims,c=>c.status==='verified','claims'],
    ['任务完成',w.tasks,t=>t.status==='done','tasks'],
  ];
  return part('建设进度',more('coverage','调查覆盖'),`<div class="meters">${rows.map(([label,items,done,page])=>{
    const n=items.filter(done).length;
    return `<button data-action="page" data-id="${page}"><span>${label}<b>${n} <em>/ ${items.length}</em></b></span>
      <progress value="${n}" max="${items.length||1}"></progress></button>`;
  }).join('')}</div>`);
}

function eventList(w,limit) {
  return `<ol class="timeline">${newest(w.events).slice(0,limit).map(ev => {
    const sym={source:'upload',analyze:'file',review:'verified',claim:'layers',create:'globe',task:'task',task_status:'check',activity:'spark',coverage:'map',duplicate:'copy',rename:'edit'}[ev.type];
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

function requestRows(w,requests) {
  const rows=requests.length?requests:w.tasks.filter(active).slice(0,3);
  return part(requests.length?'待补充资料':'下一步任务',more('tasks'),rows.length?
    `<div class="rows">${rows.slice(0,3).map((t,i)=>`<div class="row request">
      <button class="grow" data-action="task" data-id="${t.id}">
       <strong><i class="priority ${t.priority}"></i>${esc(t.title)}</strong>
       <small>${esc(t.detail||'点击查看任务详情')}</small></button>
       ${requests.length?button('supply','补充资料','upload','btn compact supply',t.id):button('task','查看任务','right','btn compact',t.id)}
    </div>`).join('')}</div>` : empty('当前待办已清空','可以记录新问题，或检查资料覆盖情况。'),'requests');
}

function overview(w) {
  const requests=newest(w.tasks).filter(t=>t.kind==='request'&&t.status==='open');
  const a=agentInfo(w);
  const stats=[
    ['library','资料总数',w.sources.length,'sources',''],
    ['layers','地理证据',w.claims.length,'claims','blue'],
    ['task','待办事项',w.tasks.filter(active).length,'tasks','gold'],
    ['alert','争议记录',w.claims.filter(c=>c.status==='disputed').length,'disputes','rose'],
  ];
  return `<div class="hero ${w.sample?'mist':'atlas'}">
    <div class="hero-copy">
      <div class="hero-tag">${icon('compass',15)} ${w.sample?'示例世界':'本地世界'} <span></span></div>
      <div class="title"><h1>${esc(w.name)}</h1>${editIcon}</div>
      <p>${esc(w.description||'从已有资料开始，逐步建立这个世界的地理档案。')}</p>
      ${button('add','添加资料','plus','btn primary')}
    </div>
  </div>
  ${w.agent && a.state!=='idle'? `<button class="live ${a.state}" data-action="page" data-id="history">${icon('spark')} <b>${a.status}</b><span>${esc(a.detail)}</span>${icon('right',16)}</button>`:''}
  <section class="stats">${stats.map(([sym,label,n,dest,tone])=>`<button data-action="page" data-id="${dest}">
    ${tile(sym,tone)}<span>${label}<b>${n}</b></span>${icon('right',15)}</button>`).join('')}</section>
  <div class="columns">
    <div class="stack">
      ${requestRows(w,requests)}
      ${part('最近资料',more('sources'),sourceRows(w,newest(w.sources).slice(0,4)))}
    </div>
    <div class="stack">
      ${progress(w)}
      ${part('近期动态',more('history'),`<button class="status ${a.state}" data-action="ai" title="${esc(a.detail)}"><i></i>${a.status}</button>${eventList(w,4)}`,'events')}
    </div>
  </div>`;
}

function heading(w,page,desc,action='') {
  return `<div class="heading"><div><span>${esc(w.name)}</span><h1>${pages[page][1]}</h1>
    <p>${desc}</p></div>${action}</div>`;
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
  if(!w) return `<div class="welcome"><div class="hero mist"><div class="hero-copy"><h1>我的世界</h1><p>用一个名字开始，或先浏览雾潮群岛示例。</p>
    <div class="actions">${button('new','新建世界','plus','btn primary')}${button('sample','打开示例世界','compass')}</div></div></div></div>`;
  if(page==='overview') return overview(w);
  if(page==='coverage') return heading(w,page,'逐类记录查过哪些资料、遇到哪些限制，以及剩余问题会影响哪些区域。')+
    `<div class="cover-list">${Object.entries(families).map(([key,name],i)=>{
      const c=w.coverage[key];
      const sources=w.sources.filter(s=>s.family===key);
      return part(name,button('coverage','更新','edit','more',key),`<div class="coverage-body">
      ${tag(coverageStates[c.status],{partial:'gold',covered:'green',unavailable:'rose'}[c.status])}
      <p>${esc(c.detail||'暂无调查记录。')}</p>
      <button class="more" data-action="family" data-id="${key}">${sources.length} 份资料 · ${sources.filter(s=>s.status==='analyzed').length} 份已分析 ${icon('right',14)}</button></div>`);
    }).join('')}</div>`;
  if(page==='history') {
    const a=agentInfo(w);
    return heading(w,page,'按时间倒序排列，来自你和本地 AI 的实际操作。',button('ai','AI 接入','terminal'))+
      `<div class="panel full-log"><div class="log-info"><span class="status ${a.state}"><i></i>${a.status}</span>${esc(a.detail)}</div>${eventList(w)}</div>`;
  }
  const conf={
    sources:['文件保存在本机。接收资料后，可在详情中记录分析结果和地理证据。','添加资料','add','搜索名称、内容或版本',[['family',families,'全部来源'],['status',{analyzed:'已分析',pending:'待分析'},'全部状态']]],
    claims:['核实每条主张的依据与出处。核实结果与底图采纳状态分别记录。','记录证据','new-claim','搜索主张或出处',[['basis',bases,'全部依据'],['status',claimStates,'全部状态']]],
    tasks:['分开跟进建设任务和资料请求。收到补充材料后，仍需检查它是否解决了问题。','新建任务','new-task','搜索任务',[['kind',{request:'资料请求',task:'建设任务'},'全部类型'],['status',taskStates,'全部状态']]]
  }[page];
  return heading(w,page,conf[0],button(conf[2],conf[1],'plus','btn primary'))+
    `<section class="panel list">${tools(conf[3],conf[4])}</section>`;
}
