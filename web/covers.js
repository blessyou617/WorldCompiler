// Offline fallbacks only. Each project's own artwork stays with that project.
export const covers = {
  mist: {label: '海岸群岛', url: '/mist.png'},
  highlands: {label: '远山城堡', url: '/highlands.png'},
};

function landscape(value) {
  const text = (value ?? '').normalize('NFKC');
  const sea = /[群列海離离][岛島]|海[湾灣洋岸峡峽港辺]|港口|港町|[灯燈]塔|沿海|海上|島々|\b(?:islands?|isles?|archipelago|coasts?|coastal|ocean|sea|harbou?r)\b/iu.test(text);
  const hills = /[群高雪]山|山[地脉脈谷峰城岳岭嶺顶頂]|高原|[峡峽渓溪]谷|山々|城堡|[浮天]空[之の]?城|浮[遊游]城|\b(?:mountains?|highlands?|valleys?|plateau|summit|peaks?|canyon|castles?|floating cit(?:y|ies))\b/iu.test(text);
  if (sea !== hills) return sea ? 'mist' : 'highlands';
}

export function autoCover(w) {
  const version = w.cover_suggestion?.version;
  if (typeof version === 'string' && version.trim()) return 'suggestion';
  if (w.sample) return 'mist';
  const theme = landscape(w.name) || landscape(w.description);
  if (theme) return theme;

  // An unrecognized project keeps its landscape through edits and list reordering.
  let hash = 0;
  for (const char of w.id || w.name || '') hash = (hash * 31 + char.codePointAt(0)) >>> 0;
  return hash % 2 ? 'highlands' : 'mist';
}

export function coverKey(w) {
  if (w.cover === 'custom' || (typeof w.cover === 'string' && Object.hasOwn(covers, w.cover))) return w.cover;
  return autoCover(w);
}

export function coverUrl(w) {
  const key = coverKey(w);
  if (Object.hasOwn(covers, key)) return covers[key].url;
  const endpoint = '/api/worlds/' + encodeURIComponent(w.id) + '/cover?';
  if (key === 'suggestion') return endpoint + 'suggestion=1&v=' + encodeURIComponent(w.cover_suggestion.version);
  return endpoint + 'v=' + encodeURIComponent(w.cover_version ?? '');
}

export function displayTitle(w) {
  return (w.name ?? '').trim();
}
