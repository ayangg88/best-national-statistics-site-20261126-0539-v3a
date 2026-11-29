// STATINDO router + controls. Hash routes, no network, no framework.
//   #/                 dashboard (year selector updates the KPI strip)
//   #/provinsi         sortable + searchable table, CSV export
//   #/tren             indicator switcher swaps the featured chart
//   #/provinsi/<slug>  province detail
//   #/tentang          methodology & sources
// window.__shotReady flips true once a page is fully rendered, so a
// screenshot script knows when to capture.

import { YEARS, NATIONAL, PROVINCES } from './data.js';
import { dashboard, provinceTable, trendsView, provinceDetail, aboutView, missingView } from './views.js';

const app = document.getElementById('app');
const ticker = document.getElementById('ticker');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const tableState = { sortKey: 'pop', sortDir: -1, query: '' };
let currentYear = 2024;
let currentMetric = 'gdp';

function setTicker() {
  const y = NATIONAL[2024];
  ticker.innerHTML = `INDONESIA 2024 <span class="dot">●</span> Penduduk <b>${y.pop.toFixed(1)} juta</b> <span class="dot">●</span> PDB <b>$${y.gdp.toFixed(2)} triliun</b> <span class="dot">●</span> PDB/kapita <b>$${y.gdpPc.toLocaleString('en-US')}</b> <span class="dot">●</span> Pengangguran <b>${y.unemp.toFixed(1)}%</b> <span class="dot">●</span> Inflasi <b>${y.infl.toFixed(1)}%</b> <span class="dot">●</span> Kemiskinan <b>${y.poverty.toFixed(1)}%</b> <span class="dot">●</span> IPM <b>${y.hdi.toFixed(1)}</b> &nbsp;·&nbsp; Sumber: BPS &amp; Bank Dunia`;
}

function setNav(section) {
  for (const a of navLinks) a.classList.toggle('active', a.dataset.nav === section);
}

function toCSV(rows) {
  const head = 'Provinsi,Penduduk (juta),PDRB per kapita (juta Rp),Kemiskinan (%),Pengangguran (%),IPM';
  const lines = rows.map((p) => [p.name, p.pop.toFixed(1), p.grdpPc, p.poverty.toFixed(1), p.unemp.toFixed(1), p.hdi.toFixed(1)].join(','));
  return [head, ...lines, '', 'Sumber: BPS 2024 (penduduk pembulatan 0,1 juta; indikator lain ilustrasi pembulatan)'].join('\n');
}

function bindTable() {
  const q = document.getElementById('q');
  const csvBtn = document.getElementById('csvBtn');
  const resetBtn = document.getElementById('resetBtn');
  if (q) {
    q.addEventListener('input', () => {
      tableState.query = q.value;
      render(false);
      const next = document.getElementById('q');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    });
  }
  for (const b of document.querySelectorAll('[data-sort]')) {
    b.addEventListener('click', () => {
      const key = b.dataset.sort;
      if (tableState.sortKey === key) {
        tableState.sortDir *= -1;
      } else {
        tableState.sortKey = key;
        tableState.sortDir = key === 'name' ? 1 : -1;
      }
      render(false);
    });
  }
  if (csvBtn) {
    csvBtn.addEventListener('click', () => {
      const query = tableState.query.trim().toLowerCase();
      let rows = PROVINCES.filter((p) => !query || p.name.toLowerCase().includes(query));
      rows = [...rows].sort((a, b) => {
        if (tableState.sortKey === 'name') return tableState.sortDir * a.name.localeCompare(b.name, 'id');
        return (a[tableState.sortKey] - b[tableState.sortKey]) * tableState.sortDir;
      });
      const blob = new Blob([toCSV(rows)], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'statindo-provinsi-2024.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      tableState.sortKey = 'pop';
      tableState.sortDir = -1;
      tableState.query = '';
      render(false);
    });
  }
  const clearQ = document.getElementById('clearQ');
  if (clearQ) clearQ.addEventListener('click', () => { tableState.query = ''; render(false); });
}

function bindDashboard() {
  const sel = document.getElementById('yearSel');
  if (sel) {
    sel.addEventListener('change', () => {
      const y = Number(sel.value);
      if (YEARS.includes(y)) { currentYear = y; render(false); }
    });
  }
}

function bindTrends() {
  for (const b of document.querySelectorAll('[data-metric]')) {
    b.addEventListener('click', () => {
      currentMetric = b.dataset.metric;
      render(false);
    });
  }
}

function render(scrollTop = true) {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const detail = hash.match(/^#\/provinsi\/([^/?]+)/);
  if (hash === '#/' || hash === '') {
    document.title = 'STATINDO — Portal Data Nasional Indonesia';
    app.innerHTML = dashboard(currentYear);
    setNav('home');
    bindDashboard();
  } else if (hash === '#/provinsi') {
    document.title = 'Tabel 38 Provinsi | STATINDO';
    app.innerHTML = provinceTable(tableState);
    setNav('provinsi');
    bindTable();
  } else if (hash === '#/tren') {
    document.title = 'Tren 2019–2024 | STATINDO';
    app.innerHTML = trendsView(currentMetric);
    setNav('tren');
    bindTrends();
  } else if (detail) {
    const p = PROVINCES.find((x) => x.slug === decodeURIComponent(detail[1]));
    document.title = `${p ? p.name : 'Provinsi'} 2024 | STATINDO`;
    app.innerHTML = provinceDetail(p);
    setNav('provinsi');
  } else if (hash === '#/tentang') {
    document.title = 'Metodologi & Sumber | STATINDO';
    app.innerHTML = aboutView();
    setNav('tentang');
  } else {
    document.title = 'Tidak ditemukan | STATINDO';
    app.innerHTML = missingView();
    setNav('');
  }
  if (scrollTop) window.scrollTo(0, 0);
  window.__shotReady = true;
}

setTicker();
window.addEventListener('hashchange', () => render(true));
render(true);
