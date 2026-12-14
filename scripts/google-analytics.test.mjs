import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
const compile=async file=>ts.transpileModule(await readFile(new URL(file,import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const data=code=>`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
const measurement=data(await compile("../src/lib/marketing/measurement.ts"));
const discovery=data(await compile("../src/lib/marketing/discovery.ts"));
const code=(await compile("../src/lib/marketing/google-analytics.ts")).replace('from "./measurement"',`from "${measurement}"`).replace('from "./discovery"',`from "${discovery}"`);
const {canMeasureGoogle,sanitizedGooglePage,sanitizeGoogleLead,isGoogleMeasurementId,sendGoogleCommand}=await import(data(code));
test("localized discovery pages keep public paths without user data", async () => {
  const { discoveryPaths } = await import(discovery);
  for (const lang of ["he", "fr", "en"]) for (const path of [...discoveryPaths, "/tools/supplier-variance-calculator"]) {
    const url = `https://foody-pos.co.il/${lang}${path}`;
    assert.equal(sanitizedGooglePage(url+"?amount=12345#private", "google").page_location, url);
  }
});
test("only an opted-in visitor on the canonical production host may load Google measurement",()=>{assert.equal(canMeasureGoogle("production","foody-pos.co.il","G-TEST123456","granted"),true);for(const consent of ["unknown","denied"])assert.equal(canMeasureGoogle("production","foody-pos.co.il","G-TEST123456",consent),false);for(const host of ["localhost","127.0.0.1","landing-test.vercel.app","foody-pos.co.il.evil.example"])assert.equal(canMeasureGoogle("production",host,"G-TEST123456","granted"),false);assert.equal(canMeasureGoogle("development","foody-pos.co.il","G-TEST123456","granted"),false);assert.equal(isGoogleMeasurementId('G-X<script>'),false);assert.equal(isGoogleMeasurementId(''),false);});
test("page addresses never include form-like query data, fragments or arbitrary paths",()=>{const page=sanitizedGooglePage("https://foody-pos.co.il/fr/contact?email=private%40example.com&gclid=secret#private","chatgpt");assert.deepEqual(page,{page_location:"https://foody-pos.co.il/fr/contact",page_referrer:"https://chatgpt.com/"});assert.equal(sanitizedGooglePage("https://foody-pos.co.il/he/private@example.com","constructor").page_location,"https://foody-pos.co.il/he/not-found");assert.equal(sanitizedGooglePage("https://foody-pos.co.il/en/help/kitchen/private-value","other").page_location,"https://foody-pos.co.il/en/help");assert.equal(sanitizedGooglePage("https://foody-pos.co.il/en/pricing","__proto__").page_referrer,"");});
test("the localized inventory guide retains its public path without admitting private or arbitrary guide paths",()=>{for(const lang of ["he","fr","en"]){assert.equal(sanitizedGooglePage(`https://foody-pos.co.il/${lang}/guides/restaurant-inventory-israel?email=private%40example.com#private`,"google").page_location,`https://foody-pos.co.il/${lang}/guides/restaurant-inventory-israel`);assert.equal(sanitizedGooglePage(`https://foody-pos.co.il/${lang}/guides/private@example.com`,"google").page_location,`https://foody-pos.co.il/${lang}/not-found`);}});
test("lead events retain only finite attribution labels and discard unexpected private fields",()=>{const base={language:"fr",landing_language:"he",acquisition_source:"perplexity",acquisition_channel:"ai_referral"};assert.deepEqual(sanitizeGoogleLead({...base,email:"private@example.com",phone:"secret",campaign:"private"}),base);for(const [field,value] of [["language","de"],["landing_language","private"],["acquisition_source","constructor"],["acquisition_channel","private@example.com"]])assert.equal(sanitizeGoogleLead({...base,[field]:value}),null);assert.equal(sanitizeGoogleLead(null),null);});

test("blocked optional Google functions cannot throw into the application",()=>{assert.equal(sendGoogleCommand(undefined,"event","generate_lead"),false);assert.equal(sendGoogleCommand(()=>{throw Error("blocked");},"event","generate_lead"),false);const calls=[];assert.equal(sendGoogleCommand((...args)=>calls.push(args),"event","page_view"),true);assert.deepEqual(calls,[["event","page_view"]]);});
