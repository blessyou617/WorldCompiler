// Optional presentation checks. Run with Node 22, no packages or server needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agentInfo, pages, results, view } from '../web/views.js';
import { addForm, claimForm, sourceForm, worldForm } from '../web/dialogs.js';

const sample = {
  id: 'local', name: 'North Inlet', description: 'Working copy', agent: null,
  sources: [{id: 's', kind: 'note', title: '<chart>', text: 'River & hill',
             family: 'primary', status: 'pending', created_at: '2026-01-01T00:00:00Z'}],
  claims: [{id: 'c', source_id: 's', text: 'Lighthouse west', locator: 'p. 1',
            basis: 'inference', status: 'disputed'}],
  tasks: [{id: 't', title: 'Missing legend', kind: 'request', status: 'open'}],
  events: [],
  coverage: Object.fromEntries(['primary', 'visual', 'community', 'analog']
    .map(family => [family, {status: 'unchecked', detail: ''}]))
};

test('every view and all three source forms render without a running agent', () => {
  for (const page of Object.keys(pages)) assert.ok(view(sample, page).length > 0);
  assert.match(worldForm(), /name="name"/);
  for (const [kind, field] of [['file','file'], ['note','text'], ['link','url']]) {
    assert.ok(addForm(sample.tasks[0], kind).includes('name="' + field + '"'));
  }
  assert.match(view(sample, 'overview'), /Missing legend/);
  for (const status of ['deferred', 'unavailable', 'done']) {
    const world = {...sample, tasks: [{...sample.tasks[0], status}]};
    assert.doesNotMatch(view(world, 'overview'), /Missing legend/);
    assert.match(results(world, 'tasks', {search: ''}), /Missing legend/);
  }
});

test('disputes remain discoverable and source text is inert', () => {
  const html = results(sample, 'claims', {search: 'chart', status: 'disputed'});
  assert.match(html, /Lighthouse west/);
  assert.match(claimForm(sample, sample.claims[0]), /&lt;chart&gt;/);
  assert.doesNotMatch(results(sample, 'claims', {search:'', status:'verified'}), /Lighthouse west/);
  assert.match(sourceForm(sample, sample.sources[0]), /River &amp; hill/);
  assert.doesNotMatch(view({...sample, name:'<img onerror=alert()>'}, 'overview'), /<img/);
});

test('working reports expire and waiting stays distinct from idle', () => {
  assert.equal(agentInfo(sample).state, 'idle');
  const report = {state:'working', text:'Checking sources', updated_at:new Date().toISOString()};
  assert.equal(agentInfo({agent: report}).state, 'working');
  const old = {...report, updated_at: new Date(Date.now() - 121000).toISOString()};
  assert.equal(agentInfo({agent: old}).state, 'stale');
  assert.equal(agentInfo({agent: {...old, state:'waiting'}}).state, 'waiting');
});
