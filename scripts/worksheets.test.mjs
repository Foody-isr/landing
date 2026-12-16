import test from "node:test";
import assert from "node:assert/strict";
import { loadLocalTypeScript } from "./load-local-typescript.mjs";
const { calculate, worksheets } = loadLocalTypeScript(
  "src/lib/marketing/worksheets.ts",
);

test("dish contribution remains distinct from the cost of ingredients", () => {
  assert.deepEqual(
    calculate("dish-margin", ["48", "14", "2", "3"]).results,
    [29, 60.42, 19],
  );
  assert.deepEqual(
    calculate("dish-margin", ["10,50", "11.5", "0", "0"]).results,
    [-1, -9.52, 11.5],
  );
});
test("per-order contribution, fees for each channel and first year totals", () => {
  for (const [key, expected] of Object.entries({
    "delivery-profit": [28, 5600, 20],
    "order-commission": [2600, 4000, 1400],
    "pos-cost": [8100, 2050, 550],
  })) {
    assert.deepEqual(
      calculate(
        key,
        worksheets[key].fields.map((field) => String(field.example)),
      ).results,
      expected,
    );
  }
  assert.deepEqual(
    calculate("order-commission", ["1", "100", "0", "400", "0"]).results,
    [-400, 0, 400],
  );
  assert.deepEqual(
    calculate("pos-cost", ["490", "0", "0", "0", "0"]).results,
    [5880, 490, 490],
  );
  // Other suppliers may charge setup. Keep the field editable for comparisons.
  assert.deepEqual(
    calculate("pos-cost", ["490", "0", "1290", "0", "0"]).results,
    [7170, 1780, 490],
  );
});
test("no stale answers for impossible, fractional or incomplete entries", () => {
  for (const raw of [
    "",
    "  ",
    "-2",
    "0",
    "1e3",
    "23p",
    "NaN",
    "Infinity",
    "1,234.56",
    "1.004",
  ]) {
    assert.deepEqual(calculate("dish-margin", [raw, "0", "0", "0"]), {
      invalid: [0],
      results: [],
    });
  }
  assert.deepEqual(
    calculate("order-commission", ["1.5", "100", "101", "10", "0"]).invalid,
    [0, 2],
  );
  assert.deepEqual(
    calculate("order-commission", ["1", "100", "100", "0", "0"]).results,
    [100, 100, 0],
  );
});

test("round a half-agora per order before summing, with safe maximum totals", () => {
  assert.deepEqual(
    calculate("delivery-profit", ["10.05", "0", "0", "0", "10", "0", "200"])
      .results,
    [9.04, 1808, 1.01],
  );
  assert.deepEqual(
    calculate("order-commission", ["200", "10,05", "10", "0", "0"]).results,
    [202, 202, 0],
  );
  assert.deepEqual(
    calculate("order-commission", [
      "999999",
      "9999999.99",
      "100",
      "0",
      "9999999.99",
    ]).results[0],
    0,
  );
  assert.deepEqual(
    calculate("pos-cost", ["10000000", "0", "0", "0", "0"]).invalid,
    [0],
  );
});
