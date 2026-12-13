(() => {
  'use strict';
  // Presentation only. Original nodes, commands and saved state are never replaced.
  const app = document.querySelector('#app');
  if (!app) return;
  const selectors = '.hero-type .start-actions, .r122-front .r122-options';
  const copy = {
    new: '揀選年代與人物，展開一段新生涯',
    continue: '從上次記錄繼續行旅',
    offer125: '先聽攤主一席話，再決定怎樣回應',
    trade: '先看貨品、庫存與牌價',
    routes: '查沿途行情，安排下一趟商路',
    terms: '查商會規則和時令可學的本事',
    'resume-camp123': '回到上次暫停的位置'
  };
  function dress(menu) {
    const main = menu.matches('.start-actions');
    menu.dataset.duhuo = main ? 'cover' : 'answers';
    for (const btn of menu.querySelectorAll(':scope > button[data-action]')) {
      if (btn.hasAttribute('data-duhuo-choice')) continue;
      const id = main ? btn.dataset.action : btn.dataset.id;
      btn.dataset.duhuoChoice = ['back','leave'].includes(id) ? 'return' : 'action';
      const intro = main && (id === 'new' || id === 'continue');
      const hint = (intro || (!main && btn.dataset.action === 'r122-choice')) && copy[id];
      if (!hint) continue;
      const sub = document.createElement('small');
      sub.className = 'duhuo-intent';
      sub.textContent = hint;
      if (intro) btn.append(sub);
      else btn.querySelector(':scope > span')?.append(sub);
    }
  }
  app.querySelectorAll(selectors).forEach(dress);
  new MutationObserver(records => {
    const menus = new Set();
    for (const {target, addedNodes} of records) {
      if (target instanceof Element && target.matches(selectors)) menus.add(target);
      for (const node of addedNodes) if (node instanceof Element) {
        if (node.matches(selectors)) menus.add(node);
        for (const nav of node.querySelectorAll(selectors)) menus.add(nav);
      }
    }
    for (const menu of menus) if (menu.isConnected) dress(menu);
  }).observe(app, {childList:true, subtree:true});
})();
