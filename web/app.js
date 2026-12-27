import { $, icon, esc, button, taskStates } from './ui.js';
import { pages, bar, view, results, agentInfo } from './views.js';
import { coverUrl } from './covers.js';
import * as forms from './dialogs.js';

let world=null, page='overview', filters={}, online=true, busy=false, polling=false;
let lastState, modalWorld, timer;
let displayedUrl=location.href, historyPending=false, draftChanged=false;
const sourceDrafts=new Map();
const modal=$('#modal');
const endpoint='/api/worlds';
const url=id=>endpoint+'/'+id;
const worldPath=()=>url(world.id);

// Wide artwork fills the banner. Maps and portraits share the space with the title.
document.addEventListener('load',e=>{
  const img=e.target;
  if(img.matches?.('.landscape img + img') && img.naturalWidth<2.2*img.naturalHeight) {
    img.parentElement.classList.add('fit');
  }
},true);
document.addEventListener('error',e=>{
  // An incomplete backup may have kept the manifest but lost its image.
  const img=e.target;
  if(!img.matches?.('.landscape img + img')||!img.isConnected||!world) return;
  img.previousElementSibling.remove();
  img.src=coverUrl({...world,cover:'auto',cover_suggestion:null});
  const control=document.querySelector('.change-cover');
  control.title='原封面无法读取，暂时显示本地风景';
  control.querySelector('span').textContent='封面无法读取 · 更换';
},true);

async function api(path,body) {
  const file=body instanceof File;
  let response;
  try {
    response=await fetch(path,body===undefined?{signal:AbortSignal.timeout(12000)}:{
      method:'POST',headers:{'X-WorldCompiler':'1','Content-Type':file?'application/octet-stream':'application/json'},
      body:file?body:JSON.stringify(body)
    });
  } catch {
    throw new Error('未连接本地工作台。请检查服务是否正在运行。');
  }
  const data=await response.json();
  if(!response.ok) throw Object.assign(new Error(data.error || '请求失败，请重试。'),{status:response.status});
  return data;
}

function toast(msg,failed=false) {
  const node=$('#toast');
  node.innerHTML=icon(failed?'alert':'verified',18)+esc(msg);
  node.className=failed?'show fail':'show';
  clearTimeout(timer);
  timer=setTimeout(()=>node.className='',4200);
}

function show(markup,base=world) {
  modalWorld=base;
  if(!modal.open) draftChanged=false;
  modal.innerHTML=markup;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  const input=modal.querySelector('input[type=text],input:not([type]),textarea:not([readonly])');
  if(input && !modal.querySelector('#drop')) input.focus({preventScroll:true});
}
function applyFilters() {
  if(!$('#results')) return;
  for(const el of document.querySelectorAll('.tools input,.tools select')) filters[el.id]=el.value;
  $('#results').innerHTML=results(world,page,filters);
}
function render() {
  document.title=(world? world.name+' · '+pages[page][1]+' · ':'')+'WorldCompiler';
  const focused=document.activeElement;
  const searchPos=focused.id==='search'?focused.selectionStart:null;
  $('#bar').innerHTML=bar(world,page,online);
  $('#main').innerHTML=view(world,page);
  for(const el of document.querySelectorAll('.tools input,.tools select')) el.value=filters[el.id]||'';
  applyFilters();
  if(searchPos!==null && $('#search')) {
    $('#search').focus({preventScroll:true});
    $('#search').setSelectionRange(searchPos,searchPos);
  }
  if(world) lastState=agentInfo(world).state;
  if(modal.open && $('#ai-state')) $('#ai-state').innerHTML=forms.report(world);
}
function navigate(dest='overview',filter={},replace=false) {
  modal.close();
  page=dest;
  filters=filter;
  const path=new URL(location.href);
  if(world) path.searchParams.set('world',world.id);
  else path.searchParams.delete('world');
  path.hash=page==='overview'?'':page;
  if(replace || path.href===location.href) history.replaceState(filter,'',path);
  else history.pushState(filter,'',path);
  displayedUrl=path.href;
  render();
  window.scrollTo(0,0);
}
function openWorld(data,initialPage,replace=false) {
  if(historyPending) return modal.close();
  world=data;
  if(data) localStorage.setItem('wc-world',data.id);
  online=true;
  navigate(initialPage,replace?history.state||{}:{},replace);
}
async function start() {
  try {
    const {worlds,unreadable}=await api(endpoint);
    const wanted=new URL(location.href).searchParams.get('world');
    const id=wanted||localStorage.getItem('wc-world');
    const match=worlds.find(w=>w.id===id);
    const pick=match||worlds[0];
    const dest=location.hash.slice(1);
    if(wanted && !match) {
      openWorld(null,undefined,true);
      show(forms.switcher(null,worlds,unreadable));
      toast('此项目不存在或无法读取，请选择其他世界。',true);
      return;
    }
    openWorld(pick?await api(url(pick.id)):null,Object.hasOwn(pages,dest)?dest:'overview',true);
    if(unreadable.length) toast('部分项目无法读取，请检查本地数据目录。',true);
  } catch(e) {
    $('#main').innerHTML=`<div class="empty">${esc(e.message)}${button('retry','重新连接','history')}</div>`;
  }
}

// A changing manifest revision refreshes the page without resetting an open form.
async function poll() {
  if(polling||busy||document.hidden) return;
  polling=true;
  const current=world;
  try {
    if(!current) return;
    const next=await api(worldPath()+'?since='+current.revision);
    if(current!==world||busy) return;
    const changed=!next.unchanged && next.revision!==current.revision;
    const needsRefresh=!online||changed||lastState!==agentInfo(current).state;
    online=true;
    if(changed) world=next;
    if(needsRefresh) render();
  } catch {
    if(current!==world) return;
    online=false;
    $('#bar').innerHTML=bar(world,page,false);
  } finally {polling=false;}
}
setInterval(()=>{
  if(world && lastState!==agentInfo(world).state) render();
  poll();
},2500);
document.addEventListener('visibilitychange',poll);

function find(key,id,base=world) {
  const item=base[key].find(row=>row.id===id);
  if(!item) throw new Error('未找到该记录，请刷新重试。');
  return item;
}
// Compare only the edited record. Activity in another part of this world can
// advance the revision while the owner is typing a long summary.
function editTarget(w,data) {
  switch (data.action) {
    case 'analyze': return w.sources.find(s=>s.id===data.source_id)?.summary;
    case 'review': return w.claims.find(c=>c.id===data.claim_id)?.status;
    case 'coverage': return w.coverage[data.family];
    case 'task_status': return w.tasks.find(t=>t.id===data.task_id);
    case 'rename': return [w.name,w.description];
    case 'cover': return [w.cover||'auto',w.cover_version];
  }
}
async function mutate(data,message,image) {
  const path=worldPath();
  const write=body=>image?api(path+'/cover?expected_revision='+body.expected_revision,image):api(path,body);
  if(data.expected_revision!==undefined) {
    try {
      world=await write(data);
    } catch(e) {
      if(e.status!==409) throw e;
      const latest=await api(path);
      const value=JSON.stringify(editTarget(latest,data));
      world=latest;
      render();
      if(value!==JSON.stringify(editTarget(modalWorld,data))) {
        const warning=document.createElement('div');
        warning.className='callout';
        warning.innerHTML=`<strong>此记录已更改，请先核对最新内容</strong><p class="detail">${esc(value)}</p>`;
        $('#error').before(warning);
        modalWorld=latest;
        throw new Error('已保留草稿。请核对并合并改动，再次保存将更新这条记录。');
      }
      world=await write({...data,expected_revision:latest.revision});
    }
  } else {
    world=await write(data);
  }
  modal.close();
  online=true;
  render();
  toast(message);
}

async function act(action,id) {
  const summary=modal.querySelector('textarea[name="summary"]');
  if(modal.open && summary && summary.value!==summary.defaultValue && action!=='close') {
    throw new Error('分析记录有未保存的内容，请先保存分析再打开证据。');
  }
  switch(action) {
    case 'retry': return start();
    case 'close': return modal.close();
    case 'page': return id==='disputes'?navigate('claims',{status:'disputed'}):navigate(id);
    case 'requests': return navigate('tasks',{kind:'request',status:'open'});
    case 'cover': return show(forms.coverForm(world));
    case 'family': return navigate('sources',{family:id});
    case 'new': return show(forms.worldForm());
    case 'edit': return show(forms.worldForm(world));
    case 'help': return show(forms.help());
    case 'ai': return show(forms.aiForm(world));
    case 'copy': {
      const prompt=$('#prompt');
      prompt.select();
      try {await navigator.clipboard.writeText(prompt.value);}
      catch {if(!document.execCommand('copy')) return toast('请按 Ctrl+C 复制已选文字。',true);}
      return toast('已复制接手指令');
    }
    case 'switch': {
      const data=await api(endpoint);
      return show(forms.switcher(world,data.worlds,data.unreadable));
    }
    case 'open': return openWorld(await api(url(id)));
    case 'sample': return openWorld(await api(endpoint,{sample:true}));
    case 'add':
    case 'supply': {
      // Keep the request as it was shown, even if polling has refreshed the page.
      const base=modal.open?modalWorld:world;
      sourceDrafts.clear();
      return show(forms.addForm(id?find('tasks',id,base):null),base);
    }
    case 'kind': {
      const form=modal.querySelector('form');
      const task=form.dataset.id;
      if(form.elements.kind.value===id) return;
      sourceDrafts.set(form.elements.kind.value,form);
      const saved=sourceDrafts.get(id);
      if(saved) {
        form.replaceWith(saved);
        modal.scrollTop=0;
      } else {
        show(forms.addForm(task?find('tasks',task,modalWorld):null,id),modalWorld);
      }
      return;
    }
    case 'source': return show(forms.sourceForm(world,find('sources',id)));
    case 'claim': return show(forms.claimForm(world,find('claims',id)));
    case 'new-claim': return show(forms.claimForm(world,null,id));
    case 'coverage': return show(forms.coverageForm(world,id));
    case 'task': return show(forms.taskForm(world,find('tasks',id)));
    case 'new-task': return show(forms.taskForm(world));
    case 'defer':
    case 'decline':
      return mutate({action:'task_status',task_id:id,status:action==='defer'?'deferred':'unavailable',expected_revision:modalWorld.revision},
        '已记录回应，请求已从总览收起');
  }
}

async function saveSource(form,data,task) {
  const reply=task?{task_id:task.id,expected_task_status:task.status}:{};
  if(data.kind!=='file') {
    return mutate({action:'source',...data,title:forms.sourceTitle(data),...reply},
      task?'补充资料已收到，任务转为进行中':'资料已保存 · 待分析');
  }
  const {file,family,edition}=data;
  if(!file.size||file.size>64*1024*1024) throw new Error('请选择非空且不超过 64 MiB 的文件。');
  const params=new URLSearchParams({name:file.name,family,edition,...reply});
  form.querySelector('[type=submit]').textContent='正在上传并校验…';
  world=await api(worldPath()+'/files?'+params,file);
  modal.close();
  online=true;
  render();
  toast(world._duplicate?'文件已存在，已沿用原资料':file.name+' 已接收 · 已记录文件指纹 · 待分析');
}

async function submit(form) {
  const {form:action,id}=form.dataset;
  if(!action) return;
  const data=Object.fromEntries(new FormData(form));
  if(action==='create') {
    openWorld(await api(endpoint,data));
    return toast('已创建本地世界');
  }
  if(action==='cover') {
    const image=data.cover==='custom'&&data.image.name?data.image:null;
    if(!image && data.cover===(modalWorld.cover||'auto')) return modal.close();
    if(data.cover==='custom'&&!image) throw new Error('请先选择一张图片。');
    if(image) await previewImage(image);
    return mutate({action,cover:data.cover,expected_revision:modalWorld.revision},'已更新世界封面',image);
  }
  if(action==='source') {
    try {
      return await saveSource(form,data,id?find('tasks',id,modalWorld):null);
    } catch(e) {
      if(e.status!==409||!id) throw e;
      world=await api(worldPath());
      render();
      const latest=find('tasks',id);
      const done=latest.status==='done';
      const message=done?'请求已完成。是否仅保存到资料库，保持请求已完成？':
        `请求状态已更新为「${taskStates[latest.status]}」。是否继续补充资料并将请求设为进行中？`;
      if(!window.confirm(message)) throw new Error('未提交，已保留草稿。');
      return saveSource(form,data,done?null:latest);
    }
  }
  const key={analyze:'source_id',task_status:'task_id',review:'claim_id',coverage:'family'}[action];
  if(key) data[key]=id;
  if(key||action==='rename') data.expected_revision=modalWorld.revision;
  return mutate({action,...data},'已保存到本机');
}

async function run(fn) {
  if(busy) return;
  busy=true;
  // Keep file selection fixed during decoding and upload. Inert controls
  // remain in FormData, unlike disabled controls.
  const form=modal.querySelector('form[data-form="cover"],form[data-form="source"]');
  if(form) form.inert=true;
  const send=modal.querySelector('button[type=submit]');
  const label=send?.textContent;
  if(send) send.disabled=true;
  if($('#error')) $('#error').textContent='';
  try {await fn();}
  catch(e) {
    if(modal.open&&$('#error')) $('#error').textContent=e.message;
    else toast(e.message,true);
  } finally {
    busy=false;
    if(form) form.inert=false;
    if(send) {send.disabled=false;send.textContent=label;}
    if(historyPending) restoreHistory();
  }
}
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-action]');
  if(!target) return;
  run(()=>act(target.dataset.action,target.dataset.id));
});
function restoreHistory() {
  if(busy) {historyPending=true;return;}
  historyPending=false;
  if(modal.open && draftChanged && !window.confirm('离开此页会丢失未保存的内容。确定离开？')) {
    history.pushState(filters,'',displayedUrl);
    return;
  }
  const path=new URL(location.href);
  if(path.searchParams.get('world')!==world?.id) {
    // Let a fresh document own the other project, including its polling loop.
    busy=true;
    return location.reload();
  }
  const dest=path.hash.slice(1);
  navigate(Object.hasOwn(pages,dest)?dest:'overview',history.state||{},true);
}
window.addEventListener('popstate',restoreHistory);
document.addEventListener('submit',e=>{e.preventDefault();run(()=>submit(e.target));});
document.addEventListener('input',e=>{
  if(modal.contains(e.target)) draftChanged=true;
  if(e.target.closest('.tools')) applyFilters();
});
async function previewImage(file) {
  const preview=modal.querySelector('canvas');
  preview.hidden=true;
  if(!file.size||file.size>10*1024*1024) throw new Error('请选择非空且不超过 10 MiB 的图片。');
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('请选择 JPG、PNG 或 WebP 图片。');
  let image;
  try {image=await createImageBitmap(file);}
  catch {throw new Error('无法读取图片，请换一张重试。');}
  try {
    if(image.width>16384||image.height>16384||image.width*image.height>64000000)
      throw new Error('图片尺寸过大，请换一张较小的图片。');
    preview.width=Math.min(image.width,960);
    preview.height=Math.min(image.height,480,Math.round(preview.width*image.height/image.width))||1;
    const scale=Math.min(preview.width/image.width,preview.height/image.height);
    const width=image.width*scale;
    const height=image.height*scale;
    preview.getContext('2d').drawImage(image,(preview.width-width)/2,0,width,height);
    preview.hidden=false;
  } finally {image.close();}
}

modal.addEventListener('close',()=>sourceDrafts.clear());
modal.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
modal.addEventListener('change',e=>{
  draftChanged=true;
  if(e.target.name==='image'||e.target.name==='cover') {
    const {cover,image}=e.target.form.elements;
    const file=image.files[0];
    if(e.target===image&&file) cover.value='custom';
    const custom=cover.value==='custom';
    const current=modal.querySelector('img.preview');
    if(current) current.hidden=!custom||!!file;
    modal.querySelector('canvas').hidden=true;
    $('#error').textContent='';
    if(custom&&file) run(()=>previewImage(file));
  }
  if(e.target.name==='file') $('#filename').textContent=e.target.files[0]?.name||'选择文件或拖到这里';
});
for(const name of ['dragover','dragleave','drop']) {
  modal.addEventListener(name,e=>{
    if(!$('#drop')) return;
    e.preventDefault();
    if(busy) return;
    $('#drop').classList.toggle('drag',name==='dragover');
    if(name==='drop'&&e.dataTransfer.files.length) {
      if(e.dataTransfer.files.length!==1) {$('#error').textContent='请每次选择一份文件。';return;}
      const input=$('#drop input');
      input.files=e.dataTransfer.files;
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }
  });
}
run(start);
