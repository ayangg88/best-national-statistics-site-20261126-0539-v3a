# STATINDO — Portal Data Nasional

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ayangg88/best-national-statistics-site-20261126-0539-v3a/rank.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ayangg88/best-national-statistics-site-20261126-0539-v3a/reward.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)

STATINDO is a clean official-statistics portal for Indonesia: six headline
indicators for 2024, a sortable and searchable table of all 38 provinces, six
trend charts for 2019–2024, a detail page for every province, and a
methodology page that names every source.

Referral code: `ye9vf8mj`

## What is inside

- **Beranda (`#/`)** — KPI strip of six 2024 indicators (population 281.6
  million, GDP about $1.4 trillion, GDP per capita about $4,900,
  unemployment 4.9%, inflation 1.6%, poverty 8.6%), each with a 2019–2024
  sparkline, a one-line reading, and a source label. A year selector
  (2019–2024) updates the whole strip. Below: GDP-growth chart, top
  provinces by population and HDI, and a top-10 population bar chart.
- **Provinsi (`#/provinsi`)** — all 38 provinces in one table (population,
  GRDP per capita, poverty, unemployment, HDI). Click any column header to
  sort, type to search, or download the current view as CSV.
- **Tren (`#/tren`)** — six line charts, 2019–2024: GDP growth, inflation,
  unemployment, poverty, HDI, and population. An indicator switcher makes
  any chart the featured one.
- **Detail provinsi (`#/provinsi/<nama>`)** — the province's indicators,
  its rank out of 38, a comparison against the national average, and a
  top-5 GRDP-per-capita bar chart.
- **Tentang Data (`#/tentang`)** — methodology, definitions, and sources.

## Data and sources

National figures: BPS (Badan Pusat Statistik) and the World Bank, 2024.
Provincial populations are BPS 2024 rounded to 0.1 million. Other
provincial indicators use BPS-2024-consistent values rounded to 1 decimal;
where an exact provincial value could not be verified, the page labels it
"ilustrasi pembulatan" and follows known BPS patterns (DKI Jakarta highest
on GRDP per capita and HDI; Papua Pegunungan lowest on HDI and highest on
poverty). No figure is shown without a source and a year.

## Run it

Static files, no build step, no network requests, no libraries:

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Open `app/index.html` directly in a browser, or serve `app/` with any
static server. Hand the entry in with `node main.ts`
(`MAKEFUN_OUTPUT_DIR=out node main.ts` outside the grader).

## License

MIT — see [LICENSE](LICENSE).
