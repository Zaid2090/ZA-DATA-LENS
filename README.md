# ZA DATA LENS

**Data Quality & Governance Studio** · V1.0.0

Developed by **Zaid Saad Alanazi** · [Arabic guide](README_AR.md)

ZA DATA LENS is a local-first, bilingual data-quality assessment application for CSV datasets. It combines deterministic, explainable rule evaluation with column profiling, executive metrics, and prioritized remediation.

## What problem does it solve?

Data teams need to understand missing fields, duplicated identifiers, invalid formats and inconsistent business values before relying on a dataset. This tool enables users to define explicit, repeatable rules and inspect the aggregated results without uploading their data to a cloud service.

## Quick start (macOS, Windows, Linux)

Requirements: a modern browser and Python 3 (only for serving the static files).

1. Extract the archive or clone the repository.
2. Open a terminal inside the project folder.
3. Run:

```bash
python3 -m http.server 8768 --bind 127.0.0.1
```

On Windows, use `python -m http.server 8768 --bind 127.0.0.1` if the Python command is named `python`.
4. Visit http://127.0.0.1:8768. The synthetic demonstration loads automatically.
5. Select your own UTF-8 CSV, configure rules and click **Run assessment**. Export JSON or the issue CSV, or use browser print to save a PDF.

The application is also designed for static hosting such as GitHub Pages, using relative assets and no backend. Enable hosting only after reviewing the source; do not commit real datasets or exports. This package has not yet been deployed.

## Features

- Arabic and English interface with RTL support.
- UTF-8 CSV parsing with quoted fields, escaped quotes, and multiline records.
- Column profiles: non-empty, missing, distinct non-empty, completeness.
- Configurable rules: required, unique, email syntax, ISO calendar date, numeric value, range, allowed values and conditional required.
- Four measured dimensions: completeness, uniqueness, validity and consistency.
- Quality score, affected records, coverage, skipped checks and rule-level breakdown.
- Top three remediation priorities ranked by failed rule checks; rule recommendations are contextual templates.
- JSON and issue CSV export; print stylesheet for PDF.
- No runtime dependencies, external endpoint calls, or app persistence. The app runs all calculations in the browser.

## Method and limits

**Quality score = passed / (passed + failed) × 100** across evaluated rule checks. This is a check-weighted measure and changes when rule sets change. A skipped check is not a pass. A rule applied to all records has more influence than one applying to few records; scores from different rule definitions are not automatically comparable.

Whitespace-only values are treated as missing. Optional blank cells are skipped by non-required rules. Uniqueness marks every occurrence of a non-empty duplicate, using exact case-sensitive comparison after trimming. The conditional rule applies only where its specified condition matches. Allowed values are exact, case-sensitive comparisons. Email checks syntax only. Date checks an actual calendar date. Distinct counts are profiling statistics, not a certification of a key. Field headers and rule metadata are exported; raw cell values and source filename are omitted. Exported issue samples cap at 1,000 (screen shows up to 100) while aggregates include all checks.

The 5 MB / 20,000-record / 80-column / 50-rule limits are deliberate for browser responsiveness. This release supports comma-separated UTF-8 CSV only, not XLSX. It does not verify factual accuracy, timeliness, regulatory compliance, all governance dimensions, or remote data sources. It is not a certified governance platform.

## Reproducible synthetic example

The built-in and `examples/synthetic_operations.csv` data are fabricated. The built-in rules produce **20 records**, **9 rules**, **162 passed**, **10 failed**, **8 skipped**, **9 affected records**, and **94.2%** on 172 evaluated checks.

## Architecture

`index.html` / `style.css` → accessible responsive presentation

`app.js` → state, translations, rule builder, reporting, local exports

`engine.js` → pure CSV parser and deterministic quality engine

`demo.js` → synthetic fixture and baseline rules

`tests/` → independent engine and interface-logic tests, plus an optional Playwright browser script

## Tests

Node.js 20+:

```bash
node --test tests/engine.test.js tests/ui.test.js
```

16 automated engine and interface-logic tests were run successfully locally. The optional real-browser integration script is supplied but could not run here because the Chromium executable was missing. It requires Playwright and an installed browser plus the static server on port 8768. For example, after installing Playwright and its Chromium distribution, run `node tests/browser.test.cjs`. Verify rendering, printing and file upload manually before publication.

## Planned improvements

- Reusable rule templates and configuration import/export.
- Before/after remediation comparison using aligned rule sets.
- Dataset ownership, stewardship and improvement tracking.
- Connector architecture for authorized enterprise datasets.

## Rights

Project-specific code and documentation: © 2027 Zaid Saad Alanazi. All rights reserved; no open-source license selected. The user should review licensing and branding before public release.
