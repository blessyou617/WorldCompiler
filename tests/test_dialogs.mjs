import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addForm, sourceTitle, taskForm } from '../web/dialogs.js';

const question = {
  id: 'request', kind: 'request', status: 'open', title: '从 "北湾" 出发吗？',
  detail: '旧地名为 <北湾>。'
};
const chart = {...question, title: '灰岬灯塔旧测绘图', detail: '钟礁在灯塔的哪一侧？'};

test('a question opens a one-field reply using the existing note and task fields', () => {
  const html = addForm(question);
  assert.match(html, /data-form="source" data-id="request"/);
  assert.match(html, /name="kind" value="note"/);
  assert.match(html, /直接回答/);
  assert.match(html, /<textarea name="text"[^>]*required/);
  assert.match(html, /name="title"[^>]*value="从 &quot;北湾&quot; 出发吗？"/);
  assert.match(html, /&lt;北湾&gt;/);
  assert.match(addForm({...question, title:'哪个版本'}), /name="kind" value="note"/);
  assert.match(addForm(chart), /name="kind" value="file"/);
  assert.match(addForm(question, 'file'), /name="kind" value="file"/);
});

test('only the source itself is required and metadata stays editable', () => {
  for (const task of [undefined, question, chart]) {
    for (const [kind, field] of [['note', 'text'], ['link', 'url'], ['file', 'file']]) {
      const html = addForm(task, kind);
      assert.equal(html.match(/\brequired\b/g).length, 1);
      assert.ok(html.includes(`name="${field}"`));
      const details = html.match(/<details[^>]*>([\s\S]*?)<\/details>/)[1];
      assert.match(details, /name="family"/);
      assert.match(details, /name="edition"/);
      if (kind !== 'file') assert.match(details, /name="title"/);
      assert.doesNotMatch(details, /\brequired\b/);
    }
  }
});

test('automatic names retain explicit titles and keep URL parameters out of activity', () => {
  assert.equal(sourceTitle({title: ' 手记 ', text: '潮汐'}), '手记');
  assert.equal(sourceTitle({text: '\n  潮汐\r\n初九'}), '潮汐');
  assert.equal(sourceTitle({text: '岸'.repeat(39)+'🌊潮'}), '岸'.repeat(39)+'🌊…');
  assert.equal(sourceTitle({url: 'https://example.org/page?key=private'}), 'example.org');
});

test('a received reply links to the pending note and previews its text instead of repeating the question', () => {
  const reply = {id:'s', task_id:question.id, title:question.title, kind:'note', status:'pending', text:'从 <南湾> 出发。'};
  const html = taskForm({sources:[reply]}, {...question, status:'doing', source_id:reply.id});
  assert.match(html, /data-action="source" data-id="s"/);
  assert.match(html, /待分析 · 从 &lt;南湾&gt; 出发。/);
  assert.equal(html.match(/&quot;北湾&quot;/g).length, 1);
});

test('open requests prioritize a response and completed requests only allow status changes', () => {
  const world = {sources: []};
  for (const task of [question, chart]) {
    const html = taskForm(world, task);
    assert.match(html, /class="btn primary" data-action="supply"/);
    assert.match(html, /data-action="defer"/);
    assert.match(html, /data-action="decline"/);
    assert.match(html, /<details[^>]*>[\s\S]*name="status"[\s\S]*type="submit"[\s\S]*<\/details>/);
    assert.equal(html.match(/btn primary/g).length, 1);
  }
  const done = taskForm(world, {...question, status: 'done'});
  assert.doesNotMatch(done, /data-action="(supply|defer|decline)"/);
  assert.match(done, /value="done" selected/);
  assert.match(done, /type="submit"/);
});
