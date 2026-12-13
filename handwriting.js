const NAME_WRAP_LIMIT = 20;

function splitDisplayName(name){
  const clean = String(name || '').trim().replace(/\s+/g, ' ');
  if(clean.length <= NAME_WRAP_LIMIT) return clean;
  const target = NAME_WRAP_LIMIT;
  const left = clean.lastIndexOf(' ', target);
  const right = clean.indexOf(' ', target);
  let breakAt = -1;
  if(left === -1 && right === -1) breakAt = target;
  else if(left === -1) breakAt = right;
  else if(right === -1) breakAt = left;
  else breakAt = (target - left) <= (right - target) ? left : right;
  const line1 = clean.slice(0, breakAt).trim();
  const line2 = clean.slice(breakAt).trim();
  return `${line1}\n${line2}`;
}

function measureNameStyle(displayText){
  const lines = displayText.split('\n');
  const wrap = document.getElementById('name-wrap');
  const stage = document.getElementById('stage');
  const width = wrap ? wrap.clientWidth * 0.90 : 240;
  const ctx = document.createElement('canvas').getContext('2d');
  const max = stage ? stage.clientWidth * (lines.length > 1 ? 0.072 : 0.078) : 36;
  const min = stage ? stage.clientWidth * (lines.length > 1 ? 0.042 : 0.05) : 22;
  let size = max;
  if(ctx){
    ctx.font = `italic 600 ${max}px "Cormorant Garamond"`;
    const measured = Math.max(...lines.map(v => ctx.measureText(v).width), 1);
    size = Math.min(max, max * width / measured);
  }
  size = Math.max(min, size);
  return { size, lines: lines.length };
}

function plainName(name){
  const svg = document.getElementById('guest-ink');
  const fallback = document.getElementById('name-fallback');
  const displayText = splitDisplayName(name);
  const metrics = measureNameStyle(displayText);
  svg.hidden = true;
  svg.setAttribute('hidden','');
  fallback.hidden = false;
  fallback.textContent = displayText;
  fallback.style.fontSize = `${metrics.size}px`;
  fallback.style.setProperty('--name-length', String(String(name).length));
  fallback.style.setProperty('--name-lines', String(metrics.lines));
  return { fallback, segments: [], length: 0, displayText };
}

function makeHandwriting(name){
  return plainName(name);
}

function prepareName(){
  try { return makeHandwriting(guest); }
  catch { return plainName(guest); }
}
