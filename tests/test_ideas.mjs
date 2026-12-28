// Run with Node 22. These views do not require a server or owner data.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ideasPage,ideaForm} from '../web/ideas.js';

const prompt={id:'p', kind:'prompt', actor:'ai', title:'What sound?', text:'At <dawn>',
              created_at:'2026-01-01T00:00:00Z'};
const reply={id:'n', kind:'note', actor:'owner', title:'Ferry', text:'A wooden bell',
             prompt_id:prompt.id, created_at:'2026-01-02T00:00:00Z'};

test('older worlds can add a free note without creating a request or claim',()=>{
  const page=ideasPage({});
  assert.match(page,/data-action="write-idea" data-id=""/);
  assert.match(page,/不计入地理证据和任务进度/);
  assert.doesNotMatch(page,/灵感问题|待你回答|待处理/);
  const form=ideaForm({});
  assert.match(form,/data-form="idea"/);
  assert.match(form,/<textarea name="text"[^>]*required/);
  assert.match(form,/<input name="title"/);
  assert.doesNotMatch(form,/name="title"[^>]*required|prompt_id|source_id|task_id/);
});

test('notes precede optional prompts and show their links without changing the manifest',()=>{
  const another={...reply,id:'n2',title:'Wind'};
  const ideas=Object.freeze([prompt,reply,another]);
  const page=ideasPage({ideas});
  assert.ok(page.includes('Wind') && page.indexOf('Wind')<page.indexOf('Ferry'));
  assert.ok(page.indexOf('Ferry')<page.indexOf('灵感问题'));
  assert.match(page,/灵感来自「What sound\?」/);
  assert.match(page,/已写 2 条创想/);
  assert.match(page,/灵感问题[^]*可选/);
  assert.match(page,/data-action="idea" data-id="n"/);
  assert.match(page,/data-action="idea" data-id="p"/);
  assert.match(page,/data-action="write-idea" data-id="p"/);
  assert.doesNotMatch(page,/待你回答|待处理|直接回答/);
});

test('creating a reply sets its link once and editing preserves the prompt context',()=>{
  const write=ideaForm({ideas:[prompt]},null,prompt);
  assert.match(write,/<input type="hidden" name="prompt_id" value="p">/);
  const edit=ideaForm({ideas:[prompt,reply]},reply);
  assert.match(edit,/data-form="edit_idea" data-id="n"/);
  assert.match(edit,/What sound\?/);
  assert.match(edit,/A wooden bell/);
  assert.doesNotMatch(write+edit,/source_id|task_id/);
  assert.doesNotMatch(edit,/name="prompt_id"|name="kind"/);
});

test('only untouched and unanswered moved requests offer restoration',()=>{
  const moved={...prompt,original_request:{id:'r'}};
  const world={ideas:[moved]};
  const edit=ideaForm(world,moved);
  assert.match(edit,/data-action="restore-request" data-id="p"/);
  assert.match(edit,/name="title"[^>]*required/);
  assert.doesNotMatch(edit,/name="text"[^>]*required/);
  assert.match(ideaForm(world,null,moved),/无法恢复原资料请求/);
  const changed={...moved,history:[prompt]};
  assert.doesNotMatch(ideaForm({ideas:[prompt]},prompt),/restore-request/);
  assert.doesNotMatch(ideaForm({ideas:[changed]},changed),/restore-request/);
  assert.doesNotMatch(ideaForm({ideas:[moved,reply]},moved),/restore-request/);
});

test('untrusted titles, text, ids and historical edits remain plain text',()=>{
  const previous={...reply,title:'<script>old</script>',text:'<img src=x>'};
  const unsafe={...reply,id:'x" onclick="x',title:'" onfocus="x',text:'</textarea><script>',history:[previous]};
  const w={ideas:[prompt,unsafe]};
  const markup=ideasPage(w)+ideaForm(w,unsafe);
  assert.match(markup,/&lt;dawn&gt;/);
  assert.match(markup,/&lt;script&gt;old&lt;\/script&gt;/);
  assert.match(markup,/&lt;\/textarea&gt;&lt;script&gt;/);
  assert.doesNotMatch(markup,/<script|<img|"( onclick| onfocus)="/);
});
