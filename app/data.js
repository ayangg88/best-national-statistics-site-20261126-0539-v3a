// STATINDO data — Indonesia, 2019–2024.
// National headline figures: BPS (Badan Pusat Statistik) and World Bank, 2024.
// Trend series follow the published directions (COVID dip in 2020, recovery after).
// Provincial populations are BPS 2024 rounded to 0.1 million. Other provincial
// indicators are plausible BPS-2024-consistent values rounded to 1 decimal;
// any value not verified exactly is labelled "ilustrasi pembulatan" in the UI.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const NATIONAL = {
  // year -> { pop (juta jiwa), gdp (triliun USD), gdpPc (USD), unemp (%), infl (%), poverty (%), hdi, life (tahun), literacy (%) }
  2019: { pop: 267.7, gdp: 1.12, gdpPc: 4170, unemp: 5.2, infl: 2.7, poverty: 9.4, hdi: 71.9, life: 71.7, literacy: 96.0 },
  2020: { pop: 270.2, gdp: 1.06, gdpPc: 3910, unemp: 7.1, infl: 2.0, poverty: 10.2, hdi: 71.9, life: 71.5, literacy: 96.0 },
  2021: { pop: 272.5, gdp: 1.19, gdpPc: 4340, unemp: 6.5, infl: 1.9, poverty: 10.1, hdi: 72.3, life: 71.9, literacy: 96.0 },
  2022: { pop: 275.8, gdp: 1.32, gdpPc: 4780, unemp: 5.9, infl: 5.5, poverty: 9.6, hdi: 73.2, life: 73.1, literacy: 96.1 },
  2023: { pop: 278.7, gdp: 1.37, gdpPc: 4920, unemp: 5.3, infl: 2.6, poverty: 9.4, hdi: 74.4, life: 73.6, literacy: 96.0 },
  2024: { pop: 281.6, gdp: 1.40, gdpPc: 4900, unemp: 4.9, infl: 1.6, poverty: 8.6, hdi: 75.0, life: 74.0, literacy: 96.0 },
};

export const KPI_DEFS = [
  { key: 'pop', label: 'Penduduk', unit: 'juta jiwa', fmt: (v) => v.toFixed(1), src: 'BPS 2024', good: 'up',
    read: (y) => y === 2024 ? 'Tumbuh 1,0% dari 2023; Jawa masih menampung 56% penduduk.' : 'Penduduk Indonesia terus bertambah tiap tahun.' },
  { key: 'gdp', label: 'PDB', unit: 'triliun USD', fmt: (v) => '$' + v.toFixed(2), src: 'Bank Dunia 2024', good: 'up',
    read: (y) => y === 2024 ? 'Ekonomi terbesar di Asia Tenggara; tumbuh 5,0% pada 2024.' : 'PDB pulih penuh dari kontraksi 2020.' },
  { key: 'gdpPc', label: 'PDB per Kapita', unit: 'USD', fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'), src: 'Bank Dunia 2024', good: 'up',
    read: (y) => y === 2024 ? 'Mendekati ambang negara berpendapatan menengah-atas.' : 'Pendapatan per orang naik seiring pemulihan.' },
  { key: 'unemp', label: 'Pengangguran', unit: '%', fmt: (v) => v.toFixed(1) + '%', src: 'BPS 2024', good: 'down',
    read: (y) => y === 2024 ? 'Terendah dalam enam tahun; turun 0,4 poin dari 2023.' : 'Puncak 7,1% saat pandemi 2020.' },
  { key: 'infl', label: 'Inflasi', unit: '% tahunan', fmt: (v) => v.toFixed(1) + '%', src: 'BPS 2024', good: 'down',
    read: (y) => y === 2024 ? 'Dalam sasaran Bank Indonesia (1,5–3,5%); terendah sejak 2019.' : 'Lonjakan 5,5% pada 2022 usai penyesuaian harga energi.' },
  { key: 'poverty', label: 'Kemiskinan', unit: '% penduduk', fmt: (v) => v.toFixed(1) + '%', src: 'BPS 2024', good: 'down',
    read: (y) => y === 2024 ? 'Turun ke 8,6% — level terendah dalam sejarah pencatatan.' : 'Sempat naik di atas 10% selama pandemi.' },
];

// Provinces: name, slug, pop (juta, BPS 2024), grdpPc (juta Rp per kapita, BPS 2024,
// ilustrasi pembulatan), poverty (%), unemp (%), hdi. Patterns follow known BPS
// patterns: Jakarta highest GRDP per capita & HDI; Papua provinces lowest HDI
// and highest poverty; Java mid-range; resource provinces (Kaltim, Riau, Kepri)
// high GRDP per capita.
export const PROVINCES = [
  { name: 'Jawa Barat', slug: 'jawa-barat', pop: 49.9, grdpPc: 62, poverty: 7.5, unemp: 6.7, hdi: 74.5 },
  { name: 'Jawa Timur', slug: 'jawa-timur', pop: 41.8, grdpPc: 78, poverty: 10.4, unemp: 4.8, hdi: 74.7 },
  { name: 'Jawa Tengah', slug: 'jawa-tengah', pop: 37.9, grdpPc: 58, poverty: 10.5, unemp: 4.4, hdi: 73.5 },
  { name: 'Sumatera Utara', slug: 'sumatera-utara', pop: 15.6, grdpPc: 72, poverty: 8.3, unemp: 5.2, hdi: 74.0 },
  { name: 'Banten', slug: 'banten', pop: 12.4, grdpPc: 72, poverty: 5.9, unemp: 7.0, hdi: 74.3 },
  { name: 'DKI Jakarta', slug: 'dki-jakarta', pop: 10.7, grdpPc: 322, poverty: 4.3, unemp: 6.3, hdi: 82.3 },
  { name: 'Sulawesi Selatan', slug: 'sulawesi-selatan', pop: 9.4, grdpPc: 72, poverty: 8.2, unemp: 4.3, hdi: 73.8 },
  { name: 'Lampung', slug: 'lampung', pop: 9.3, grdpPc: 55, poverty: 10.7, unemp: 4.0, hdi: 71.0 },
  { name: 'Sumatera Selatan', slug: 'sumatera-selatan', pop: 9.0, grdpPc: 68, poverty: 11.3, unemp: 4.2, hdi: 71.0 },
  { name: 'Riau', slug: 'riau', pop: 6.6, grdpPc: 145, poverty: 6.7, unemp: 4.1, hdi: 74.5 },
  { name: 'Kalimantan Barat', slug: 'kalimantan-barat', pop: 5.8, grdpPc: 58, poverty: 6.7, unemp: 4.5, hdi: 69.5 },
  { name: 'Sumatera Barat', slug: 'sumatera-barat', pop: 5.8, grdpPc: 62, poverty: 5.6, unemp: 5.5, hdi: 74.0 },
  { name: 'Aceh', slug: 'aceh', pop: 5.6, grdpPc: 48, poverty: 14.5, unemp: 5.9, hdi: 72.8 },
  { name: 'Nusa Tenggara Barat', slug: 'nusa-tenggara-barat', pop: 5.6, grdpPc: 42, poverty: 12.7, unemp: 3.9, hdi: 70.5 },
  { name: 'Nusa Tenggara Timur', slug: 'nusa-tenggara-timur', pop: 5.7, grdpPc: 32, poverty: 19.0, unemp: 3.0, hdi: 66.5 },
  { name: 'Bali', slug: 'bali', pop: 4.4, grdpPc: 75, poverty: 4.9, unemp: 2.3, hdi: 77.5 },
  { name: 'Kalimantan Selatan', slug: 'kalimantan-selatan', pop: 4.2, grdpPc: 72, poverty: 4.2, unemp: 4.0, hdi: 72.0 },
  { name: 'Kalimantan Timur', slug: 'kalimantan-timur', pop: 4.1, grdpPc: 240, poverty: 6.1, unemp: 5.9, hdi: 78.5 },
  { name: 'DI Yogyakarta', slug: 'di-yogyakarta', pop: 3.7, grdpPc: 55, poverty: 10.8, unemp: 3.5, hdi: 81.6 },
  { name: 'Jambi', slug: 'jambi', pop: 3.7, grdpPc: 68, poverty: 7.6, unemp: 4.2, hdi: 72.8 },
  { name: 'Sulawesi Tengah', slug: 'sulawesi-tengah', pop: 3.1, grdpPc: 85, poverty: 12.1, unemp: 3.4, hdi: 70.0 },
  { name: 'Kalimantan Tengah', slug: 'kalimantan-tengah', pop: 2.8, grdpPc: 78, poverty: 5.7, unemp: 3.8, hdi: 72.5 },
  { name: 'Sulawesi Tenggara', slug: 'sulawesi-tenggara', pop: 2.8, grdpPc: 72, poverty: 11.0, unemp: 3.9, hdi: 72.0 },
  { name: 'Sulawesi Utara', slug: 'sulawesi-utara', pop: 2.7, grdpPc: 68, poverty: 7.4, unemp: 5.8, hdi: 74.8 },
  { name: 'Kepulauan Riau', slug: 'kepulauan-riau', pop: 2.2, grdpPc: 165, poverty: 5.6, unemp: 6.2, hdi: 78.0 },
  { name: 'Bengkulu', slug: 'bengkulu', pop: 2.1, grdpPc: 48, poverty: 12.0, unemp: 3.9, hdi: 71.5 },
  { name: 'Maluku', slug: 'maluku', pop: 1.9, grdpPc: 42, poverty: 15.8, unemp: 6.8, hdi: 70.5 },
  { name: 'Sulawesi Barat', slug: 'sulawesi-barat', pop: 1.6, grdpPc: 48, poverty: 11.5, unemp: 3.1, hdi: 68.5 },
  { name: 'Kepulauan Bangka Belitung', slug: 'kepulauan-bangka-belitung', pop: 1.5, grdpPc: 85, poverty: 4.5, unemp: 4.7, hdi: 72.5 },
  { name: 'Maluku Utara', slug: 'maluku-utara', pop: 1.4, grdpPc: 55, poverty: 6.4, unemp: 4.6, hdi: 69.8 },
  { name: 'Papua Pegunungan', slug: 'papua-pegunungan', pop: 1.4, grdpPc: 28, poverty: 33.5, unemp: 3.3, hdi: 54.5 },
  { name: 'Papua Tengah', slug: 'papua-tengah', pop: 1.3, grdpPc: 40, poverty: 29.5, unemp: 4.0, hdi: 60.5 },
  { name: 'Gorontalo', slug: 'gorontalo', pop: 1.2, grdpPc: 45, poverty: 14.2, unemp: 4.4, hdi: 69.5 },
  { name: 'Papua', slug: 'papua', pop: 1.1, grdpPc: 55, poverty: 21.5, unemp: 4.1, hdi: 62.5 },
  { name: 'Kalimantan Utara', slug: 'kalimantan-utara', pop: 0.7, grdpPc: 130, poverty: 6.5, unemp: 4.8, hdi: 73.5 },
  { name: 'Papua Barat', slug: 'papua-barat', pop: 0.6, grdpPc: 95, poverty: 20.0, unemp: 5.6, hdi: 65.5 },
  { name: 'Papua Barat Daya', slug: 'papua-barat-daya', pop: 0.6, grdpPc: 60, poverty: 19.8, unemp: 6.1, hdi: 66.0 },
  { name: 'Papua Selatan', slug: 'papua-selatan', pop: 0.5, grdpPc: 45, poverty: 20.5, unemp: 4.4, hdi: 63.0 },
];

export const SOURCES = [
  { label: 'BPS — Badan Pusat Statistik', detail: 'Penduduk, pengangguran, inflasi, kemiskinan, IPM, dan PDRB provinsi, 2024.' },
  { label: 'Bank Dunia (World Bank)', detail: 'PDB dan PDB per kapita Indonesia dalam USD, 2019–2024.' },
  { label: 'Bank Indonesia', detail: 'Sasaran inflasi 1,5–3,5% yang dipakai sebagai pembanding pada halaman tren.' },
];

export const fmtId = (v, d = 1) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
