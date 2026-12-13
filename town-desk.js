(() => {
 'use strict';
 const app=document.querySelector('#app');
 if(!app)return;
 const intent={office:'接差、呈報與查局勢',market:'買賣、報價與商路',inn:'歇腳、投宿與消息',forge:'選料、鍛造與鍛材',duel:'切磋與請教武藝',people:'拜訪與街坊見聞',camp:'軍務、出陣與續戰',home:'閱卷與整理行囊'};
 const selector='.t64-town[data-town-v10]';
 function mount(town){
  if(town.hasAttribute('data-town-desk'))return;
  const board=town.querySelector('.t64-board'); if(!board)return;
  town.dataset.townDesk='true';
  const head=document.createElement('header');head.className='town143-head';head.textContent='城內要去哪裏？';
  board.prepend(head);
  const people=[...board.querySelectorAll('.t64-guests button')];
  if(people.length){
   const row=document.createElement('div');row.className='town143-guests';
   const text=document.createElement('span');text.textContent='在場人物';
   row.append(text,...people);
   for(const original of board.querySelectorAll('.t64-guests'))original.remove();
   board.append(row);
  }
  for(const b of board.querySelectorAll('button[data-action=facility]')){
   const msg=intent[b.dataset.id];if(!msg)continue;
   const icon=b.querySelector('.t64-signglyph');
   const label=b.querySelector('strong');
   if(!label)continue;
   const wrap=document.createElement('span');wrap.className='town143-shop';
   const sub=document.createElement('small');
   sub.textContent=b.getAttribute('aria-disabled')==='true'?'戒嚴 · 不可進入':msg;
   b.insertBefore(wrap,label);wrap.append(label,sub);
   if(icon)b.prepend(icon);
  }
 }
 new MutationObserver(records=>{
  for(const {addedNodes} of records)for(const node of addedNodes)if(node instanceof Element){
   if(node.matches(selector))mount(node);else node.querySelectorAll(selector).forEach(mount);
  }
 }).observe(app,{childList:true,subtree:true});
 app.querySelectorAll(selector).forEach(mount);
})();
