import {icon,esc,button,shortDate} from './ui.js';
import {wrap,input,area,note,field} from './dialogs.js';

const author = actor => actor==='ai'?'本地 AI':'工作台';
const stamp = idea => idea.updated_at
  ? `${author(idea.updated_by)} 编辑于 ${shortDate(idea.updated_at)}`
  : `${author(idea.actor)} · ${shortDate(idea.created_at)}`;
const scope = '随手记下想体验的场景或自己的设定。创想不计入地理证据和任务进度。';

function noteCard(idea,prompt) {
  const preview=idea.text.trim().slice(0,220);
  return `<button type="button" class="idea-card" data-action="idea" data-id="${esc(idea.id)}">
    <span class="pair"><strong>${esc(idea.title)}</strong>${icon('edit',16)}</span>
    ${preview===idea.title?'':`<span class="idea-preview">${esc(preview)}</span>`}
    ${prompt?`<small class="idea-link">${icon('spark',14)}<span>灵感来自「${esc(prompt.title)}」</span></small>`:''}
    <small>${stamp(idea)}</small>
  </button>`;
}

function promptRow(prompt,count) {
  return `<div class="row idea-prompt" role="group" aria-labelledby="prompt-${esc(prompt.id)}">
    <span class="tile violet">${icon('spark')}</span>
    <div class="grow"><strong id="prompt-${esc(prompt.id)}">${esc(prompt.title)}</strong>
      ${prompt.text?`<small class="idea-preview">${esc(prompt.text.slice(0,220))}</small>`:''}
      <small>${stamp(prompt)}${prompt.original_request?' · 从资料请求转入':''}${count?` · 已写 ${count} 条创想`:''}</small>
    </div>
    <div class="actions">${button('idea','编辑问题','','more',prompt.id)}
      ${button('write-idea',count?'再写一条':'写下想法','edit','btn compact',prompt.id)}</div>
  </div>`;
}

export function ideasPage(w) {
  const ideas=w.ideas||[];
  const prompts=new Map(ideas.filter(i=>i.kind==='prompt').map(p=>[p.id,p]));
  const notes=ideas.filter(i=>i.kind==='note').reverse();
  const counts=new Map();
  for(const {prompt_id:id} of notes) if(id) counts.set(id,(counts.get(id)||0)+1);
  return `<section class="panel ideas">
    <div class="panel-heading"><h2>个人创想</h2>${button('write-idea','写创想','edit','btn primary')}</div>
    ${note(scope)}
    ${notes.length?`<div class="idea-grid">${notes.map(i=>noteCard(i,prompts.get(i.prompt_id))).join('')}</div>`:''}
  </section>` + (prompts.size?`<section class="panel ideas">
    <div class="panel-heading"><h2>灵感问题 <small>可选</small></h2></div>
    <div class="rows">${[...prompts.values()].reverse().map(p=>promptRow(p,counts.get(p.id))).join('')}</div>
  </section>`:'');
}

function history(idea) {
  if(!idea?.history?.length) return '';
  return `<details class="form-options"><summary>查看历史版本（${idea.history.length}）</summary>
    ${[...idea.history].reverse().map(v=>`<div><small>${stamp(v)}</small>
      <p><strong>${esc(v.title)}</strong></p>${field(v.text)}</div>`).join('')}
  </details>`;
}

function canRestore(w,prompt) {
  return prompt?.original_request && !prompt.history?.length && !w.ideas.some(i=>i.prompt_id===prompt.id);
}

export function ideaForm(w,idea=null,prompt=null,scenes=[]) {
  if(idea?.kind==='prompt') {
    const restore=canRestore(w,idea)
      ?note('修改问题或写下回应后，将无法恢复原资料请求。')+
       `<div class="actions">${button('restore-request','恢复为资料请求','history','btn compact',idea.id)}</div>`:'';
    return wrap('编辑灵感问题',input('title','问题','',idea.title)+area('text','补充说明（选填）','',idea.text,false)+
      history(idea)+restore,'edit_idea','保存修改',idea.id);
  }
  const linked=idea?.prompt_id?w.ideas.find(i=>i.id===idea.prompt_id):prompt;
  const context=linked?`<div class="callout"><small>灵感问题</small><strong>${esc(linked.title)}</strong>
    ${linked.text?field(linked.text):''}</div>`:'';
  const link=linked&&!idea?`<input type="hidden" name="prompt_id" value="${esc(linked.id)}">`:'';
  return wrap(idea?'编辑创想':'写创想',context+link+
    area('text','创想','写下一个画面、一段体验，或一条自己的设定…',idea?.text)+
    input('title','标题（选填）','留空时使用正文首行',idea?.title,false)+
    (canRestore(w,linked)?note('写下回应后，将无法恢复原资料请求。'):'')+
    history(idea)+(idea?`<div>${scenes.filter(s=>s.idea_id===idea.id).map(s=>
      button('scene','关联场景 · '+s.title,'compass','jump',s.id)).join('')}
      ${button('scene-idea','据此记录场景','compass','btn compact',idea.id)}</div>`:''),
    idea?'edit_idea':'idea',idea?'保存修改':'保存创想',idea?.id);
}
