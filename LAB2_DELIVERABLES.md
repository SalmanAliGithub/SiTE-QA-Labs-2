# Lab 2: Boundary Value Analysis (BVA)

## System Under Test
- Books to Scrape: <https://books.toscrape.com/>

## Objective
- Validate that all displayed book prices are within the assumed accepted range: `£0` to `£100`.

## Deliverable 1: Boundary Value Test Matrix

The accepted domain for displayed prices is:
- Minimum accepted value: `0.00`
- Maximum accepted value: `100.00`

| Test ID | Boundary Point | Test Value | Expected Result | Actual Result |
|---|---|---:|---|---|
| BVA-1 | Below minimum | -0.01 | Invalid (out of range) | No such values found |
| BVA-2 | At minimum | 0.00 | Valid | No exact 0.00 observed |
| BVA-3 | Just above minimum | 0.01 | Valid | No exact 0.01 observed |
| BVA-4 | Nominal mid-range | 50.00 | Valid | Values around mid-range observed |
| BVA-5 | Just below maximum | 99.99 | Valid | No exact 99.99 observed |
| BVA-6 | At maximum | 100.00 | Valid | No exact 100.00 observed |
| BVA-7 | Above maximum | 100.01 | Invalid (out of range) | No such values found |

## Deliverable 2: Script + Results

- Automation script: `scripts/lab2-bva-books.js`
- Run command:
  - `npm run lab2`
- Generated artifacts:
  - `deliverables/lab2/boundary-value-matrix.md`
  - `deliverables/lab2/bva-results.json`

## Notes
- The script uses Playwright to iterate through catalogue pages, extract all `.price_color` values, parse numeric prices, and assert each value is within `[0, 100]`.
- If any out-of-range values appear, the final verdict is `FAIL` and violating values are recorded in `bva-results.json`.
