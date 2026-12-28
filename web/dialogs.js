import {icon,esc,tag,options,button,families,taskStates,claimStates,coverageStates,bases,kinds,shortDate,isQuestion} from './ui.js';
import {covers,autoCover,coverUrl} from './covers.js';
import {agentInfo} from './views.js';

export function wrap(title,body,action='',submit='保存',id='') {
  return `<div class="dialog-top"><h2 id="dialog-title">${esc(title)}</h2>
    <button type="button" class="icon-btn" data-action="close" aria-label="关闭">${icon('close',21)}</button></div>
    <form data-form="${action}" data-id="${esc(id)}">
    <div class="dialog-body">${body}<p id="error" role="alert"></p></div>
    ${action&&submit?`<footer>${button('close','取消')}<button class="btn primary" type="submit">${submit}</button></footer>`:''}</form>`;
}
const input=(key,label,placeholder='',value='',req=true,len=500) => `<label>${label}<input name="${key}" placeholder="${esc(placeholder)}" value="${esc(value)}" maxlength="${len}" ${req?'required':''}></label>`;
const area=(key,label,placeholder='',value='',req=true,len=65536) => `<label>${label}<textarea name="${key}" rows="4" placeholder="${esc(placeholder)}" maxlength="${len}" ${req?'required':''}>${esc(value)}</textarea></label>`;
const select=(key,label,values,current) => `<label>${label}<select name="${key}">${options(values,current)}</select></label>`;
const note=msg=>`<p class="tip">${esc(msg)}</p>`;
const field=t=>`<p class="detail">${esc(t)}</p>`;
const split=(...rows)=>`<div class="split">${rows.join('')}</div>`;
const jump=(id,title,act='source')=>`<button type="button" class="jump" data-action="${act}" data-id="${esc(id)}">${icon('right',15)}${esc(title)}</button>`;
export {input,area,select,note,field};
export function worldForm(w) {
  return wrap(w?'编辑世界信息':'新建世界',
    input('name','世界名称','仅需一个名字',w?.name,true,200)+area('description','世界描述（选填）','描述想要的世界、版本或时期…',w?.description,false)+
    note(w?(w.cover_suggestion?'修改名称或描述后会重新匹配封面，保留手动选择。':'更名不会改变世界 ID、已保存的资料或任务。'):'工作台会建立本地档案和三项起步任务。可随时接入你自己的 AI。'),
    w?'rename':'create',w?'保存修改':'创建世界');
}

export function switcher(w,worlds,unreadable,fromLink=false) {
  const rows=worlds.map(o=>`<button type="button" class="row" data-action="open" data-id="${o.id}">
    <img class="thumb" loading="lazy" src="${esc(coverUrl(o))}" alt="">
    <span class="grow"><strong>${esc(o.name)}</strong><small>${o.sample?'示例 · ':''}${o.source_count} 份资料 · 更新于 ${shortDate(o.updated_at)} · ${esc(o.id.slice(0,6))}</small></span>
    ${o.id===w?.id?icon('check'):icon('right')}</button>`).join('');
  const choices=`${rows?`<div class="picker">${rows}</div>`:''}
    ${unreadable.length?note('有 '+unreadable.length+' 份清单无法读取，请检查本地数据目录。'):''}
    <div class="actions">${button('new','新建世界','plus','btn primary')}
    ${worlds.some(o=>o.sample)?'':button('sample','打开示例世界','compass')}</div>`;
  if(w) return wrap('切换世界',choices);
  return `<section class="panel progress">
    <div class="panel-heading"><h2>无法打开${fromLink?'链接中的':'上次使用的'}世界</h2>${button('retry','重试','history','btn compact')}</div>
    <p>请检查工作台端口和数据目录后重试。${worlds.length?'也可以从下方选择其他世界。':''}</p>
    ${choices}</section>`;
}

export function coverForm(w) {
  const selected=w.cover||'auto';
  const radio=key=>`<input type="radio" name="cover" value="${key}" ${selected===key?'checked':''}>`;
  const choices=Object.entries(covers).map(([key,c])=>`<label>${radio(key)}
    <img src="${c.url}" alt=""><span>${c.label}</span></label>`).join('');
  const auto=autoCover(w);
  const suggestion=auto==='suggestion'?w.cover_suggestion:null;
  const information=suggestion?`<div class="suggestion-info">
    <img src="${esc(coverUrl({...w,cover:'auto'}))}" alt="">
    <div><strong>${esc(suggestion.title)}</strong>
      <details class="form-options"><summary>为什么选这张图？</summary>
        ${field(suggestion.reason)}${note('出处 · '+suggestion.origin)}
      </details>
    </div></div>`:note('先按世界名称和描述选择风景。接入自己的 AI 后，可由它根据世界设定推荐专属封面。');
  return wrap('更换封面',`<label class="auto-cover">${radio('auto')}自动匹配
      <span>${suggestion?'AI 推荐':covers[auto].label}</span></label>
    ${information}
    <div class="cover-options">${choices}</div>
    <div class="custom-choice">
      <label class="auto-cover">${radio('custom')}自定义图片</label>
      <label class="choose-image">${icon('upload',16)}选择图片<input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label>
    </div>
    ${selected==='custom'?`<img class="preview" src="${esc(coverUrl(w))}" alt="当前封面">`:''}
    <canvas class="preview" hidden aria-label="预览所选图片"></canvas>
    ${note('支持 JPG、PNG 和 WebP，最大 10 MiB。封面仅用于展示，保存在本机，不计入资料。')}`,
    'cover','保存封面');
}

export function sourceTitle({title='',text='',url=''}) {
  if(title.trim()) return title.trim();
  if(url) {
    // Do not put query parameters into the source list or activity log.
    try {return new URL(url).hostname;}
    catch {return '';} // The API reports invalid links.
  }
  const first=Array.from(text.trim().split(/[\r\n]/,1)[0]);
  return first.length>40?first.slice(0,40).join('')+'…':first.join('');
}

export function addForm(task,kind=isQuestion(task)?'note':'file',answer='') {
  const modes=isQuestion(task)?['note','file','link']:Object.keys(kinds);
  const tabs=modes.map(key=>`<button type="button" class="mode${key===kind?' selected':''}" data-action="kind"
    data-id="${key}" aria-pressed="${key===kind}">${icon(key,17)}${key==='note'&&task?'直接回答':kinds[key]}</button>`).join('');
  const fields={
    file:`<label class="drop" id="drop"><input type="file" name="file" required>
        ${icon('upload',25)}<strong id="filename">选择文件或拖到这里</strong>
        <span>最多 64 MiB，保存在本机</span></label>`,
    link:input('url','网址','https://…','',true,8192)+note('只保存网址，不会自动下载网页。'),
    note:area('text',task?'你的回答':'笔记内容',task?'写下你知道的情况，也可以说明哪里还不确定…':'写下摘录、观察或其他线索…',answer,true,300000),
  };
  const name=kind==='file'?'':input('title','资料名称',kind==='link'?'默认使用网站域名':'默认使用笔记首行',task?.title,false);
  const submit={file:'上传文件',link:'保存链接',note:task?'提交回答':'保存笔记'};
  return wrap(task?.title||'添加资料',
    `<div class="modes" role="group" aria-label="资料类型">${tabs}</div>
    <input type="hidden" name="kind" value="${kind}">${fields[kind]}
    <details class="form-options"><summary>${name?'名称、':''}类别与出处（选填）</summary>${name}
      ${split(select('family','来源类别',families),input('edition','版本或出处','例如第一版','',false))}
    </details>
    ${task?.detail?`<details class="form-options"><summary>查看请求说明</summary>${field(task.detail)}</details>`:''}`, 'source',submit[kind],task?.id);
}

export function provenanceForm(s) {
  const p=s.provenance||{};
  return wrap('出处与使用范围',field(s.title)+
    input('credit','作者或署名','保留原文，无法确认可留空',p.credit,false)+
    input('published','发表日期','可填写年份或约略日期',p.published,false,100)+
    input('reference','原始出处','书目、原始页面或上游资料编号',p.reference,false,2048)+
    area('usage','使用范围','区分本机存档、改编和公开转载。未知可留空。',p.usage,false,2000)+
    note('仅记录已知情况。保存不会改变资料原件、分析状态或分享权限。'),
    'provenance','保存出处',s.id);
}

export function sourceForm(w,s,returnTask) {
  const claims=w.claims.filter(c=>c.source_id===s.id);
  const p=s.provenance;
  const body=`${returnTask?button('task','返回问题','','btn compact',returnTask):''}
    <div class="meta">${tag(families[s.family])}${tag(kinds[s.kind])}${tag(s.status==='analyzed'?'已分析':'待分析',s.status==='analyzed'?'green':'gold')}</div>
    ${note([s.edition,shortDate(s.created_at)].filter(Boolean).join(' · '))}
    ${s.kind==='note'?field(s.text):s.kind==='link'?`<a class="jump" target="_blank" rel="noopener noreferrer" href="${esc(s.url)}">${icon('link')}${esc(s.url)}</a>`:
      `<a class="jump" href="/api/worlds/${w.id}/files/${s.id}" download>${icon('download')} 下载原文件 · ${esc(s.filename)}（${s.size.toLocaleString()} 字节）</a>
      <small class="digest">SHA-256 · ${esc(s.sha256)}</small>`}
    <details class="form-options"><summary>出处与使用范围${p?'':'（待补充）'}</summary>
      ${p?field([p.credit,p.published,p.reference].filter(Boolean).join(' · '))+field(p.usage||'使用范围未知'):note('尚未记录出处和使用范围。')}
      ${button('provenance',p?'编辑出处':'补充出处','edit','more',s.id)}
    </details>
    ${area('summary','分析记录','记录已检查范围、地理线索以及不确定之处…',s.summary)}
    <div class="pair"><h3>关联证据 · ${claims.length}</h3>${button('new-claim','记录证据','plus','more',s.id)}</div>
    ${claims.map(c=>jump(c.id,c.text,'claim')).join('')}
    ${note('保存分析记录后，资料会标为已分析。证据核实与任务完成需要分别确认。')}`;
  return wrap(s.title,body,'analyze','保存分析',s.id);
}

export function claimForm(w,c,sourceId) {
  if(!w.sources.length) return wrap('记录地理证据',note('先添加来源资料，再记录有出处的主张。')+button('add','添加资料','plus','btn primary'));
  if(c) {
    const s=w.sources.find(o=>o.id===c.source_id);
    return wrap('核实地理证据',`<div class="meta">${tag(bases[c.basis])}${tag('未采纳到底图')}</div>
      ${field(c.text)}${jump(s.id,s.title)}${note('出处定位 · '+c.locator)}${select('status','核实状态',claimStates,c.status)}
      ${note('核实状态不会改变原始依据，也不会自动修改底图。')}`,'review','保存状态',c.id);
  }
  return wrap('记录地理证据',select('source_id','来源资料',Object.fromEntries(w.sources.map(s=>[s.id,s.title])),sourceId)+
    area('text','地理主张','每次记录一条可独立核实的信息')+input('locator','出处定位','例：第一章第 3 页、影像时间码、地图局部')+
    select('basis','依据类型',bases),'claim','保存证据');
}

function requestOptions(w,t,open) {
  if(!t.options?.length) return '';
  const cards=t.options.map((o,i)=>{
    const source=o.source_id&&w.sources.find(s=>s.id===o.source_id);
    const text=source?.summary||source?.text||source?.edition||source?.filename||'';
    const excerpt=text.length>400?text.slice(0,400)+'…':text;
    const caption=`<b>${String.fromCharCode(65+i)}</b><span><strong>${esc(o.label)}</strong>
      ${o.detail?`<small>${esc(o.detail)}</small>`:''}</span>`;
    return `<div class="choice-card">
      ${open?`<button type="button" class="choice" data-action="choose-answer" data-id="${i}">${caption}${icon('right',16)}</button>`
        :`<div class="choice">${caption}</div>`}
      ${source?`<details><summary>${icon('book',14)}${esc(source.title)}</summary>
        ${excerpt?field(excerpt):''}${jump(source.id,'打开资料')}</details>`:''}
    </div>`;
  }).join('');
  const list=`<div class="choices">${cards}</div>`;
  return open?note('选择一项预填回答，确认后再提交。你也可以自己写。')+list:
    `<details class="form-options"><summary>查看原选项</summary>${list}</details>`;
}

export function taskForm(w,t) {
  if(!t) return wrap('新建任务',split(select('kind','类型',{task:'建设任务',request:'资料请求'}),select('priority','优先级',{normal:'普通',high:'高'}))+
    input('title','任务名称','需要做什么或补充哪份材料？')+area('detail','任务说明','已尝试的途径、缺失材料的影响、可以继续的工作及完成条件…'),'task','创建任务');
  const request=t.kind==='request';
  const open=request&&t.status==='open';
  const receipts=new Set((w.events||[]).filter(e=>e.task_id===t.id&&['source','duplicate'].includes(e.type)).map(e=>e.source_id));
  const received=w.sources.filter(s=>s.task_id===t.id||s.id===t.source_id||receipts.has(s.id));
  const links=received.map(s=>{
    const label=s.title===t.title?sourceTitle({text:s.text,url:s.url})||s.title:s.title;
    return jump(s.id,(s.status==='analyzed'?'已分析':'待分析')+' · '+label);
  });
  const body=`<div class="meta">${tag(request?'资料请求':'建设任务')}${t.priority==='high'?tag('高优先级','rose'):''}</div>
    ${t.detail?field(t.detail):''}
    ${request?requestOptions(w,t,open):''}
    ${links.join('')}`;
  const status=select('status','任务状态',taskStates,t.status);
  if(open) {
    const reply=isQuestion(t);
    const movable=!received.length&&!t.source_id&&!w.map_overview?.points.some(p=>p.task_id===t.id);
    return wrap(t.title,body+`
      <div class="actions">
          ${button('supply',t.options?.length?'自己回答':reply?'直接回答':'补充资料',reply?'note':'upload',t.options?.length?'btn':'btn primary',t.id)}
        ${button('defer','稍后处理','','btn',t.id)}
        ${button('decline',reply?'我不清楚':'我也没有','','btn',t.id)}
      </div>
      ${movable?button('move-idea','移到个人创想','spark','more',t.id):''}
      <details class="form-options"><summary>更改状态</summary>${status}
        <button class="btn compact" type="submit">保存状态</button>
      </details>`,'task_status','',t.id);
  }
  const supply=request&&t.status!=='done'?button('supply','补充资料','plus','btn',t.id):'';
  return wrap(t.title,body+supply+status,'task_status','保存状态',t.id);
}
export function coverageForm(w,key) {
  return wrap('更新调查 · '+families[key],select('status','覆盖情况',coverageStates,w.coverage[key].status)+
    area('detail','调查记录','查过的范围、关键词、缺失资料、重大矛盾和对制图的影响…',w.coverage[key].detail),'coverage','保存记录',key);
}

export function report(w) {
  const info=agentInfo(w);
  return `<strong>${info.status}</strong>${field(info.detail)}${w.agent?note('最近报告 · '+shortDate(w.agent.updated_at)):''}`;
}
export function aiForm(w,address=location) {
  const prompt=`请按 WorldCompiler 的 AGENTS.md 和 docs/agent-api.md 接手已有项目，先只读核对进度、答复和待复核项。
python -X utf8 wc_agent.py --port ${address.port||80} --handoff ${w.id}
用客户端读取上面命令返回的 manifest_url。在浏览器中查看项目清单：${address.origin}/api/worlds/${w.id}
继续调查，用我的语言展示真实进展和来源。遇到关键选择时，对比选项和依据，发给我直达问题的链接。私人资料只留在本机。`;
  return wrap('接入自己的 AI',`<div class="callout" id="ai-state">${report(w)}</div>
    <p>在本机用你的 AI 打开 WorldCompiler 仓库，发送以下指令。保持工作台服务运行，网页会同步显示它提交的记录。</p>
    <textarea id="prompt" aria-label="AI 接手指令" rows="7" readonly>${esc(prompt)}</textarea>
    <div class="actions">${button('copy','复制接手指令','copy','btn primary')}
    <a class="btn" href="/api/worlds/${w.id}" download="world.json">${icon('download',16)}下载项目清单</a></div>
    ${note('工作台不会自动调用模型。超过 2 分钟未更新的工作报告将标记为过期。清单含本地笔记和记录，不含附件原件，请勿公开分享。')}`);
}
export function help() {
  return wrap('工作台使用指南',`<h3>01　创建或切换世界</h3><p>点顶部的世界名称切换项目。点标题旁的铅笔修改名称和描述。封面优先展示你的手动选择。自动模式下，自己的 AI 可以推荐符合世界设定的图片，点「更换封面」可查看推荐理由。</p>
    <h3>02　补充与分析资料</h3><p>点「添加资料」上传文件、保存链接或写笔记。在「任务」里打开资料请求。遇到多个选项时，展开出处查看依据，选择后可以修改回答再提交。打开资料记录分析和证据，再分别核实。在「资料库 → 地点与关系」用证据关联地点，按版本和时期核对方位、距离及行程。在「场景与氛围」记下让你驻足的瞬间，补充光线、天气和视线核查。体验偏好和灵感可随时写进「资料库 → 个人创想」。</p>
    <h3>03　跟进建设进度</h3><p>总览展示有出处的世界设定。开始制图后，在「设置地图」里选取已上传的地图，在图上标注工作点。在「资料库」查看地理证据与调查覆盖，在「任务」查看请求。点「AI 接入」复制指令给自己的 AI，通过「动态」查看进展。</p>
    <h3>04　保留工作</h3><p>每次提交均写入本机。默认在仓库的 worlds 目录下，备份时请复制完整的世界文件夹，包括清单、附件和自定义封面。</p>
    ${note('示例世界的地理资料和插图均属虚构。插图只用于装饰，不提供测绘依据。')}`);
}
