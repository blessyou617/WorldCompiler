// Exercise comparison cards through their public task and reply forms.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {addForm, sourceForm, taskForm} from '../web/dialogs.js';
import {isQuestion} from '../web/ui.js';

const chart = {id:'c1', title:'Winter chart', summary:'Western channel', text:'Unabridged log'};
const log = {id:'c2', title:'Spring journal', text:'Eastern channel'};
const world = {sources:[chart, log]};
const request = {
  id:'r', kind:'request', status:'open', title:'Choose the reference edition',
  options:[
    {label:'Winter', detail:'Before the thaw', source_id:chart.id},
    {label:'Spring', source_id:log.id}
  ]
};

test('choices default to a note without relying on language or question marks', () => {
  for (const title of [request.title, '参照する版を選択', 'Elegir la edición', '변경 기준 선택']) {
    const item={...request,title};
    assert.equal(isQuestion(item),true);
    assert.match(addForm(item), /name="kind" value="note"/);
    assert.match(taskForm(world,item), /data-action="supply"[^]*自己回答/);
  }
  assert.equal(isQuestion({...request,kind:'task'}),false);
  assert.doesNotMatch(taskForm(world,{...request,kind:'task'}),/choose-answer|Winter/);
});

test('each card expands its own source and prefers a summary to raw text', () => {
  const html=taskForm(world,request);
  const cards=html.split('class="choice-card"').slice(1);
  assert.equal(cards.length,2);
  assert.match(cards[0],/<b>A<\/b>[^]*Before the thaw[^]*<details><summary>[^]*Winter chart<\/summary>[^]*Western channel[^]*data-action="source" data-id="c1"/);
  assert.doesNotMatch(cards[0], /Unabridged log|Eastern channel/);
  assert.match(cards[1],/<b>B<\/b>[^]*Spring journal<\/summary>[^]*Eastern channel[^]*data-action="source" data-id="c2"/);
  const missing=taskForm({sources:[]},request);
  assert.doesNotMatch(missing,/data-action="source"|undefined/);
  assert.match(missing,/Winter[^]*Spring/);
});

test('a long excerpt stays compact and its full record links back to the question', () => {
  const source={...log,kind:'note',text:'X'.repeat(500000),created_at:'2026-01-01T00:00:00Z'};
  const w={sources:[source],claims:[]};
  const cards=taskForm(w,request);
  assert.match(cards,/XXX…/);
  assert.ok(cards.length<10000);
  const full=sourceForm(w,source,request.id);
  assert.ok(full.includes(source.text));
  assert.match(full,/data-action="task"[^>]*data-id="r"[^]*返回问题/);
  assert.doesNotMatch(sourceForm(w,source),/返回问题/);
});

test('choosing an answer prepares an editable draft with a separate submit control', () => {
  const controls=taskForm(world,request).match(/<button[^>]*data-action="choose-answer"[^>]*>/g);
  assert.equal(controls.length,request.options.length);
  controls.forEach((control,i)=>{
    assert.match(control,/type="button"/);
    assert.ok(control.includes(`data-id="${i}"`));
    const draft=addForm(request,'note',request.options[i].label);
    assert.match(draft,/data-form="source" data-id="r"/);
    const [field,text]=draft.match(/<textarea name="text"[^>]*>([^]*)<\/textarea>/);
    assert.equal(text,request.options[i].label);
    assert.doesNotMatch(field,/readonly|disabled/);
    assert.match(draft,/type="submit">提交回答<\/button>/);
    assert.doesNotMatch(draft,/name="source_id"|name="option"|onchange=/);
  });
  assert.match(addForm(request),/<textarea name="text"[^>]*><\/textarea>/);
  assert.match(addForm(request,'file'),/name="kind" value="file"/);
  assert.match(addForm(request,'link'),/name="kind" value="link"/);
});

test('choice text and source excerpts are inert in both cards and reply drafts', () => {
  const option={label:'</textarea><script>go()</script>',detail:'<b>"bad" & unsafe</b>',source_id:chart.id};
  const source={...chart,title:'</summary><img src=x>',summary:'<iframe>'};
  const item={...request,options:[option,request.options[1]]};
  const html=taskForm({sources:[source]},item);
  const draft=addForm(item,'note',option.label);
  for (const markup of [html,draft]) {
    assert.match(markup,/&lt;\/textarea&gt;&lt;script&gt;/);
    assert.doesNotMatch(markup,/<script|<img|<iframe/);
  }
  assert.match(html,/&lt;b&gt;&quot;bad&quot; &amp; unsafe/);
  assert.match(html,/&lt;\/summary&gt;&lt;img src=x&gt;[^]*&lt;iframe&gt;/);
  assert.equal(draft.match(/<\/textarea>/g).length,1);
});

test('original choices remain inspectable but inactive after a request leaves open status', () => {
  for (const status of ['doing','done','deferred','unavailable']) {
    const html=taskForm(world,{...request,status});
    assert.match(html,/<summary>查看原选项<\/summary>[^]*Winter[^]*Spring/);
    assert.match(html,/data-action="source" data-id="c1"/);
    assert.doesNotMatch(html,/choose-answer|自己回答/);
    if(status==='done') assert.doesNotMatch(html,/data-action="supply"/);
  }
});

test('older requests keep the file or free answer flow without comparison controls', () => {
  const plain={id:'old',kind:'request',title:'Original chart',status:'open'};
  const question={...plain,title:'Which chart?'};
  assert.equal(isQuestion(plain),false);
  assert.match(addForm(plain),/name="kind" value="file"/);
  assert.match(addForm(question),/name="kind" value="note"/);
  assert.doesNotMatch(taskForm(world,plain)+taskForm(world,question),/choice-card|choose-answer|查看原选项/);
});
