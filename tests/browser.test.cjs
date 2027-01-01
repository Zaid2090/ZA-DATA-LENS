/* Optional real-browser integration test: requires Playwright and Chromium.
   Run locally with node tests/browser.test.cjs while the local web server is running. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:1050},acceptDownloads:true});
  const errors=[];const external=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8768/')&&!r.url().startsWith('blob:'))external.push(r.url());});
  await page.goto('http://127.0.0.1:8768/');
  await page.waitForSelector('#report:not([hidden])');
  assert.equal(await page.locator('#records').textContent(),'20');
  assert.equal(await page.locator('#failures').textContent(),'10');
  assert.equal(await page.locator('#affected').textContent(),'9');
  if(process.env.SCREENSHOT_PATH)await page.screenshot({path:process.env.SCREENSHOT_PATH,fullPage:true});
  await page.locator('#language').click();
  assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
  if(process.env.SCREENSHOT_AR)await page.screenshot({path:process.env.SCREENSHOT_AR,fullPage:true});
  await page.locator('#language').click();
  await page.locator('#file').setInputFiles({name:'sample.csv',mimeType:'text/csv',buffer:Buffer.from('id,status,amount\n1,Active,10\n2,Closed,\n')});
  await page.waitForFunction(()=>document.querySelector('#field').options.length===3);
  assert.equal(await page.locator('#report').isVisible(),false);
  await page.locator('#field').selectOption('amount');
  await page.locator('#type').selectOption('required');
  await page.locator('#add').click();
  await page.locator('#run').click();
  assert.equal(await page.locator('#score').textContent(),'50%');
  const j=page.waitForEvent('download');await page.locator('#json').click();const dl=await j;
  const output=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));assert.equal(output.totals.failed,1);assert.equal(output.mode,'import');assert(!JSON.stringify(output).includes('Active'));
  const c=page.waitForEvent('download');await page.locator('#csv').click();const cdl=await c;
  assert(fs.readFileSync(await cdl.path(),'utf8').includes('"2"'));
  await page.locator('#type').selectOption('range');await page.locator('#min').fill('0');await page.locator('#max').fill('20');await page.locator('#add').click();await page.locator('#run').click();
  assert.equal(await page.locator('#score').textContent(),'66.7%');
  await page.locator('#rulesList .remove').first().click();assert.equal(await page.locator('#report').isVisible(),false);
  await page.locator('#reset').click();assert(await page.locator('#run').isDisabled());
  await page.locator('#demo').click();await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  if(process.env.SCREENSHOT_MOBILE)await page.screenshot({path:process.env.SCREENSHOT_MOBILE,fullPage:true});
  await page.emulateMedia({media:'print'});assert.equal(await page.locator('.layout').isVisible(),false);assert(await page.locator('#report').isVisible());
  // Error-free execution, no external network calls (a browser favicon 404 is ignored).
  assert.deepEqual(errors.filter(e=>!e.includes('404')),[]);assert.deepEqual(external,[]);
  console.log('Browser integration passed: demo, RTL, custom rules, file import, JSON/CSV, removal, reset, mobile, print, no external requests.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
