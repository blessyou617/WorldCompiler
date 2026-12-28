const paths = {
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.25c-1 .75-2 1-2 2.75m0 3v.2',
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  library: 'M3 4v16M7 4v16M11 6v14M15 4l5 16M4 17h3',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.8 7.2l-3 6.6-6.6 3 3-6.6z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2Q4 12 12 22Q20 12 12 2',
  book: 'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
  task: 'M9 3h6v4H9zM7 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2M8 14l3 3 5-6',
  check: 'M5 12l4 4L19 6',
  verified: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM8 12l3 3 5-6',
  evidence: 'M9 4h-4Q3 4 3 6v13q0 2 2 2h13q2 0 2-2v-4M15 2l1.8 5.2L22 9l-5.2 1.8L15 16l-1.8-5.2L8 9l5.2-1.8Z',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  map: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',
  history: 'M3 12a9 9 0 1 0 2-6L3 9m0-6v6h6m3-2v5l3 2',
  chart: 'M3 3v18h18M7 16V9m5 7V4m5 12v-5',
  spark: 'M10 3l2.2 6.8L19 12l-6.8 2.2L10 21l-2.2-6.8L1 12l6.8-2.2ZM19 2v6m-3-3h6',
  plus: 'M5 12h14M12 5v14',
  add: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12h10M12 7v10',
  upload: 'M12 16V3M6 9l6-6 6 6M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  inbox: 'M3 13l3-9h12l3 9v6q0 1-1 1H4q-1 0-1-1zM3 13h5q1 4 4 4t4-4h5',
  download: 'M12 3v13m-6-6 6 6 6-6M3 16v4h18v-4',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
  file: 'M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6M9 16h5',
  note: 'M5 3h14q2 0 2 2v10l-6 6H5q-2 0-2-2V5q0-2 2-2ZM14 21v-5q0-2 2-2h5M7 8h9M7 12h4',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  photo: 'M3 3h18v18H3zM3 17l5-5 4 4 3-4 6 6M16 8a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.3',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  right: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  switch: 'M7 9l5-5 5 5M7 15l5 5 5-5',
  close: 'M6 6l12 12m0-12L6 18',
  copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
  edit: 'M4 16L17 3l4 4L8 20l-5 1ZM14 6l4 4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  panel: 'M3 4h18v16H3ZM9 4v16',
  terminal: 'M4 5h16q1 0 1 1v12q0 1-1 1H4q-1 0-1-1V6q0-1 1-1ZM7 9l3 3-3 3m6 0h4',
  folder: 'M3 5h6l3 3h9v12H3zM3 11h18',
  alert: 'M12 3 1 21h22ZM12 9v5m0 3v.3',
};
export function icon(name, size=18) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
export const esc = value => String(value ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export const families = {primary:'一手材料',community:'社区考据',visual:'图像与影像',analog:'现实原型'};
export const bases = {statement:'直接记载',observation:'观测',inference:'推断',simulation:'模拟',design:'原创设计'};
export const taskStates = {open:'待处理',doing:'进行中',done:'已完成',deferred:'稍后处理',unavailable:'暂无法提供'};
export const claimStates = {pending:'待核实',verified:'已核实',disputed:'有争议'};
export const coverageStates = {unchecked:'未调查',partial:'部分覆盖',covered:'已覆盖',unavailable:'无法取得'};
export const kinds = {file:'文件',link:'链接',note:'笔记'};
export const options = (dict, current) => Object.entries(dict).map(([k,v]) => `<option value="${esc(k)}" ${k===current?'selected':''}>${esc(v)}</option>`).join('');
export const tag = (text, tone='') => `<span class="tag ${tone}">${esc(text)}</span>`;
export const shortDate = t => new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
export const button = (action, label, symbol='', style='btn', id='') =>
  `<button type="button" class="${style}" data-action="${action}" data-id="${esc(id)}">${symbol?icon(symbol,17):''}${esc(label)}</button>`;
export const empty = (title,desc='') => `<div class="empty">${icon('inbox',28)}<strong>${esc(title)}</strong><span>${esc(desc)}</span></div>`;
export const $ = selector => document.querySelector(selector);
// Only suggest a starting mode. All requests can take a file, a link or a reply.
export const isQuestion = t => t?.kind==='request' && (!!t.options?.length || /[?？]|是否|哪|何时|多少|怎么|如何|什么|吗$/.test(t.title));
