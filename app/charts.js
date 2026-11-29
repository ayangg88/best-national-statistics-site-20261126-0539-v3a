// Hand-rolled SVG charts for STATINDO — no libraries, no network.
// All charts are pure functions of data: same input, same SVG output.

const NAVY = '#123a5c';
const RED = '#c8102e';
const GRID = '#d9e2ea';
const MUTED = '#5a6b7a';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const lo = Math.floor(min / s) * s;
  const out = [];
  for (let v = lo; v <= max + s * 0.01; v += s) out.push(Math.round(v * 100) / 100);
  return out;
}

// Small sparkline for a KPI card. values: number[], labels: year strings.
export function sparkline(values, labels, color = NAVY) {
  const w = 150, h = 34, pad = 3;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => pad + (i * (w - pad * 2)) / (values.length - 1);
  const y = (v) => h - pad - ((v - min) / span) * (h - pad * 2);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${pad},${h - pad} ${pts} ${x(values.length - 1).toFixed(1)},${h - pad}`;
  const last = values[values.length - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Tren ${labels[0]}–${labels[labels.length - 1]}: ${values.map((v) => v).join(', ')}">
  <polygon points="${area}" fill="${color}" fill-opacity="0.08"/>
  <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${x(values.length - 1).toFixed(1)}" cy="${y(last).toFixed(1)}" r="3.2" fill="${RED}"/>
</svg>`;
}

// Full line chart with axes, gridlines and value labels.
export function lineChart({ title, values, labels, unit = '', color = NAVY, highlight = null, refLine = null, refLabel = '' }) {
  const w = 1040, h = 300, ml = 56, mr = 16, mt = 14, mb = 34;
  const min = Math.min(...values, refLine ?? Infinity);
  const max = Math.max(...values, refLine ?? -Infinity);
  const lo = Math.floor(min - (max - min) * 0.12);
  const hi = Math.ceil(max + (max - min) * 0.12);
  const ticks = niceTicks(lo, hi, 4);
  const x = (i) => ml + (i * (w - ml - mr)) / (values.length - 1);
  const y = (v) => mt + (1 - (v - lo) / (hi - lo)) * (h - mt - mb);
  // Tick labels too close to the x-axis labels are skipped (they would collide).
  const grid = ticks.map((t) => `<line x1="${ml}" y1="${y(t)}" x2="${w - mr}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>
    ${y(t) < h - mb - 10 ? `<text x="${ml - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${t}${unit}</text>` : ''}`).join('\n');
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${x(0).toFixed(1)},${y(lo)} ${pts} ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  const dots = values.map((v, i) => {
    const hot = highlight !== null && i === highlight;
    return `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${hot ? 5 : 3.5}" fill="${hot ? RED : '#fff'}" stroke="${hot ? RED : color}" stroke-width="2"/>
    <text x="${x(i).toFixed(1)}" y="${y(v) - 10}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${hot ? RED : NAVY}">${values[i]}</text>`;
  }).join('\n');
  const ref = refLine === null ? '' : `<line x1="${ml}" y1="${y(refLine)}" x2="${w - mr}" y2="${y(refLine)}" stroke="${RED}" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="${w - mr}" y="${y(refLine) - 6}" text-anchor="end" font-size="12" font-weight="700" fill="${RED}">${esc(refLabel)}</text>`;
  const xlabels = labels.map((l, i) => `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12.5" fill="${MUTED}">${l}</text>`).join('\n');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}: ${values.join(', ')}">
  ${grid}
  <polygon points="${area}" fill="${color}" fill-opacity="0.07"/>
  <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${ref}
  ${dots}
  ${xlabels}
</svg>`;
}

// Horizontal bar chart for ranking lists (top N). items: [{label, value, suffix}]
export function barChart({ items, max, unit = '', color = NAVY, topColor = RED }) {
  const rowH = 34, labelW = 190, valW = 74, w = 1040, h = items.length * rowH + 8;
  const rows = items.map((it, i) => {
    const bw = Math.max(4, ((it.value / max) * (w - labelW - valW - 16)));
    const c = i === 0 ? topColor : color;
    const y = 8 + i * rowH;
    return `<text x="${labelW - 10}" y="${y + 19}" text-anchor="end" font-size="13.5" fill="#16222e">${esc(it.label)}</text>
    <rect x="${labelW}" y="${y + 7}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${c}"/>
    <text x="${labelW + bw + 8}" y="${y + 19}" font-size="13.5" font-weight="700" fill="${NAVY}">${it.value}${unit}</text>`;
  }).join('\n');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Perbandingan: ${items.map((i) => i.label + ' ' + i.value).join(', ')}">
  ${rows}
</svg>`;
}

// Small comparison bars: province value vs national benchmark, 0–100 scale.
export function compareBars(rows) {
  // rows: [{label, value, max, display, good}]
  return rows.map((r) => {
    const pct = Math.max(2, Math.min(100, (r.value / r.max) * 100));
    const cls = r.good === false ? 'red' : '';
    return `<div style="margin:10px 0">
      <div style="display:flex;justify-content:space-between;font-size:13.5px"><span>${esc(r.label)}</span><strong class="num">${esc(r.display)}</strong></div>
      <div class="bar-track" style="width:100%;height:10px;margin-top:4px"><div class="bar-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>
    </div>`;
  }).join('');
}
