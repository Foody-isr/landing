"use client";
import { useState } from "react";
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
  const initial = fields.map((field) => String(field.example));
  const [input, setInput] = useState(initial);
  const { results, invalid } = calculate(tool, input);
  const decimal = new Intl.NumberFormat(lang === "he" ? "he-IL" : lang, {
    maximumFractionDigits: 2,
  });
  return (
    <div className="worksheet">
      <a className="quick-result" href="#worksheet-results">
        <span>{invalid.length ? ui.error : labels[0]}</span>
        <bdi dir="ltr">{invalid.length ? "—" : decimal.format(results[0]) + (outputs[0] === "percent" ? "%" : " ₪")}</bdi>
      </a>
      <div className="worksheet-inputs">
        {fields.map(({ id, unit, positive }, i) => {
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
                onChange={(event) =>
                  setInput(
                    input.map((value, j) =>
                      i === j ? event.target.value : value,
                    ),
                  )
                }
              />
              {error && (
                <span id={id + "-error"}>
                  {ui[unit === "money" && positive ? "positive" : unit]}
                </span>
              )}
            </div>
          );
        })}
        <button type="button" onClick={() => setInput(initial)}>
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
      </section>
    </div>
  );
}
