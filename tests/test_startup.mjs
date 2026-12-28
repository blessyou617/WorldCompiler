import {test} from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate} from 'node:timers/promises';

const project = id => ({id:id.repeat(32), name:'Bay', source_count:0, updated_at:'2026-01-01',
  sources:[], claims:[], tasks:[], events:[]});
const [a,b] = ['a','b'].map(project);
const api = '/api/worlds';

// Load the real startup and click handlers with an in-memory inventory and no polling.
async function start(t, inventory, remembered, query='') {
  const requests=[], main={}, listeners={};
  const modal={addEventListener(){},querySelector(){},close(){}};
  const nodes={'#modal':modal,'#main':main,'#bar':{}};
  const location=new URL('http://127.0.0.1:8770/'+query);
  const storage=new Map([['wc-world',remembered]]);
  t.mock.method(globalThis,'setInterval',()=>{});
  t.mock.method(globalThis,'fetch',async path=>{
    requests.push(path);
    return {ok:true,json:async()=>path===api?inventory:inventory.worlds.find(w=>path===api+'/'+w.id)};
  });
  const globals={
    location,
    history:{replaceState(_state,_title,url){location.href=url.href;}},
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
    document:{activeElement:{},querySelector:q=>nodes[q],querySelectorAll:()=>[],
      addEventListener(type,fn){listeners[type]=fn;}},
    window:{addEventListener(){},scrollTo(){}}
  };
  for(const [key,value] of Object.entries(globals)) {
    const old=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>old?Object.defineProperty(globalThis,key,old):delete globalThis[key]);
  }
  await import('../web/app.js?'+encodeURIComponent(t.name));
  await setImmediate();
  return {requests,main,location,storage,async click(action,id){
    listeners.click({target:{closest:()=>({dataset:{action,id}})}});
    await setImmediate();
  }};
}

test('an unreadable last world waits for an explicit choice without opening the newest world',async t=>{
  const {requests,main,location,storage,click}=await start(t,{worlds:[b],unreadable:[a.id]},a.id);
  assert.deepEqual(requests,[api]);
  assert.equal(storage.get('wc-world'),a.id);
  assert.equal(location.search,'');
  assert.match(main.innerHTML,/上次使用的世界/);
  assert.match(main.innerHTML,/清单无法读取/);
  assert.ok(main.innerHTML.includes('data-action="open" data-id="'+b.id+'"'));
  await click('open',b.id);
  assert.deepEqual(requests,[api,api+'/'+b.id]);
  assert.equal(storage.get('wc-world'),b.id);
  assert.equal(location.search,'?world='+b.id);
  assert.match(main.innerHTML,/世界设定/);
});

test('a missing bookmark survives retry and overrides a remembered same-name world',async t=>{
  const inventory={worlds:[b],unreadable:[]};
  const query='?world='+a.id;
  const {requests,main,location,storage,click}=await start(t,inventory,b.id,query);
  assert.deepEqual(requests,[api]);
  assert.equal(storage.get('wc-world'),b.id);
  assert.equal(location.search,query);
  assert.match(main.innerHTML,/链接中的世界/);
  assert.match(main.innerHTML,/data-action="retry"/);
  inventory.worlds.push(a);
  await click('retry');
  assert.deepEqual(requests,[api,api,api+'/'+a.id]);
  assert.equal(storage.get('wc-world'),a.id);
  assert.match(main.innerHTML,/世界设定/);
});

test('an empty directory still offers a new world or sample while preserving a missing ID',async t=>{
  const {requests,main,storage}=await start(t,{worlds:[],unreadable:[]},a.id);
  assert.deepEqual(requests,[api]);
  assert.equal(storage.get('wc-world'),a.id);
  assert.match(main.innerHTML,/上次使用的世界/);
  assert.match(main.innerHTML,/data-action="new"/);
  assert.match(main.innerHTML,/data-action="sample"/);
});

test('a visit without a bookmark or remembered world still opens the newest project',async t=>{
  const {requests,main,storage}=await start(t,{worlds:[b,a],unreadable:[]},null);
  assert.deepEqual(requests,[api,api+'/'+b.id]);
  assert.equal(storage.get('wc-world'),b.id);
  assert.match(main.innerHTML,/世界设定/);
});
