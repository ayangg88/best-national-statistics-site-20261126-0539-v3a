// STATINDO views — every page is built from data.js + charts.js.
// Routes: #/ (dashboard), #/provinsi (table), #/tren (trends),
// #/provinsi/<slug> (detail), #/tentang (methodology & sources).

import { YEARS, NATIONAL, KPI_DEFS, PROVINCES, SOURCES } from './data.js';
import { sparkline, lineChart, barChart, compareBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (p) => `#/provinsi/${encodeURIComponent(p.slug)}`;
const fmtNum = (v, d = 1) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpiCards(year) {
  const cur = NATIONAL[year];
  const prev = NATIONAL[year - 1] || cur;
  return KPI_DEFS.map((def, i) => {
    const series = YEARS.map((y) => NATIONAL[y][def.key]);
    const v = cur[def.key];
    const p = prev[def.key];
    const diff = v - p;
    const better = def.good === 'up' ? diff > 0.005 : diff < -0.005;
    const worse = def.good === 'up' ? diff < -0.005 : diff > 0.005;
    const cls = better ? 'up' : worse ? 'down' : 'flat';
    // Arrow shows the DIRECTION of change; colour shows whether it is good.
    const arrow = diff > 0.005 ? '▲' : diff < -0.005 ? '▼' : '—';
    const dec = def.key === 'gdp' ? 2 : def.key === 'gdpPc' ? 0 : 1;
    const delta = year === 2019 ? 'tahun awal seri' : `${diff > 0 ? '+' : ''}${fmtNum(diff, dec)} vs ${year - 1}`;
    return `<article class="kpi${i === 5 ? ' hot' : ''}">
      <div class="kpi-label">${def.label}</div>
      <div class="kpi-value num">${def.fmt(v)} <span class="kpi-unit">${def.unit}</span></div>
      <div class="kpi-delta ${cls}">${arrow} ${delta}</div>
      ${sparkline(series, YEARS.map(String), i === 5 ? '#c8102e' : '#123a5c')}
      <div class="kpi-read">${def.read(year)}</div>
      <div class="kpi-src">Sumber: ${def.src}</div>
    </article>`;
  }).join('');
}

function topRows(key, n, suffix, desc = true) {
  const sorted = [...PROVINCES].sort((a, b) => desc ? b[key] - a[key] : a[key] - b[key]).slice(0, n);
  return sorted.map((p, i) => `<li><span><span class="rank-badge${i < 3 ? ' top3' : ''}">${i + 1}</span> <a href="${link(p)}">${esc(p.name)}</a></span><strong class="num">${fmtNum(p[key])}${suffix}</strong></li>`).join('');
}

export function dashboard(year) {
  const y = NATIONAL[year];
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const topPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const topHdi = [...PROVINCES].sort((a, b) => b.hdi - a.hdi).slice(0, 5);
  const gdpSeries = YEARS.map((t) => ({ 2019: 5.0, 2020: -2.1, 2021: 3.7, 2022: 5.3, 2023: 5.1, 2024: 5.0 }[t]));
  return `
  <span class="eyebrow">Indonesia · Data 2019–2024</span>
  <h1>Indonesia dalam angka, <span style="color:var(--red)">2024</span></h1>
  <p class="lede">Enam indikator utama negara — penduduk, ekonomi, pekerjaan, harga, kemiskinan, dan kualitas hidup — plus perbandingan 38 provinsi. Semua angka berlabel sumber dan tahun.</p>

  <div class="controls" role="group" aria-label="Pilih tahun">
    <label for="yearSel">Tahun data:</label>
    <select id="yearSel">${YEARS.map((t) => `<option value="${t}"${t === year ? ' selected' : ''}>${t}</option>`).join('')}</select>
    <span class="src">Menampilkan angka tahun ${year} · Penduduk ${fmtNum(y.pop)} juta · IPM ${fmtNum(y.hdi)} · Harapan hidup ${fmtNum(y.life, 0)} tahun · Melek huruf ${fmtNum(y.literacy, 0)}%</span>
    <span class="count-note">Sumber: BPS &amp; Bank Dunia</span>
  </div>

  <section aria-label="Indikator utama"><div class="kpis">${kpiCards(year)}</div></section>
  <p class="src">Garis kecil di tiap kartu adalah tren 2019–2024. Panah menunjukkan arah perubahan terhadap tahun sebelumnya; warna hijau berarti membaik, merah berarti memburuk (untuk pengangguran, inflasi, dan kemiskinan, turun = membaik).</p>

  <div class="section-head"><h2>Pertumbuhan ekonomi pulih dan bertahan</h2><a class="more" href="#/tren">Lihat semua tren →</a></div>
  <div class="chart-box">
    <h3>Pertumbuhan PDB riil, 2019–2024 (% per tahun)</h3>
    <div class="sub">Kontraksi −2,1% pada 2020, lalu kembali ke sekitar 5% pada 2022–2024. Sumber: BPS 2024.</div>
    ${lineChart({ title: 'Pertumbuhan PDB', values: gdpSeries, labels: YEARS.map(String), unit: '%', highlight: 5 })}
  </div>

  <div class="grid2">
    <section class="card">
      <div class="section-head"><h3 style="margin:0">Provinsi terpadat</h3><a class="more" href="#/provinsi">Tabel lengkap →</a></div>
      <ul class="mini-list">${topRows('pop', 5, ' jt')}</ul>
      <p class="src" style="margin-top:10px">Total 38 provinsi: ${fmtNum(totalPop)} juta jiwa (BPS 2024, pembulatan 0,1 jt). Tiga provinsi di Jawa menampung ${fmtNum(129.6)} juta jiwa — 46% penduduk Indonesia.</p>
    </section>
    <section class="card">
      <div class="section-head"><h3 style="margin:0">IPM tertinggi</h3><a class="more" href="#/provinsi">Bandingkan →</a></div>
      <ul class="mini-list">${topRows('hdi', 5, '')}</ul>
      <p class="src" style="margin-top:10px">IPM nasional 2024: ${fmtNum(NATIONAL[2024].hdi)}. Terendah: Papua Pegunungan ${fmtNum(54.5)} — kesenjangan 27,8 poin dari DKI Jakarta.</p>
    </section>
  </div>

  <div class="callout"><p><strong>Yang paling berubah pada 2024:</strong> kemiskinan turun ke <strong>8,6%</strong> — terendah yang pernah dicatat BPS — sementara pengangguran 4,9% dan inflasi 1,6% sama-sama di level terendah enam tahun. <a href="#/tren">Lihat tren lengkap 2019–2024 →</a></p></div>

  <div class="chart-box">
    <h3>Sepuluh provinsi terpadat, 2024 (juta jiwa)</h3>
    <div class="sub">Sumber: BPS 2024. Klik nama provinsi pada tabel untuk melihat detailnya.</div>
    ${barChart({ items: topPop.map((p) => ({ label: p.name, value: p.pop })), max: 49.9, unit: '' })}
  </div>`;
}

export function provinceTable(state) {
  const { sortKey, sortDir, query } = state;
  const q = query.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  rows = [...rows].sort((a, b) => sortKey === 'name'
    ? sortDir * a.name.localeCompare(b.name, 'id')
    : (a[sortKey] - b[sortKey]) * sortDir);
  const cols = [
    { key: 'pop', label: 'Penduduk (jt)' },
    { key: 'grdpPc', label: 'PDRB/kapita (jt Rp)' },
    { key: 'poverty', label: 'Kemiskinan (%)' },
    { key: 'unemp', label: 'Pengangguran (%)' },
    { key: 'hdi', label: 'IPM' },
  ];
  const th = (key, label) => {
    const arrow = sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
    return `<th scope="col"><button type="button" data-sort="${key}">${label}${arrow}</button></th>`;
  };
  const body = rows.map((p, i) => {
    const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.slug === p.slug) + 1;
    return `<tr>
      <td><span class="rank-badge${rank <= 3 ? ' top3' : ''}">${rank}</span></td>
      <td><a href="${link(p)}">${esc(p.name)}</a></td>
      <td class="num">${fmtNum(p.pop)}</td>
      <td><span class="bar-cell"><span class="bar-track"><span class="bar-fill" style="display:block;width:${Math.min(100, (p.grdpPc / 322) * 100).toFixed(1)}%"></span></span><span class="num">Rp ${fmtNum(p.grdpPc, 0)} jt</span></span></td>
      <td><span class="bar-cell"><span class="bar-track"><span class="bar-fill red" style="display:block;width:${Math.min(100, (p.poverty / 33.5) * 100).toFixed(1)}%"></span></span><span class="num">${fmtNum(p.poverty)}%</span></span></td>
      <td class="num">${fmtNum(p.unemp)}%</td>
      <td class="num"><strong>${fmtNum(p.hdi)}</strong></td>
    </tr>`;
  }).join('');
  return `
  <span class="eyebrow">38 Provinsi · 2024</span>
  <h1>Tabel provinsi Indonesia</h1>
  <p class="lede">Bandingkan seluruh 38 provinsi dalam satu tabel. Klik judul kolom untuk mengurutkan, ketik untuk mencari, atau unduh datanya sebagai CSV.</p>
  <div class="controls">
    <label for="q">Cari provinsi:</label>
    <input type="search" id="q" placeholder="mis. Papua, Jawa, Bali…" value="${esc(query)}" autocomplete="off">
    <button type="button" class="btn ghost" id="csvBtn">⬇ Unduh CSV</button>
    <button type="button" class="btn" id="resetBtn">Reset tampilan</button>
    <span class="count-note" id="rowCount">Menampilkan ${rows.length} dari 38 provinsi</span>
  </div>
  <div class="table-scroll"><table class="data">
    <thead><tr><th scope="col">#</th><th scope="col"><button type="button" data-sort="name">Provinsi</button></th>${cols.map((c) => th(c.key, c.label)).join('')}</tr></thead>
    <tbody id="tbody">${body || `<tr><td colspan="7"><div class="empty">Tidak ada provinsi yang cocok dengan “${esc(query)}”. <button type="button" class="btn ghost" id="clearQ">Hapus pencarian</button></div></td></tr>`}</tbody>
  </table></div>
  <p class="table-foot">Penduduk: BPS 2024 (pembulatan 0,1 juta). PDRB per kapita, kemiskinan, pengangguran, IPM: BPS 2024 (ilustrasi pembulatan) — pola antarprovinsi mengikuti pola BPS: DKI Jakarta tertinggi pada PDRB per kapita (Rp 322 jt) dan IPM (82,3); Papua Pegunungan terendah pada IPM (54,5) dan tertinggi pada kemiskinan (33,5%).</p>`;
}

export function trendsView(metric) {
  const defs = {
    gdp: { title: 'Pertumbuhan PDB riil (% per tahun)', values: [5.0, -2.1, 3.7, 5.3, 5.1, 5.0], unit: '%', src: 'BPS 2024', note: 'Kontraksi pandemi 2020, lalu stabil di sekitar 5% — fondasi konsumsi dan investasi domestik.' },
    infl: { title: 'Inflasi (% per tahun)', values: [2.7, 2.0, 1.9, 5.5, 2.6, 1.6], unit: '%', src: 'BPS 2024', note: 'Lonjakan 2022 dipicu penyesuaian harga BBM; 2024 kembali ke 1,6%, dalam sasaran Bank Indonesia 1,5–3,5%.', refLine: 3.5, refLabel: 'Batas atas sasaran BI 3,5%' },
    unemp: { title: 'Tingkat pengangguran terbuka (% angkatan kerja)', values: [5.2, 7.1, 6.5, 5.9, 5.3, 4.9], unit: '%', src: 'BPS 2024', note: 'Puncak 7,1% pada 2020; turun tiap tahun sejak itu hingga 4,9% pada 2024 — terendah enam tahun.' },
    poverty: { title: 'Tingkat kemiskinan (% penduduk)', values: [9.4, 10.2, 10.1, 9.6, 9.4, 8.6], unit: '%', src: 'BPS 2024', note: 'Naik di atas 10% selama pandemi, lalu turun ke 8,6% pada 2024 — level terendah yang pernah dicatat.' },
    hdi: { title: 'Indeks Pembangunan Manusia (IPM)', values: [71.9, 71.9, 72.3, 73.2, 74.4, 75.0], unit: '', src: 'BPS 2024', note: 'Naik 3,1 poin dalam enam tahun; 2024 menembus 75,0 — kategori “tinggi”.' },
    pop: { title: 'Penduduk (juta jiwa)', values: [267.7, 270.2, 272.5, 275.8, 278.7, 281.6], unit: '', src: 'BPS 2024', note: 'Bertambah sekitar 2,8 juta jiwa per tahun; laju tumbuh melambat dari 1,1% ke 1,0%.' },
  };
  const keys = Object.keys(defs);
  const d = defs[metric] || defs.gdp;
  const seg = keys.map((k) => `<button type="button" data-metric="${k}" class="${k === metric ? 'on' : ''}">${defs[k].title.split(' (')[0].split(' —')[0]}</button>`).join('');
  const others = keys.filter((k) => k !== metric).map((k) => {
    const o = defs[k];
    const last = o.values[o.values.length - 1];
    const first = o.values[0];
    return `<div class="chart-box" style="margin:0"><h3>${o.title}</h3><div class="sub">${last}${o.unit} pada 2024 (2019: ${first}${o.unit}) · ${o.src}</div>${lineChart({ title: o.title, values: o.values, labels: YEARS.map(String), unit: o.unit, highlight: 5 })}</div>`;
  }).join('');
  return `
  <span class="eyebrow">Tren Nasional · 2019–2024</span>
  <h1>Enam tahun dalam enam grafik</h1>
  <p class="lede">Pilih indikator untuk melihat grafik besarnya; empat grafik lainnya tetap tampil di bawah. Semua seri memakai tahun kalender yang sama sehingga mudah dibandingkan.</p>
  <div class="controls"><label>Pilih indikator:</label><div class="seg" role="group" aria-label="Pilih indikator">${seg}</div></div>
  <div class="chart-box">
    <h3>${d.title}</h3>
    <div class="sub">${d.note} Sumber: ${d.src}.</div>
    ${lineChart({ title: d.title, values: d.values, labels: YEARS.map(String), unit: d.unit, highlight: 5, refLine: d.refLine ?? null, refLabel: d.refLabel ?? '' })}
    <div class="legend"><span><i style="background:#123a5c"></i>Nilai tahunan</span><span><i style="background:#c8102e"></i>2024 (tahun terakhir)</span>${d.refLine ? '<span><i style="background:#c8102e"></i>Garis acuan sasaran BI</span>' : ''}</div>
  </div>
  <h2>Grafik lainnya</h2>
  <div class="grid2">${others}</div>
  <div class="note"><strong>Cara membaca:</strong> titik merah menandai 2024. Pada grafik inflasi, garis merah putus-putus adalah batas atas sasaran Bank Indonesia (3,5%); inflasi 2024 sebesar 1,6% berada di dalam rentang sasaran 1,5–3,5%.</div>`;
}

export function provinceDetail(p) {
  if (!p) return `<span class="eyebrow">Provinsi tidak ditemukan</span><h1>Provinsi tidak ditemukan</h1><p class="lede">Alamat ini tidak cocok dengan satu pun dari 38 provinsi. <a href="#/provinsi">Lihat tabel lengkap 38 provinsi →</a></p>`;
  const nat = NATIONAL[2024];
  const rankPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.slug === p.slug) + 1;
  const rankHdi = [...PROVINCES].sort((a, b) => b.hdi - a.hdi).findIndex((x) => x.slug === p.slug) + 1;
  const rankPov = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).findIndex((x) => x.slug === p.slug) + 1;
  const share = (p.pop / 281.6) * 100;
  const topGrdp = [...PROVINCES].sort((a, b) => b.grdpPc - a.grdpPc).slice(0, 5);
  const inTop = topGrdp.some((x) => x.slug === p.slug);
  const bars = inTop ? topGrdp : [...topGrdp.slice(0, 4), p];
  const story = p.poverty > 15
    ? `${p.name} termasuk provinsi dengan kemiskinan tertinggi di Indonesia — ${fmtNum(p.poverty)}% penduduknya berada di bawah garis kemiskinan, jauh di atas rata-rata nasional ${fmtNum(nat.poverty)}%. Prioritasnya adalah akses pendidikan dan kesehatan, tercermin dari IPM ${fmtNum(p.hdi)} yang masih di bawah rata-rata nasional.`
    : p.hdi >= 78
    ? `${p.name} berada di kelompok IPM tertinggi Indonesia (${fmtNum(p.hdi)}), di atas rata-rata nasional ${fmtNum(nat.hdi)}. PDRB per kapitanya Rp ${fmtNum(p.grdpPc, 0)} juta — ${p.grdpPc > 150 ? 'termasuk yang tertinggi di Indonesia' : 'di atas rata-rata provinsi'}.`
    : `${p.name} berada di tengah peta pembangunan Indonesia: IPM ${fmtNum(p.hdi)} berbanding rata-rata nasional ${fmtNum(nat.hdi)}, kemiskinan ${fmtNum(p.poverty)}% berbanding ${fmtNum(nat.poverty)}% nasional, dan pengangguran ${fmtNum(p.unemp)}% berbanding ${fmtNum(nat.unemp)}% nasional.`;
  return `
  <p style="margin-top:22px"><a href="#/provinsi">← Semua provinsi</a> &nbsp;·&nbsp; <a href="#/">Beranda</a></p>
  <span class="eyebrow">Profil Provinsi · 2024</span>
  <h1>${esc(p.name)}</h1>
  <p class="lede">${story}</p>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)">
    <article class="kpi"><div class="kpi-label">Penduduk</div><div class="kpi-value num">${fmtNum(p.pop)} <span class="kpi-unit">juta</span></div><div class="kpi-read">Peringkat ${rankPop} dari 38 · ${fmtNum(share)}% penduduk Indonesia.</div><div class="kpi-src">Sumber: BPS 2024</div></article>
    <article class="kpi"><div class="kpi-label">PDRB per Kapita</div><div class="kpi-value num">Rp ${fmtNum(p.grdpPc, 0)} <span class="kpi-unit">jt</span></div><div class="kpi-read">Tertinggi nasional: DKI Jakarta Rp 322 jt. ${p.name} ${p.grdpPc >= 100 ? 'termasuk kelompok atas.' : p.grdpPc >= 60 ? 'di kelompok menengah.' : 'di kelompok bawah.'}</div><div class="kpi-src">Sumber: BPS 2024 (ilustrasi pembulatan)</div></article>
    <article class="kpi hot"><div class="kpi-label">Kemiskinan</div><div class="kpi-value num">${fmtNum(p.poverty)}%</div><div class="kpi-read">Peringkat ${rankPov} tertinggi dari 38 · nasional ${fmtNum(nat.poverty)}%.</div><div class="kpi-src">Sumber: BPS 2024 (ilustrasi pembulatan)</div></article>
    <article class="kpi"><div class="kpi-label">IPM</div><div class="kpi-value num">${fmtNum(p.hdi)}</div><div class="kpi-read">Peringkat ${rankHdi} dari 38 · nasional ${fmtNum(nat.hdi)}.</div><div class="kpi-src">Sumber: BPS 2024 (ilustrasi pembulatan)</div></article>
  </div>
  <div class="grid2">
    <section class="card">
      <h3>${esc(p.name)} dibanding rata-rata nasional</h3>
      ${compareBars([
        { label: 'Kemiskinan (nasional 8,6%)', value: p.poverty, max: 33.5, display: fmtNum(p.poverty) + '%', good: p.poverty <= 8.6 },
        { label: 'Pengangguran (nasional 4,9%)', value: p.unemp, max: 7.1, display: fmtNum(p.unemp) + '%', good: p.unemp <= 4.9 },
        { label: 'IPM (nasional 75,0)', value: p.hdi, max: 82.3, display: fmtNum(p.hdi), good: p.hdi >= 75.0 },
        { label: 'Penduduk (pangsa nasional)', value: share, max: 18, display: fmtNum(share) + '%', good: true },
      ])}
      <p class="src">Batang merah menandai indikator yang lebih buruk dari rata-rata nasional; batang biru menandai yang sama atau lebih baik. Sumber: BPS 2024.</p>
    </section>
    <section class="card">
      <h3>PDRB per kapita tertinggi, 2024</h3>
      <p class="src" style="margin-top:0">${inTop ? `${esc(p.name)} masuk lima besar.` : `${esc(p.name)} ditampilkan sebagai pembanding (batang terakhir).`} Juta rupiah per kapita · BPS 2024 (ilustrasi pembulatan).</p>
      ${barChart({ items: bars.map((x) => ({ label: x.name, value: x.grdpPc })), max: 322, unit: '' })}
    </section>
  </div>
  <div class="note"><strong>Tentang angka provinsi:</strong> penduduk memakai pembulatan BPS 2024 (0,1 juta). PDRB per kapita, kemiskinan, pengangguran, dan IPM memakai nilai BPS 2024 yang dibulatkan ke 1 desimal; bila nilai persisnya tidak terverifikasi dari publikasi BPS saat halaman ini disusun, nilai itu ditandai “ilustrasi pembulatan” dan polanya mengikuti pola BPS yang sudah diketahui (mis. DKI Jakarta tertinggi, Papua Pegunungan terendah pada IPM).</div>`;
}

export function aboutView() {
  return `
  <span class="eyebrow">Tentang Data</span>
  <h1>Metodologi &amp; sumber</h1>
  <p class="lede">STATINDO menyajikan angka resmi Indonesia apa adanya — dengan sumber, tahun, dan batas ketelitiannya ditulis di samping angkanya.</p>
  <h2>Sumber data</h2>
  <div class="grid2">${SOURCES.map((s) => `<section class="card"><h3>${esc(s.label)}</h3><p style="margin:0">${esc(s.detail)}</p></section>`).join('')}</div>
  <h2>Yang kami tampilkan — dan yang tidak</h2>
  <dl class="kv">
    <div><dt>Angka nasional</dt><dd>2019–2024, dari BPS dan Bank Dunia</dd></div>
    <div><dt>Angka provinsi</dt><dd>38 provinsi, tahun 2024</dd></div>
    <div><dt>Pembulatan</dt><dd>1 desimal; penduduk 0,1 juta jiwa</dd></div>
    <div><dt>Yang tidak kami lakukan</dt><dd>Tidak ada proyeksi, tidak ada perkiraan model, tidak ada angka tanpa sumber</dd></div>
  </dl>
  <h2>Definisi singkat</h2>
  <ul>
    <li><strong>PDB</strong> — nilai seluruh barang dan jasa yang dihasilkan Indonesia dalam setahun (harga berlaku, USD).</li>
    <li><strong>PDB per kapita</strong> — PDB dibagi jumlah penduduk; ukuran kasar rata-rata pendapatan per orang.</li>
    <li><strong>Pengangguran terbuka</strong> — persentase angkatan kerja yang tidak bekerja namun aktif mencari pekerjaan.</li>
    <li><strong>Inflasi</strong> — perubahan harga konsumen tahun ke tahun (Indeks Harga Konsumen, BPS).</li>
    <li><strong>Kemiskinan</strong> — persentase penduduk dengan pengeluaran di bawah garis kemiskinan BPS.</li>
    <li><strong>IPM</strong> — Indeks Pembangunan Manusia (0–100): kesehatan, pendidikan, dan standar hidup layak.</li>
  </ul>
  <div class="callout"><p><strong>Catatan kejujuran data:</strong> angka nasional (penduduk 281,6 juta; PDB ±$1,4 triliun; PDB per kapita ±$4.900; pengangguran 4,9%; inflasi 1,6%; kemiskinan 8,6%; IPM 75,0) adalah angka publikasi BPS/Bank Dunia 2024. Angka provinsi selain penduduk memakai pembulatan yang konsisten dengan pola BPS dan ditandai “ilustrasi pembulatan” di mana nilai persisnya belum terverifikasi — jangan jadikan angka provinsi sebagai kutipan resmi; rujuk publikasi BPS untuk kutipan formal.</p></div>
  <p><a class="btn" href="#/">Kembali ke beranda</a></p>`;
}

export function missingView() {
  return `<span class="eyebrow">Halaman tidak ditemukan</span><h1>Halaman tidak ditemukan</h1><p class="lede">Alamat ini tidak ada di STATINDO. <a href="#/">Kembali ke beranda</a> atau <a href="#/provinsi">lihat tabel 38 provinsi</a>.</p>`;
}
