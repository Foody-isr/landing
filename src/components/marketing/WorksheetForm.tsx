"use client";
import { useState } from "react";
import { calculatorLabels } from "@/lib/marketing/calculator-groups";
import { useCalculatorDrafts } from "./CalculatorProvider";
import type { Lang } from "@/lib/seo";
import type { Worksheet } from "@/lib/marketing/discovery";
import { calculate, worksheets } from "@/lib/marketing/worksheets";
import { fieldLabels, toolsUI } from "@/lib/marketing/tool-copy";

/** Interactive local estimates. Neither input nor results leave the worksheet. */
export default function WorksheetForm({
  lang,
  tool,
  labels,
}: {
  lang: Lang;
  tool: Worksheet;
  labels: string[];
}) {
  const ui = toolsUI[lang];
  const { fields, outputs } = worksheets[tool];
  const c = calculatorLabels[lang];
  const [drafts, setDrafts] = useCalculatorDrafts();
  const [otherQuote, setOtherQuote] = useState(false);
  const [foody, setFoody] = useState<Record<string, string>>({});
  const [quote, setQuote] = useState<Record<string, string>>({});
  const pos = tool === "pos-cost";
  const group = tool === "dish-margin" ? "dish" : "delivery";
  const values = pos ? (otherQuote ? quote : foody) : drafts[group];
  const input = fields.map(({ id, example }) => values[id] ?? String(example));
  function change(next: Record<string, string>) {
    if (pos) {
      if (otherQuote) setQuote(next);
      else setFoody(next);
    } else {
      setDrafts(previous => ({ ...previous, [group]: next }));
    }
  }
  function reset() {
    // Preserve the companion mode's extra fields when resetting shared values.
    const next = { ...values };
    for (const { id } of fields) delete next[id];
    change(next);
  }
  const { results, invalid } = calculate(tool, input);
  const comparison = pos && (otherQuote || Object.keys(quote).length > 0)
    ? calculate(tool, fields.map(({ id, example }) => (otherQuote ? foody : quote)[id] ?? String(example)))
    : null;
  const decimal = new Intl.NumberFormat(lang === "he" ? "he-IL" : lang, {
    maximumFractionDigits: 2,
  });
  return (
    <>
      {pos && (
        <div className="quote-picker">
          <div className="calculator-modes" role="group" aria-label={c.budget}>
            <button type="button" aria-pressed={!otherQuote} onClick={() => setOtherQuote(false)}>Foody Restaurant</button>
            <button type="button" aria-pressed={otherQuote} onClick={() => setOtherQuote(true)}>{c.quote}</button>
          </div>
          <p className="fine-print">{otherQuote ? c.quoteNote : c.foodyNote}</p>
        </div>
      )}
      <div className="worksheet">
        <a className="quick-result" href="#worksheet-results">
          <span>{invalid.length ? ui.error : labels[0]}</span>
          <bdi dir="ltr">{invalid.length ? "—" : decimal.format(results[0]) + (outputs[0] === "percent" ? "%" : " ₪")}</bdi>
        </a>
        <div className="worksheet-inputs">
          {fields.map(({ id, unit, positive }, i) => {
            if (pos && !otherQuote && id === "setup") return null;
            const error = invalid.includes(i);
            return (
              <div className="worksheet-line" key={id}>
                <label htmlFor={id}>
                  {fieldLabels[lang][id]}{" "}
                  {unit === "count" ? null : (
                    <bdi>({unit === "percent" ? "%" : "₪"})</bdi>
                  )}
                </label>
                <input
                  id={id}
                  inputMode={unit === "count" ? "numeric" : "decimal"}
                  autoComplete="off"
                  dir="ltr"
                  maxLength={12}
                  value={input[i]}
                  aria-invalid={error}
                  aria-describedby={error ? id + "-error" : undefined}
                  readOnly={pos && !otherQuote && id === "software"}
                  onChange={event => change({ ...values, [id]: event.target.value })}
                />
                {error && (
                  <span id={id + "-error"}>
                    {ui[unit === "money" && positive ? "positive" : unit]}
                  </span>
                )}
              </div>
            );
          })}
          <button type="button" onClick={reset}>
            {ui.reset}
          </button>
          <noscript>{ui.js}</noscript>
        </div>
        <section
          id="worksheet-results"
          className="worksheet-output"
          aria-label={ui.result}
          aria-live="polite"
          aria-atomic="true"
        >
          {invalid.length ? (
            <p>{ui.error}</p>
          ) : (
            results.map((value, i) => (
              <div key={labels[i]}>
                <span>{labels[i]}</span>
                <bdi dir="ltr">
                  {decimal.format(value)}
                  {outputs[i] === "percent" ? "%" : " ₪"}
                </bdi>
              </div>
            ))
          )}
          {comparison && !invalid.length && !comparison.invalid.length && (
            <div>
              <span>{otherQuote ? "Foody Restaurant" : c.quote} · {c.cost}</span>
              <bdi dir="ltr">{decimal.format(comparison.results[0])} ₪</bdi>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
