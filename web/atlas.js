import {esc,icon,button,tag,taskStates,shortDate} from './ui.js';
import {wrap,input,area,select,field,note} from './dialogs.js';

function citations(sources,ids) {
  return `<div class="citations">${ids.map(id=>{
    const source=sources.get(id);
    if(!source) return tag('来源缺失','rose');
    return `<button data-action="source" data-id="${esc(id)}">${icon('book',14)}<span>${esc(source.title)}</span></button>`;
  }).join('')}</div>`;
}

export function settingSection(w) {
  const s=w.setting;
  const sources=new Map(w.sources.map(row=>[row.id,row]));
  const reviewed=w.sources.filter(row=>row.status==='analyzed');
  const label=s?(s.actor==='ai'?'AI 整理':'手动整理'):'';
  const setup=w.map_overview?'':button('map-setup','设置地图','map','more');
  let content;
  if(s) {
    const citationsUsed=new Set([...s.source_ids,...s.facts.flatMap(f=>f.source_ids)]);
    const pending=w.sources.length-reviewed.length;
    content=`<div class="setting-text">
      ${s.title?`<h3>${esc(s.title)}</h3>`:''}<p>${esc(s.text)}</p>
      ${citations(sources,s.source_ids)}
    </div>
    ${s.facts.map(f=>`<details class="setting-fact"><summary>${esc(f.title)}${icon('down',16)}</summary>
      <p>${esc(f.text)}</p>${citations(sources,f.source_ids)}</details>`).join('')}
    <div class="setting-meta">${s.stale?button('ai','资料已更新，设定待复核','history','more needs-review'):
      `${label} · ${shortDate(s.updated_at)}`}
      <span>引用 ${citationsUsed.size} 份资料${pending?' · 另有 '+pending+' 份待分析':''}</span>
    </div>`;
  } else if(reviewed.length) {
    const source=reviewed[reviewed.length-1];
    content=`<div class="setting-text"><h3>资料摘录</h3>
      <p>${esc(source.summary)}</p>${citations(sources,[source.id])}</div>
      <div class="setting-meta">尚未汇总世界设定${button('ai','接入 AI 整理','spark','more')}</div>`;
  } else {
    content=`<div class="setting-text"><h3>${w.sources.length?'从第一条线索开始':'从第一份资料开始'}</h3>
      <p>收集地图、原文或场景记录。你的 AI 分析资料后，可以在这里汇总世界的地貌、聚落和通行方式，并为每一项标出出处。</p></div>
      <div class="actions">${w.sources.length?button('page','查看资料','library','btn compact','sources'):button('add','添加资料','plus','btn compact')}
      ${button('ai','AI 接入','spark','more')}</div>`;
  }
  return `<section class="panel setting"><div class="panel-heading"><h2>${icon('book',19)}世界设定</h2>${setup}</div>${content}</section>`;
}

const mapUrl=w=>'/api/worlds/'+encodeURIComponent(w.id)+'/map?v='+encodeURIComponent(w.map_overview.source_id);
const percent=n=>Number((n*100).toFixed(6));
const position=p=>`left:${percent(p.x)}%;top:${percent(p.y)}%`;
const taskFor=(w,p)=>p.task_id?w.tasks.find(t=>t.id===p.task_id):null;
const status=(w,p)=>taskFor(w,p)?.status||'pin';
const tone=(w,p)=>({done:'green',doing:'blue',open:'gold'}[status(w,p)]||'');

function marker(w,p,i) {
  return `<button class="map-pin ${status(w,p)}" type="button" style="${position(p)}"
    data-action="point" data-id="${i}" title="${esc(p.title)}" aria-label="工作点 ${i+1}，${esc(p.title)}">${i+1}</button>`;
}

function sheet(w,editor=false,point=null) {
  const map=w.map_overview;
  const pins=editor?`<span class="map-pin target" ${point?`style="${position(point)}"`:'hidden'}>${icon('plus',16)}</span>`:
    map.points.map((p,i)=>marker(w,p,i)).join('');
  return `<div class="map-surface"><div class="map-sheet ${editor?'position-picker':''}">
    <img draggable="false" alt="${esc(map.title)}" src="${mapUrl(w)}">${pins}
  </div><p hidden class="map-error">无法读取这版地图，请检查原文件或重新设置地图。</p></div>`;
}

export function mapSection(w) {
  const map=w.map_overview;
  const items=map.points.map((p,i)=>`<button class="map-index" data-action="point" data-id="${i}">
    <b class="number ${status(w,p)}">${i+1}</b><span>${esc(p.title)}</span>
    ${p.task_id?tag(taskStates[status(w,p)],tone(w,p)):icon('right',15)}</button>`).join('');
  return `<section class="panel atlas">
    <div class="panel-heading"><h2>${icon('map',20)}地图概览</h2>
      <div class="actions">${button('map-setup','设置地图','edit','more')}
      ${button('new-point','标注工作点','plus','btn primary compact')}</div></div>
    <div class="atlas-layout">
      <div class="atlas-image">${sheet(w)}
        <div class="map-caption">${button('source',map.title,'file','more',map.source_id)}
        ${button('expand-map','放大查看','search','more')}</div></div>
      <div class="map-indexes"><h3>关键工作点 <small>${map.points.length}</small></h3>
        ${items||note('在地图上标出下一处要考察或设计的地点。')}</div>
    </div></section>`;
}

export function mapSetup(w,chosen) {
  const current=w.map_overview;
  const images=w.sources.filter(s=>s.kind==='file'&&(s.id===chosen||s.id===current?.source_id||/\.(?:png|jpe?g|webp)$/i.test(s.filename)));
  if(chosen&&!images.some(s=>s.id===chosen)) throw new Error('未找到刚上传的图片，请从资料库重新选择。');
  const receipt=w.events?.at(-1)?.restored?'已恢复缺失的图片原件。':
    w._duplicate?'已沿用相同图片，保留原资料的版本和出处。':'图片已存入研究资料。';
  const lead=(chosen?note(receipt):'')+
    note('选择资料库中的地图图片。概览用于跟踪设计工作，不代表底图已采纳。');
  const upload=button('map-upload','上传地图资料','upload',images.length?'more':'btn primary');
  if(!images.length) return wrap('设置地图',lead+upload+note('支持 JPG、PNG 和 WebP，最大 10 MiB。'));
  const files=Object.fromEntries(images.map(s=>[s.id,[s.title,s.edition,s.id.slice(0,6)].filter(Boolean).join(' · ')]));
  return wrap('设置地图',lead+select('source_id','地图图片',files,chosen||current?.source_id)+upload+
    input('title','地图标题（选填）','默认使用资料名称',chosen&&chosen!==current?.source_id?'':current?.title||'',false,200)+
    (current?.points.length?note('更换图片会清空当前标注。旧版地图和工作点保存在项目历史中。'):''),
    'map-setup','保存地图');
}

export function mapUpload() {
  return wrap('上传地图资料',
    `<label class="drop" id="drop"><input type="file" name="file" accept="image/jpeg,image/png,image/webp" required>
      ${icon('upload',24)}<strong id="filename">选择文件或拖到这里</strong>
      <span>JPG、PNG 或 WebP，最大 10 MiB</span></label>`+
    input('edition','版本或出处（选填）','例如，第一版设计草图','',false)+
    note('图片将作为图像资料保存在本机，下一步可将它设为概览图。'),
    'map-upload','上传并继续');
}

export function fullMap(w) {
  return wrap(w.map_overview.title,sheet(w)+note('点击编号查看工作点和关联任务。'));
}

export function pointInfo(w,index) {
  const p=w.map_overview.points[index];
  const task=taskFor(w,p);
  return wrap(p.title,`<div class="meta">${tag(`工作点 ${Number(index)+1}`,'blue')}
    ${task?tag(taskStates[task.status],tone(w,p)):''}</div>
    ${p.detail?field(p.detail):''}
    ${task?button('task',task.title,'task','jump',task.id):''}
    <div class="actions">${button('edit-point','编辑标注','edit','btn primary',index)}
    ${button('remove-point','移除标注','','btn quiet',index)}</div>`);
}

export function pointForm(w,index='') {
  const p=index===''?null:w.map_overview.points[index];
  const tasks=Object.fromEntries(w.tasks.map(t=>[t.id,t.title]));
  const axis=(key,label)=>`<label>${label}<input name="${key}" type="number" step="any" min="0" max="100"
    value="${p?percent(p[key]):''}" placeholder="0 – 100" required></label>`;
  return wrap(p?'编辑工作点':'标注工作点',
    note('点击地图选择位置，或输入距左边、上边的百分比。')+sheet(w,true,p)+
    `<div class="split">${axis('x','距左边 (%)')}${axis('y','距上边 (%)')}</div>`+
    input('title','工作点名称','例如，北岸渡口',p?.title,true,200)+
    select('task_id','关联任务（选填）',{'':'暂不关联',...tasks},p?.task_id)+
    area('detail','说明（选填）','这里有哪些发现或待解决的问题？',p?.detail,false),
    'map-point','保存工作点',index);
}

// Rebuild the whole overlay from the same revision the editor displayed.
export function mapChange(w,{source_id,title,points}) {
  return {action:'map_overview',source_id,title,points,expected_revision:w.revision};
}
export function pointChange(w,index,data) {
  const points=w.map_overview.points.slice();
  if(data) {
    const {x,y,title,detail,task_id}=data;
    const prev=points[index];
    const coord=(v,k)=>prev&&percent(prev[k])===Number(v)?prev[k]:Number(v)/100;
    const point={x:coord(x,'x'),y:coord(y,'y'),title,detail};
    if(task_id) point.task_id=task_id;
    if(index==='') points.push(point);
    else points[index]=point;
  } else points.splice(Number(index),1);
  return mapChange(w,{...w.map_overview,points});
}
