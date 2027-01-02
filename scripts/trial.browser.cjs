// Exercise the built site with a synthetic invitation. No real email is sent.
const assert = require("node:assert/strict");
const { chromium } = require(process.env.FOODY_BROWSER_PLAYWRIGHT_PATH || "playwright");
const origin = "http://127.0.0.1:19086";

async function run() {
  const browser = await chromium.launch({headless: true});
  try {
    for (const lang of ["fr","he","en"]) {
      const page = await browser.newPage({viewport:{width:lang === "fr"?1280:390,height:860}, serviceWorkers:"block"});
      page.setDefaultTimeout(6000);
      let submitted = 0;
      await page.route("**/*", async route => {
        const req=route.request(), url=new URL(req.url());
        if(url.origin===origin && req.method()==="GET")return route.continue();
        if(url.pathname === "/api/v1/auth/foody-trial" && req.method()==="POST") {
          assert.ok(["localhost","127.0.0.1","dev-api.foody-pos.co.il"].includes(url.hostname));
          assert.deepEqual(req.postDataJSON(),{email:"owner@example.test",restaurant:"Demo",locale:lang});
          return route.fulfill({status:++submitted===1?503:202,headers:{"Access-Control-Allow-Origin":origin},body:""});
        }
        return route.abort();
      });
      await page.goto(`${origin}/${lang}`);
      await page.locator(`a[href="/${lang}/trial"]`).first().click();
      const form=page.locator("form").filter({has:page.locator('input[name=restaurant]')});
      await form.waitFor();
      assert.equal(await page.locator('main a[href$="/login"]').count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await form.locator('input[name="restaurant"]').fill("Demo");
      await form.locator('input[name="email"]').fill("owner@example.test");
      await form.locator('button[type="submit"]').click();
      await form.getByRole("alert").waitFor();
      await form.locator('button[type="submit"]').click();
      await page.locator("main").getByRole("status").waitFor();
      assert.equal(submitted,2);
      console.log(lang,"trial invitation and retry OK");
      await page.close();
    }
  } finally { await browser.close() }
}
run().catch(err=>{console.error(err);process.exitCode=1});
