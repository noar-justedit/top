/* Shared steps for the test suites: the interface actions a user takes,
   written once so a change of interface is fixed in one place. */
const path = require('path');
const F = 'file://' + path.resolve(__dirname, '..', 'index.html');
const DEFAULT = [{type:'clock'},{type:'timer'},{type:'chrono'},{type:'media'}];

module.exports = {
  F, DEFAULT,
  /* A new user starts with an empty grid: put the usual four cards in the
     browser's storage first, then open the page (url may carry a query). */
  async open(p, url = F, cards = DEFAULT){
    await p.goto(F);
    await p.evaluate(c => localStorage.setItem('topCards', JSON.stringify(c)), cards);
    await p.goto(url);
  },
  /* the single-card second screen has no button any more; its URL still works
     and the control window can still open it */
  async cardScreen(c, p, sel){
    const [w] = await Promise.all([
      c.waitForEvent('page'),
      p.evaluate(s => window._topToggleScreen(document.querySelector(s)), sel)
    ]);
    return w;
  },
  async toggleCardScreen(p, sel){
    await p.evaluate(s => window._topToggleScreen(document.querySelector(s)), sel);
  },
  /* VIEW switch of a card: 'dial' or 'num' */
  async view(p, sel, v){ await p.click(sel + ' .viewsw button[data-v="' + v + '"]'); },
  /* clicking the name of a timer or stopwatch opens its edit window */
  async edit(p, sel){ await p.click(sel + ' .t-name, ' + sel + ' .c-name'); },
  /* NEW CARD: switch on the given kinds, then Add */
  async addCards(p, types){
    await p.click('#newCardBtn');
    await p.waitForSelector('#cardPicker.open .cp-opt');
    for(const t of types) await p.click('#cpList input[data-type="' + t + '"] ~ .sw-track');
    await p.click('#cpOk');
  },
  /* CUSTOM grid of cols x rows, with the + / − buttons of the grid panel */
  async setGrid(p, cols, rows){
    await p.click('#gridMode button[data-mode="custom"]');
    await p.waitForSelector('#gridPanel.open');
    for(let i = 0; i < 20; i++){
      const s = await p.evaluate(() => window._topGridShape().split(' × ').map(Number));
      if(s[0] === cols && s[1] === rows) break;
      const id = s[0] < cols ? '#gpColAdd' : s[0] > cols ? '#gpColDel'
               : s[1] < rows ? '#gpRowAdd' : '#gpRowDel';
      await p.click(id);
    }
    await p.keyboard.press('Escape');
  },
  /* close a card through TOP!'s own confirmation */
  async closeCard(p, sel){
    await p.click(sel + ' .closebtn');
    await p.waitForSelector('#closeModal.open');
    await p.click('#cfOk');
  }
};
