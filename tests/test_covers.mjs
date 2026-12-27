import { test } from 'node:test';
import assert from 'node:assert/strict';
import { autoCover, coverKey, coverUrl, covers, displayTitle } from '../web/covers.js';

test('new worlds with the same name can have independent recommendations', () => {
  const first = {id: 'east', name: '琥珀纪', cover_suggestion: {title: '星门', version: 'one.png'}};
  const second = {...first, id: 'west', cover_suggestion: {title: '古都', version: 'two.jpg'}};
  assert.equal(autoCover(first), 'suggestion');
  assert.equal(coverUrl(first), '/api/worlds/east/cover?suggestion=1&v=one.png');
  assert.equal(coverUrl(second), '/api/worlds/west/cover?suggestion=1&v=two.jpg');
  assert.equal(coverUrl({...first, cover_suggestion: {version: 'next.png'}}),
               '/api/worlds/east/cover?suggestion=1&v=next.png');
  // A changed brief invalidates the suggestion on the server.
  assert.equal(coverUrl({...first, name:'高山之国', cover_suggestion:null}), '/highlands.png');
});

test('manual choices win until automatic selection resumes', () => {
  const w = {id:'a', name:'海岸之城', cover:'custom', cover_version:'my.jpg',
             cover_suggestion:{version:'new.png'}};
  assert.equal(coverKey(w), 'custom');
  assert.equal(coverUrl(w), '/api/worlds/a/cover?v=my.jpg');
  assert.deepEqual(Object.keys(covers), ['mist', 'highlands']);
  for (const [cover, entry] of Object.entries(covers)) {
    assert.equal(coverUrl({...w, cover}), entry.url);
  }
  assert.equal(coverUrl({...w, cover:'auto'}), '/api/worlds/a/cover?suggestion=1&v=new.png');
  assert.equal(coverUrl({...w, cover:'auto', cover_suggestion:null}), '/mist.png');
});

test('unknown fields, origins and version tokens cannot supply image URLs', () => {
  const url = 'https://example.invalid/picture';
  const w = {id:'local', name:'寒山峡谷', cover_url:url};
  for (const cover of ['constructor', '__proto__', 'suggestion', url, null]) {
    assert.equal(coverUrl({...w,cover}), '/highlands.png');
  }
  for (const cover_suggestion of [null, {}, {url}, {version:' '}, url]) {
    assert.equal(coverUrl({...w,cover_suggestion}), '/highlands.png');
  }
  const recommendation = {origin:url, url, version:'v1&other/#2'};
  assert.equal(coverUrl({...w,cover_suggestion:recommendation}), '/api/worlds/local/cover?suggestion=1&v=v1%26other%2F%232');
  assert.equal(coverUrl({...w,cover:'custom',cover_version:'v2&extra'}), '/api/worlds/local/cover?v=v2%26extra');
});

test('landscape hints generalize across scripts and prefer a clear name', () => {
  for (const name of ['蓝色群岛','離島','霧の港町','The Last Harbour','ＣＯＡＳＴＡＬ Lights']) {
    assert.equal(autoCover({id:'a',name,description:'雪山'}), 'mist', name);
  }
  for (const name of ['山脈之国','高原上的城堡','星云浮空城','月の渓谷','風の山々','Valley of Glass','Floating City']) {
    assert.equal(autoCover({id:'b',name,description:'海湾'}), 'highlands', name);
  }
  assert.equal(autoCover({id:'b',name:'黎明',description:'a mountain village'}), 'highlands');
  assert.equal(autoCover({id:'a',name:'山谷与海湾',description:'灯塔'}), 'mist');
  assert.equal(autoCover({id:'a',name:'Seasonal',description:'山城'}), 'highlands');
});

test('neutral titles and renames keep a stable landscape without carrying a theme forward', () => {
  const w = {id:'a',name:'晨星'};
  assert.equal(autoCover(w), autoCover({...w,name:'黄昏',revision:3}));
  assert.notEqual(autoCover(w), autoCover({...w,id:'b'}));
  assert.equal(autoCover({...w,name:'海湾'}), 'mist');
  assert.equal(autoCover({...w,name:'雪山'}), 'highlands');
  assert.equal(coverUrl({...w,sample:true}), '/mist.png');
  assert.equal(coverUrl({...w,sample:true,cover:'highlands'}), '/highlands.png');
  assert.equal(autoCover({...w,sample:true,cover_suggestion:{version:'a'}}), 'suggestion');
});

test('edition and rehearsal annotations remain in the displayed title', () => {
  for (const name of ['群星 · 终章（旧版）', '长夜 · 原创世界（本地演练）', '<海岸> & "天穹"']) {
    assert.equal(displayTitle(Object.freeze({name:'  '+name+'  '})), name);
  }
});
