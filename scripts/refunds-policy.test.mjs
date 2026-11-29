import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../src/app/[lang]/refunds/policy.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { policy, POLICY_VERSION } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("each language covers the same contracts, refunds and hardware under one version", () => {
  assert.deepEqual(Object.keys(policy).sort(), ["en", "fr", "he"]);
  assert.match(POLICY_VERSION, /^B2B-\d{4}-\d{2}-\d{2}$/);
  for (const copy of Object.values(policy)) {
    assert.deepEqual(copy.sections.map(section => section.id),
      ["monthly", "commitment", "annual", "changes", "refunds", "equipment"]);
    assert.ok(copy.sections.every(section => section.title.trim() && section.paragraphs.every(p => p.trim())));
    assert.match(copy.existing, /30/);
    assert.doesNotMatch(copy.sections.find(section => section.id === "monthly").paragraphs.join(" "), /30/);
    assert.match(copy.sections.find(section => section.id === "equipment").paragraphs.join(" "), /14/);
  }
});
