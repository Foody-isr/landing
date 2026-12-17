import offerGrid from "./offer-grid.json";
import type { Worksheet } from "./discovery";

export type Measure = "money" | "percent" | "count";
type Field = { id: string; unit: Measure; example: number; positive?: boolean };
type Model = {
  fields: Field[];
  outputs: Measure[];
  solve: (values: number[]) => number[];
};

// All prices use the same tax basis. Percentage charges apply to the order value only.
const money = (id: string, example: number, positive = false): Field => ({
  id,
  example,
  unit: "money",
  positive,
});
const count: Field = {
  id: "count",
  example: 200,
  unit: "count",
  positive: true,
};
const fee: Field = { id: "fee", unit: "percent", example: 20 };
const basket = money("basket", 100, true);
const fixed = money("fixed", 400);
// Solvers use whole agorot, basis points and unscaled order counts. The
// validated limits keep intermediate products within the safe integer range.
const orderFee = (agorot: number, basisPoints: number) =>
  Math.round((agorot * basisPoints) / 10000);
export const worksheets: Record<Worksheet, Model> = {
  "dish-margin": {
    fields: [
      money("selling", 48, true),
      money("food", 14),
      money("pack", 2),
      money("other", 3),
    ],
    outputs: ["money", "percent", "money"],
    solve: ([selling, food, pack, other]) => {
      const costs = food + pack + other;
      const margin = selling - costs;
      const rate =
        Math.sign(margin) * Math.round((Math.abs(margin) * 10000) / selling);
      return [margin, rate, costs];
    },
  },
  "delivery-profit": {
    fields: [
      basket,
      money("food", 32),
      money("pack", 4),
      money("driver", 14),
      fee,
      money("processing", 2),
      count,
    ],
    outputs: ["money", "money", "money"],
    solve: ([amount, food, packaging, driver, percent, processing, orders]) => {
      const commission = orderFee(amount, percent);
      const margin =
        amount - food - packaging - driver - commission - processing;
      return [margin, margin * orders, commission];
    },
  },
  "order-commission": {
    fields: [count, basket, fee, fixed, money("direct", 5)],
    outputs: ["money", "money", "money"],
    solve: ([orders, amount, percent, subscription, perOrder]) => {
      const platform = orders * orderFee(amount, percent);
      const direct = subscription + orders * perOrder;
      return [platform - direct, platform, direct];
    },
  },
  "pos-cost": {
    fields: [
      money("software", offerGrid.rates.restaurant),
      money("recurring", 0),
      money("setup", 0),
      money("hardware", 0),
      money("support", 0),
    ],
    outputs: ["money", "money", "money"],
    solve: ([software, recurring, setup, equipment, premium]) => {
      const monthly = software + recurring + premium;
      return [
        monthly * 12 + setup + equipment,
        monthly + setup + equipment,
        monthly,
      ];
    },
  },
};

/** Validate local decimal inputs and return the indexes of invalid fields, without treating blanks as zeros. */
export function calculate(key: Worksheet, input: string[]) {
  const model = worksheets[key];
  const invalid: number[] = [];
  const values = model.fields.map(({ unit, positive }, i) => {
    const raw = input[i]?.trim() || "";
    const valid =
      unit === "count"
        ? /^\d{1,6}$/.test(raw)
        : /^(?:\d{1,7}(?:[.,]\d{1,2})?|[.,]\d{1,2})$/.test(raw);
    const value = Number(raw.replace(",", "."));
    if (
      !valid ||
      (positive && value <= 0) ||
      (unit === "percent" && value > 100)
    )
      invalid.push(i);
    return unit === "count" ? value : Math.round(value * 100);
  });
  return {
    invalid,
    results: invalid.length
      ? []
      : model.solve(values).map((amount) => amount / 100 || 0),
  };
}
