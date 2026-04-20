const { chromium } = require("playwright");
const fs = require("fs/promises");
const path = require("path");

const BASE_URL = "https://books.toscrape.com/";
const MIN_PRICE = 0;
const MAX_PRICE = 100;

function parsePrice(text) {
  const cleaned = text.replace(/[^\d.]/g, "");
  return Number.parseFloat(cleaned);
}

async function scrapeAllPrices(page) {
  const prices = [];
  let pageNumber = 1;

  while (true) {
    await page.goto(`${BASE_URL}catalogue/page-${pageNumber}.html`, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    const hasProducts = await page.locator(".product_pod").count();
    if (hasProducts === 0) {
      break;
    }

    const pagePrices = await page.$$eval(".price_color", (nodes) =>
      nodes.map((n) => n.textContent?.trim() || "")
    );

    for (const raw of pagePrices) {
      prices.push({
        page: pageNumber,
        raw,
        value: parsePrice(raw),
      });
    }

    pageNumber += 1;
  }

  return prices;
}

function evaluateBoundaryConditions(prices) {
  const boundaryPoints = [
    { label: "Below minimum", value: MIN_PRICE - 0.01, expected: "Invalid" },
    { label: "At minimum", value: MIN_PRICE, expected: "Valid" },
    { label: "Just above minimum", value: MIN_PRICE + 0.01, expected: "Valid" },
    { label: "Nominal mid-range", value: 50, expected: "Valid" },
    { label: "Just below maximum", value: MAX_PRICE - 0.01, expected: "Valid" },
    { label: "At maximum", value: MAX_PRICE, expected: "Valid" },
    { label: "Above maximum", value: MAX_PRICE + 0.01, expected: "Invalid" },
  ];

  const outOfRange = prices.filter((p) => Number.isNaN(p.value) || p.value < MIN_PRICE || p.value > MAX_PRICE);

  const minObserved = prices.length ? Math.min(...prices.map((p) => p.value)) : null;
  const maxObserved = prices.length ? Math.max(...prices.map((p) => p.value)) : null;

  return {
    boundaryPoints,
    constraints: {
      minAccepted: MIN_PRICE,
      maxAccepted: MAX_PRICE,
    },
    observations: {
      totalPrices: prices.length,
      minObserved,
      maxObserved,
      outOfRangeCount: outOfRange.length,
      outOfRange,
    },
    verdict: outOfRange.length === 0 ? "PASS" : "FAIL",
  };
}

async function writeArtifacts(results, prices) {
  const outDir = path.join(process.cwd(), "deliverables", "lab2");
  await fs.mkdir(outDir, { recursive: true });

  const now = new Date().toISOString();
  const payload = {
    generatedAt: now,
    source: BASE_URL,
    results,
    samplePrices: prices.slice(0, 20),
  };

  await fs.writeFile(path.join(outDir, "bva-results.json"), JSON.stringify(payload, null, 2), "utf8");

  const lines = [
    "# Lab 2 - Boundary Value Analysis Results",
    "",
    `Generated at: ${now}`,
    `Source: ${BASE_URL}`,
    `Accepted range: [${MIN_PRICE}, ${MAX_PRICE}]`,
    "",
    `Verdict: ${results.verdict}`,
    `Total prices checked: ${results.observations.totalPrices}`,
    `Minimum observed: ${results.observations.minObserved}`,
    `Maximum observed: ${results.observations.maxObserved}`,
    `Out-of-range count: ${results.observations.outOfRangeCount}`,
    "",
    "## Boundary Value Test Matrix",
    "",
    "| Test ID | Boundary Point | Test Value | Expected |",
    "|---|---|---:|---|",
  ];

  results.boundaryPoints.forEach((point, index) => {
    lines.push(`| BVA-${index + 1} | ${point.label} | ${point.value.toFixed(2)} | ${point.expected} |`);
  });

  await fs.writeFile(path.join(outDir, "boundary-value-matrix.md"), lines.join("\n"), "utf8");
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    const prices = await scrapeAllPrices(page);
    const results = evaluateBoundaryConditions(prices);
    await writeArtifacts(results, prices);

    console.log("Lab 2 execution completed.");
    console.log(`Total prices checked: ${results.observations.totalPrices}`);
    console.log(`Min observed: ${results.observations.minObserved}`);
    console.log(`Max observed: ${results.observations.maxObserved}`);
    console.log(`Out-of-range count: ${results.observations.outOfRangeCount}`);
    console.log(`Final verdict: ${results.verdict}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Lab 2 execution failed.");
  console.error(err);
  process.exit(1);
});
