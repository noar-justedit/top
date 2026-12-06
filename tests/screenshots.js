/* Regenerates the pictures in screenshots/ (npm run shots): one per kind of
   card, in a state that shows what it does, and the screen projector.
   OBS is not connected here: the OBS Media card is given what it would show
   while a media plays, through the same entry point the projector uses. */
const { chromium } = require('playwright');
const path = require('path');
const fs   = require('fs');
const H    = require('./helpers');
const OUT  = path.resolve(__dirname, '..', 'screenshots');
fs.mkdirSync(OUT, {recursive:true});

/* the "connected" icon, read from the app itself */
const ICO_ON = fs.readFileSync(H.F.replace('file://',''), 'utf8').match(/const M_ICO_ON\s*=\s*'([^']*)'/)[1];

/* what OBS shows: 2 min 37 s played, 1 min 23 s left */
async function fakeMedia(p){
  await p.evaluate(ICO_ON=>{
    const ring = document.getElementById('mRing');
    const C = parseFloat(getComputedStyle(ring).strokeDasharray) || 1;
    document.getElementById('mWsSettings').classList.remove('open');
    const dot = document.getElementById('mConnDot'); dot.classList.remove('off'); dot.classList.add('on');
    dot.innerHTML = ICO_ON;
    window._topMediaApply({
      dg:'00:01:23', sb:'PLATEAU PRINCIPAL', cap:'Remaining', off:(C*(1-83/240)).toFixed(1),
      col:'var(--green)', cls:'dial-view tdial s-green', stby:false,
      nm:'Generique_ouverture.mov', nmc:'np-val np-live', sc:'PLATEAU PRINCIPAL',
      el:'00:02:37', rm:'00:01:23', rms:false, rmc:'var(--green)', bar:'65%'});
    const bar = document.getElementById('mPbarFill');
    bar.style.background = 'var(--green)'; bar.style.boxShadow = '0 0 10px #19e36b88';
    setPlaying(document.getElementById('mediaCard'), true);
  }, ICO_ON);
}
async function startTimer(p, name, m, s){
  await p.evaluate(([name,m,s])=>{
    const t = TIMERS.find(x=>x.name===name) || TIMERS[0];
    t.el.inM.value=m; t.el.inS.value=s; t.el.inS.dispatchEvent(new Event('change')); t.toggle();
  }, [name,m,s]);
}
async function startChrono(p, ms){
  await p.evaluate(ms=>{ const c=CHRONOS[0]; c.acc=ms; c.toggle(); }, ms);
}
async function showMessage(p, txt){
  await p.fill('.grid > .card[data-type="message"] .msg-input', txt);
  await p.press('.grid > .card[data-type="message"] .msg-input', 'Enter');
}

(async()=>{
  const b = await chromium.launch();
  const shot = async (file, cards, prep) => {
    const c = await b.newContext({viewport:{width:1280,height:760}, deviceScaleFactor:1});
    const p = await c.newPage();
    await H.open(p, H.F, cards); await p.waitForTimeout(1000);
    await prep(p); await p.mouse.move(0, 0); await p.waitForTimeout(1600);
    await p.locator('.grid > .card').first().screenshot({path: path.join(OUT, file)});
    await c.close();
  };

  await shot('card-clock.png',   [{type:'clock'}], async()=>{});
  await shot('card-timer.png',   [{type:'timer', name:'Keynote', color:'#00c2ff', dur:1320000}],
             p => startTimer(p, 'Keynote', 18, 42));
  await shot('card-stopwatch.png', [{type:'chrono', name:'Q&A', color:'#ffb000'}],
             p => startChrono(p, 754000));
  await shot('card-obs-media.png', [{type:'media'}], fakeMedia);
  await shot('card-message.png', [{type:'message', name:'Stage', color:'#ffb000'}],
             p => showMessage(p, 'WRAP UP, 2 MIN LEFT'));

  /* the screen projector: the whole grid on another display, no controls */
  const c = await b.newContext({viewport:{width:1920,height:1080}, deviceScaleFactor:1});
  const p = await c.newPage();
  await H.open(p, H.F, [{type:'clock'},
                        {type:'timer', name:'Keynote', color:'#00c2ff', dur:1320000},
                        {type:'chrono', name:'Q&A', color:'#ffb000'},
                        {type:'media'},
                        {type:'message', name:'Stage', color:'#ffb000'}]);
  await p.waitForTimeout(1000);
  await startTimer(p, 'Keynote', 18, 42); await startChrono(p, 754000);
  await fakeMedia(p); await showMessage(p, 'WRAP UP');
  const [s] = await Promise.all([ c.waitForEvent('page'), p.click('#screenBtn') ]);
  await s.waitForLoadState(); await s.setViewportSize({width:1920, height:1080});
  await s.waitForTimeout(2600);
  await s.evaluate(()=>{ const f=document.querySelector('.sc-fs'); if(f) f.remove(); });
  await s.screenshot({path: path.join(OUT, 'screen-projector.png')});
  await b.close();
})();
