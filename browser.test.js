const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:2,hasTouch:true});
const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
await page.goto('http://127.0.0.1:8765/');await page.getByRole('button',{name:'Prøv med eksempeldata'}).click();
await page.getByText('Kaffe',{exact:true}).first().waitFor();
await page.screenshot({path:'/tmp/codex-home.png',fullPage:true});
const coffee=page.locator('article.card').filter({has:page.getByRole('heading',{name:'Kaffe',exact:true})});
const old=Number((await coffee.locator('.big').innerText()).replace(/\s/g,'').replace(',','.'));await coffee.getByRole('button',{name:'+1',exact:true}).click();
assert.equal(Number((await coffee.locator('.big').innerText()).replace(/\s/g,'').replace(',','.')),old+1);
await page.reload();await coffee.waitFor();assert.equal(Number((await coffee.locator('.big').innerText()).replace(/\s/g,'').replace(',','.')),old+1);
await page.locator('.bottom').getByRole('button',{name:'Trackere'}).click();await page.getByRole('button',{name:'+ Ny'}).click();await page.locator('#tracker-form input[name=name]').fill('Test kombinert');
await page.locator('#tracker-form input[name=features][value=countup]').check();await page.locator('#tracker-form input[name=features][value=countdown]').check();await page.locator('#tracker-form select[name=countdownMode]').selectOption('interval');await page.locator('#tracker-form input[name=interval]').fill('14');await page.locator('#tracker-form button[type=submit]').click();
await page.getByRole('heading',{name:'Test kombinert',exact:true}).waitFor();
await page.locator('article.card').filter({has:page.getByRole('heading',{name:'Test kombinert',exact:true})}).getByRole('button',{name:'+1',exact:true}).click();
await page.locator('.bottom').getByRole('button',{name:'Historikk'}).click();await page.getByText('Test kombinert',{exact:true}).first().waitFor();
await page.getByRole('button',{name:'Kalender',exact:true}).click();await page.locator('.calendar').waitFor();
await page.locator('.bottom').getByRole('button',{name:'Analyse'}).click();await page.locator('[data-change=analysis-tracker]').selectOption({label:'Test kombinert'});await page.getByRole('button',{name:'7 dager'}).click();await page.getByText('Vis gjennomsnittslinje').waitFor();await page.screenshot({path:'/tmp/codex-analysis.png',fullPage:true});
await page.locator('.bottom').getByRole('button',{name:'Trackere'}).click();await page.getByRole('button',{name:'Samlinger',exact:true}).click();await page.getByRole('button',{name:'+ Ny'}).click();await page.locator('#group-form input[name=name]').fill('Testgruppe');const tcheck=page.locator('#group-form label.check').filter({hasText:'Test kombinert'}).locator('input');await tcheck.check();await page.locator('#group-form button[type=submit]').click();await page.getByRole('heading',{name:'Testgruppe'}).waitFor();await page.getByRole('heading',{name:'Test kombinert'}).waitFor();
await page.locator('.bottom').getByRole('button',{name:'Mer'}).click();const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Eksporter JSON'}).click();const download=await downloadPromise;await download.saveAs('/tmp/codex-backup.json');
const backup=require('/tmp/codex-backup.json');assert(backup.trackers.find(t=>t.name==='Test kombinert'));assert(backup.groups.find(t=>t.name==='Testgruppe'));assert.equal(errors.length,0,errors.join('\n'));
for(const name of ['Oversikt','Trackere','Historikk','Analyse','Mer']){await page.locator('.bottom').getByRole('button',{name}).click();const over=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);assert.equal(over,false,'Horisontal overflow '+name)}
await browser.close();console.log('Mobiltest OK: faner, data, persistering, kombinert tracker, kalender, analyse, samling, eksport, ingen JS-feil eller horisontal overflow.');
})().catch(e=>{console.error(e);process.exit(1)});
