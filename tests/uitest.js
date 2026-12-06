/* The interface of 2.10: first launch, NEW CARD, close window, sound switch,
   VIEW switches, projector toggles, glow while playing, footer (version, info,
   download, update notice) and the figures in NUM view. */
const { chromium } = require('playwright');
const H = require('./helpers');
const F = H.F;
let pass=0, fail=0;
const ok=(n,c,d='')=>{ c?pass++:fail++; console.log((c?'  ok  ':'  FAIL'), n, c?'':d); };
const count = p => p.$$eval('.grid > .card', n=>n.length);
const box = (p, sel) => p.evaluate(s=>{ const e=document.querySelector(s); if(!e) return null;
  const r=e.getBoundingClientRect(); return {x:r.x,y:r.y,w:r.width,h:r.height}; }, sel);

(async()=>{
  const b = await chromium.launch();
  const errs=[];
  const page = async (vp={width:1440,height:900}) => {
    const c = await b.newContext({viewport:vp});
    const p = await c.newPage(); p.on('pageerror',e=>errs.push(String(e)));
    /* no network in tests: GitHub answers what each test says */
    await c.route('https://raw.githubusercontent.com/**', r=>r.fulfill({status:404, body:''}));
    return [c,p];
  };

  // ---- first launch: no card, NEW CARD open ----
  { const [c,p] = await page();
    await p.goto(F); await p.waitForTimeout(900);
    ok('first launch shows no card', await count(p)===0);
    ok('  the NEW CARD window opens by itself',
       await p.evaluate(()=>document.getElementById('cardPicker').classList.contains('open')));
    ok('  the empty state invites to add a card',
       await p.evaluate(()=>getComputedStyle(document.getElementById('emptyState')).display!=='none'));
    // several kinds at once
    for(const t of ['clock','chrono','media'])
      await p.click('#cpList input[data-type="'+t+'"] ~ .sw-track');
    ok('  the Add button counts the cards', /3/.test(await p.textContent('#cpOk')));
    await p.click('#cpOk'); await p.waitForTimeout(600);
    ok('  three cards added at once', await count(p)===3);
    ok('  the empty state is gone', await p.evaluate(()=>getComputedStyle(document.getElementById('emptyState')).display==='none'));
    await p.reload(); await p.waitForTimeout(900);
    ok('  the cards are kept after a reload', await count(p)===3);
    ok('  and the NEW CARD window stays closed',
       await p.evaluate(()=>!document.getElementById('cardPicker').classList.contains('open')));
    await c.close(); }

  // ---- a CUSTOM shape smaller than the sample cards of the page is kept ----
  { const [c4,p4] = await page();
    await H.open(p4, F, [{type:'clock'},{type:'timer'},{type:'chrono'}]); await p4.waitForTimeout(800);
    await H.setGrid(p4, 3, 1); await p4.waitForTimeout(300);
    await p4.reload(); await p4.waitForTimeout(900);
    const sh = await p4.evaluate(()=>window._topGridMode()+' '+window._topGridShape());
    ok('a custom 3 × 1 with 3 cards survives a reload', sh==='custom 3 × 1', sh);
    await c4.close(); }

  const [c,p] = await page();
  await H.open(p); await p.waitForTimeout(1000);

  // ---- header ----
  ok('no tagline in the header', !(await p.textContent('.topbar')).includes('LIVE EVENT TIME CONTROL'));
  ok('no STAY AWAKE button', await p.$('#wakeBtn')===null);
  ok('date and time in the header', /\d{2}:\d{2}/.test(await p.textContent('#hcTime')) &&
     (await p.textContent('#hcDate')).trim().length>3);

  // ---- sound switch: volume shows only when on, nothing moves ----
  const icons = () => p.evaluate(()=>['#fsBtn','#screenBtn','.topbar .logo'].map(s=>{
      const r=document.querySelector(s).getBoundingClientRect(); return Math.round(r.x);}).join(','));
  const before = await icons();
  ok('sound on: volume visible', await p.evaluate(()=>getComputedStyle(document.getElementById('volWrap')).visibility==='visible'));
  await p.click('.hdr-sound .sw-track'); await p.waitForTimeout(200);
  ok('sound off: volume hidden', await p.evaluate(()=>getComputedStyle(document.getElementById('volWrap')).visibility==='hidden'));
  ok('  soundOn() is false', await p.evaluate(()=>soundOn()===false));
  ok('  the header icons did not move', await icons()===before, before+' vs '+await icons());
  await p.reload(); await p.waitForTimeout(800);
  ok('  sound off is kept after a reload', await p.evaluate(()=>soundOn()===false));
  await p.click('.hdr-sound .sw-track'); await p.waitForTimeout(150);
  ok('  and back on', await p.evaluate(()=>soundOn()===true));

  // ---- card header ----
  ok('every card has a projector toggle', await p.evaluate(()=>
     [...document.querySelectorAll('.grid > .card')].every(c=>c.querySelector('.projbtn'))));
  ok('no EDIT, maximize or per-card sound button', await p.evaluate(()=>
     !document.querySelector('.grid .editbtn, .grid .maxbtn, .grid .sound-sw')));
  ok('every card has a VIEW switch', await p.evaluate(()=>
     [...document.querySelectorAll('.grid > .card')].every(c=>c.querySelector('.viewsw'))));
  ok('the card names are not covered by the figures', await p.evaluate(()=>
     [...document.querySelectorAll('.grid .t-name, .grid .c-name')].every(n=>{ const r=n.getBoundingClientRect();
        return n.contains(document.elementFromPoint(r.x+r.width/2, r.y+r.height/2)); })));
  await H.edit(p, '#chronoCard');
  ok('clicking the name opens the edit window', await p.evaluate(()=>!!document.querySelector('.modal-overlay.open')));
  await p.keyboard.press('Escape'); await p.evaluate(()=>document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open')));

  // ---- close window ----
  await p.click('#chronoCard .closebtn');
  ok('close asks in TOP!\'s own window', await p.evaluate(()=>document.getElementById('closeModal').classList.contains('open')));
  await p.click('#cfCancel'); await p.waitForTimeout(200);
  ok('  Cancel keeps the card', await count(p)===4);
  await H.closeCard(p, '#chronoCard'); await p.waitForTimeout(400);
  ok('  Close removes it', await count(p)===3 && !(await p.$('.grid > #chronoCard')));
  await H.addCards(p, ['chrono']);              // one stopwatch: name and colour first
  await p.waitForSelector('#timerModal.open'); await p.click('#tmOk'); await p.waitForTimeout(500);
  ok('  a single stopwatch asks for its name first', await count(p)===4);

  // ---- VIEW switches, kept after a reload ----
  await H.view(p,'#clockCard','num'); await H.view(p,'#mediaCard','dial'); await H.view(p,'#timerCard','dial');
  await p.waitForTimeout(400);
  await p.reload(); await p.waitForTimeout(900);
  const modes = await p.evaluate(()=>['#clockCard','#mediaCard','#timerCard'].map(s=>document.querySelector(s).classList.contains('dialmode')));
  ok('VIEW choices kept after a reload (clock NUM, media DIAL, timer DIAL)', JSON.stringify(modes)==='[false,true,true]', JSON.stringify(modes));
  await H.view(p,'#timerCard','num'); await H.view(p,'#mediaCard','num');
  await p.waitForTimeout(300);

  // ---- glow only while playing ----
  const playing = s => p.evaluate(s=>document.querySelector(s).classList.contains('playing'), s);
  ok('no glow while stopped', !(await playing('#timerCard')) && !(await playing('#chronoCard')) && !(await playing('#mediaCard')));
  await p.click('#timerCard .btns .btn.go'); await p.click('#chronoCard .btns .btn.go'); await p.waitForTimeout(400);
  ok('  timer and stopwatch glow while running', await playing('#timerCard') && await playing('#chronoCard'));
  // a breath, not a blink: the glow passes through in-between values
  const steps = await p.evaluate(()=>{
    const a=document.querySelector('#timerCard').getAnimations().find(x=>x.animationName==='cardBreath');
    const d=a.effect.getTiming().duration, out=[];
    a.pause();
    for(let i=0;i<=8;i++){ a.currentTime=d*i/16;
      /* blur radius of the second shadow, the outer glow */
      const sh=[...getComputedStyle(document.querySelector('#timerCard')).boxShadow
                 .matchAll(/\)\s+(?:inset\s+)?(-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px/g)];
      out.push(sh[1] ? parseFloat(sh[1][3]) : 0); }
    a.play(); return out; });
  ok('  the glow breathes smoothly ('+steps.map(v=>Math.round(v)).join(' ')+')',
     new Set(steps.map(v=>Math.round(v))).size>=6 && steps.every((v,i)=>!i || v>=steps[i-1]-0.01), steps.join(','));
  await p.click('#timerCard .btns .btn.pause'); await p.click('#chronoCard .btns .btn.pause'); await p.waitForTimeout(300);
  ok('  the glow stops on pause', !(await playing('#timerCard')) && !(await playing('#chronoCard')));
  await p.click('#timerCard .btns .btn.stop'); await p.click('#chronoCard .btns .btn.stop');

  // ---- the timer the keyboard acts on carries a FOCUS badge ----
  ok('the selected timer shows FOCUS', await p.evaluate(()=>{
     const b=document.querySelector('#timerCard .t-focus');
     return !!b && b.textContent.trim().toUpperCase()==='FOCUS' && b.getBoundingClientRect().width>0; }));

  // ---- START / RESET the same on every card ----
  const btnSizes = await p.evaluate(()=>[...document.querySelectorAll('.grid .btns .btn.go')]
     .map(b=>{const r=b.getBoundingClientRect(); return Math.round(r.height)+'/'+getComputedStyle(b).fontSize;}));
  ok('START is the same size on every card', new Set(btnSizes).size===1, btnSizes.join(' '));

  // ---- NUM figures fill the card width ----
  for(const id of ['#clockCard','#chronoCard']){
    const f = await p.evaluate(id=>{ const c=document.querySelector(id), e=c.querySelector('#clockNum, .flat-view .readout');
      const cs=getComputedStyle(c), inner=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      const r=e.getBoundingClientRect(), cr=c.getBoundingClientRect();
      const w=(()=>{const g=document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect().width;})();
      return {use:+(w/inner).toFixed(2), fits:r.right<=cr.right+1 && r.bottom<=cr.bottom+1}; }, id);
    ok('NUM figures fill '+id+' ('+f.use+' of its width)', f.use>0.8 && f.fits, JSON.stringify(f));
  }

  // ---- the timer figures never jump while the card grows taller ----
  { const [c2,p2] = await page({width:1200,height:1400});
    await H.open(p2, F, [{type:'timer'}]); await p2.waitForTimeout(900);
    const sizes=[];
    for(let h=520; h<=1400; h+=20){
      await p2.setViewportSize({width:1200, height:h});
      await p2.waitForTimeout(80);
      sizes.push(await p2.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('#timerCard .flat-view .readout')).fontSize)));
    }
    const drops = sizes.filter((s,i)=>i && s < sizes[i-1]-0.5).length;
    ok('timer figures only grow with the card height ('+sizes[0]+' → '+sizes[sizes.length-1]+' px)', drops===0 && sizes[sizes.length-1]>sizes[0], sizes.join(','));
    await c2.close(); }

  // ---- projector: only the cards switched on ----
  await p.click('#clockCard .projbtn'); await p.waitForTimeout(200);
  ok('projector toggle switches off', await p.evaluate(()=>document.querySelector('#clockCard').dataset.proj==='0'));
  const [s] = await Promise.all([ c.waitForEvent('page'), p.click('#screenBtn') ]);
  s.on('pageerror',e=>errs.push('SCREEN '+e));
  await s.waitForLoadState(); await s.waitForTimeout(1600);
  const onScreen = await s.evaluate(()=>[...document.querySelectorAll('.grid > .card')].map(c=>c.dataset.type).sort().join(','));
  ok('  the projector leaves that card out', !onScreen.includes('clock') && onScreen.includes('timer'), onScreen);
  await p.click('#clockCard .projbtn'); await p.waitForTimeout(1200);
  ok('  switching it back on brings it back', (await s.evaluate(()=>[...document.querySelectorAll('.grid > .card')].map(c=>c.dataset.type))).includes('clock'));
  await s.close();

  // ---- MESSAGE card ----
  await H.addCards(p, ['message']);
  await p.waitForSelector('#timerModal.open');
  ok('a single message asks for its name first', (await p.textContent('#tmTitle')).trim()==='New message');
  await p.fill('#tmName','STAGE'); await p.click('.tm-sw[data-c="#ffb000"]'); await p.click('#tmOk');
  await p.waitForTimeout(500);
  const msel = '.grid > .card[data-type="message"]';
  ok('  the message card is added, empty', await p.evaluate(s=>{ const c=document.querySelector(s);
     return !!c && c.querySelector('.c-name').textContent==='STAGE' && c.querySelector('.msg-text').textContent===''; }, msel));
  ok('  Show is off while the field is empty', await p.evaluate(s=>document.querySelector(s+' .msg-send').disabled, msel));
  await p.fill(msel+' .msg-input','WRAP UP'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  const mt = await p.evaluate(s=>{ const c=document.querySelector(s), t=c.querySelector('.msg-text'), v=c.querySelector('.msg-view');
     const r=t.getBoundingClientRect(), vr=v.getBoundingClientRect();
     return {txt:t.textContent, fs:parseFloat(getComputedStyle(t).fontSize), fits:r.width<=vr.width+1 && r.height<=vr.height+1,
             fill:Math.max(r.width/vr.width, r.height/vr.height), btn:c.querySelector('.msg-send').textContent,
             field:c.querySelector('.msg-input').value}; }, msel);
  ok('  Enter shows the message, as large as the card allows ('+mt.fs+' px)',
     mt.txt==='WRAP UP' && mt.fits && mt.fill>0.85 && mt.field==='', JSON.stringify(mt));
  ok('  the button then offers Clear', mt.btn==='Clear');
  await p.fill(msel+' .msg-input','INTERMISSION'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  ok('  a word is never cut in two', await p.evaluate(s=>{ const t=document.querySelector(s+' .msg-text');
     return t.offsetHeight < parseFloat(getComputedStyle(t).fontSize)*1.5; }, msel));
  await p.fill(msel+' .msg-input','WRAP UP'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  await p.click(msel+' .msg-blink .sw-track'); await p.waitForTimeout(200);
  ok('  BLINK makes it blink', await p.evaluate(s=>{ const t=document.querySelector(s+' .msg-text');
     return document.querySelector(s).classList.contains('blink') && getComputedStyle(t).animationName==='msgBlink'; }, msel));
  ok('  no glow on a message', !(await p.evaluate(s=>document.querySelector(s).classList.contains('playing'), msel)));
  await p.reload(); await p.waitForTimeout(900);
  ok('  message, blink, name and colour kept after a reload', await p.evaluate(s=>{ const c=document.querySelector(s);
     return c.querySelector('.msg-text').textContent==='WRAP UP' && c.classList.contains('blink') &&
            c.querySelector('.c-name').textContent==='STAGE' && c.style.getPropertyValue('--tcol')==='#ffb000'; }, msel));
  { const [s2] = await Promise.all([ c.waitForEvent('page'), p.click('#screenBtn') ]);
    s2.on('pageerror',e=>errs.push('SCREEN '+e));
    await s2.waitForLoadState(); await s2.waitForTimeout(1500);
    const seen = await s2.evaluate(s=>{ const c=document.querySelector(s); if(!c) return null;
       const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
       return {txt:c.querySelector('.msg-text').textContent, blink:c.classList.contains('blink'), field:vis(c.querySelector('.msg-ctrl'))}; }, msel);
    ok('  the projector shows the message, blinking, without the field',
       seen && seen.txt==='WRAP UP' && seen.blink && !seen.field, JSON.stringify(seen));
    await p.fill(msel+' .msg-input','2 MIN'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
    ok('  a new message reaches the projector', (await s2.evaluate(s=>document.querySelector(s+' .msg-text').textContent, msel))==='2 MIN');
    await p.click(msel+' .msg-send'); await p.waitForTimeout(800);
    ok('  Clear empties both', await p.evaluate(s=>document.querySelector(s+' .msg-text').textContent, msel)==='' &&
       (await s2.evaluate(s=>document.querySelector(s+' .msg-text').textContent, msel))==='');
    await s2.close(); }
  await H.closeCard(p, msel); await p.waitForTimeout(300);

  // ---- footer ----
  const ver = await p.evaluate(()=>APP_VERSION);
  ok('version in the footer', (await p.textContent('#appVersion')).trim()==='v'+ver);
  const fb = await box(p,'.appfoot'), vb = await box(p,'#appVersion'), ib = await box(p,'#shortcutsBtn');
  ok('  version on the left, info on the right', vb.x < fb.w/4 && ib.x > fb.w*3/4);
  const grid = await box(p,'.grid');
  ok('  the info button sits below the cards', ib.y >= grid.y+grid.h-1, JSON.stringify({ib,grid}));
  await p.click('#shortcutsBtn');
  ok('info window shows the version and the source', await p.evaluate(v=>{
     const m=document.getElementById('shortcutsModal'); return m.classList.contains('open') &&
       m.textContent.includes('v'+v) && !!m.querySelector('a[href*="github.com/noar-justedit/top"]'); }, ver));
  await p.click('#closeShortcuts');
  ok('no download button in a copy opened from the disk', await p.$('#dlBtn')===null);

  // ---- update notice ----
  const upd = async (answer, seen) => {
    const [c3,p3] = await page();
    await c3.unroute('https://raw.githubusercontent.com/**');
    await c3.route('https://raw.githubusercontent.com/**', r=>r.fulfill({status:200, contentType:'application/json',
       body: JSON.stringify({version:answer, repo:'https://github.com/noar-justedit/top'})}));
    await H.open(p3); if(seen) await p3.evaluate(v=>localStorage.setItem('topUpdateSeen', v), seen);
    await p3.reload(); await p3.waitForTimeout(900);
    return [c3,p3];
  };
  const shown = p3 => p3.evaluate(()=>!document.getElementById('updNote').hidden);
  { const [c3,p3] = await upd('99.0.0');
    ok('newer version on GitHub: the notice shows', await shown(p3));
    ok('  with a link to the Releases', await p3.evaluate(()=>!!document.querySelector('#updNote a[href*="/releases/latest"]')));
    await p3.click('#updNote .upd-x'); await p3.reload(); await p3.waitForTimeout(900);
    ok('  closed, it stays hidden for that version', !(await shown(p3)));
    await c3.close(); }
  { const [c3,p3] = await upd('99.0.1', '99.0.0');
    ok('  the next version shows again', await shown(p3)); await c3.close(); }
  { const [c3,p3] = await upd(ver);
    ok('same version on GitHub: no notice', !(await shown(p3))); await c3.close(); }
  { const [c3,p3] = await upd('1.0.0');
    ok('older version on GitHub: no notice', !(await shown(p3))); await c3.close(); }
  ok('GitHub unreachable: no notice', await p.evaluate(()=>document.getElementById('updNote').hidden));

  ok('no JS error anywhere', errs.length===0, errs.join(' | '));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail?1:0);
})();
