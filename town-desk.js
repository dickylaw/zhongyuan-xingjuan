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

/* Keep ephemeral status text out of the way of touch controls. */
(() => {
 'use strict';
 const app=document.querySelector('#app'),toast=document.querySelector('#toasts');
 if(!app||!toast)return;
 const narrow=matchMedia('(max-width:600px)'),touch=matchMedia('(pointer:coarse)');
 const obstacles='.t64-board,.shell64-player,.shell64-toolbar,.shell64-tools,.shell64-goal-body:not([hidden]),.map40-mini,.map93-controls,.map-info:not(:empty),.r2token:not([hidden]),.r2dock,.shell64-world-pocket';
 let frame=0;
 function queue(){if(!frame&&narrow.matches&&toast.classList.contains('show'))frame=requestAnimationFrame(place)}
 function place(){
  frame=0;const game=app.querySelector('.game.shell64:is([data-mode=world],[data-mode=town])');
  if(!game||!narrow.matches||!toast.classList.contains('show')||toast.classList.contains('town-receipt31')){
   toast.removeAttribute('data-toast143-docked');return;
  }
  const r=toast.getBoundingClientRect(), view=window.visualViewport;
  if(!r.width||!r.height)return;
  const edge=8, height=view?.height||innerHeight;
  const blocks=[...game.querySelectorAll(obstacles)].map(el=>el.getBoundingClientRect())
    .filter(b=>b.width&&b.height&&b.left<r.right+edge&&b.right>r.left-edge);
  const spots=[...new Set([Math.round(height*.28),...blocks.flatMap(b=>[Math.ceil(b.bottom+edge),Math.floor(b.top-r.height-edge)]),edge])]
    .filter(y=>y>=edge&&y+r.height<=height-edge)
    .sort((x,y)=>Math.abs(x-height*.28)-Math.abs(y-height*.28));
  const y=spots.find(y=>blocks.every(b=>y+r.height<=b.top-edge||y>=b.bottom+edge));
  if(Number.isFinite(y))toast.style.setProperty('--toast143-top',y+'px');
  toast.dataset.toast143Docked=String(Number.isFinite(y));
 }
 const watched=()=>{if(!narrow.matches)toast.removeAttribute('data-toast143-docked');else queue()};
 new MutationObserver(watched).observe(toast,{attributes:true,attributeFilter:['class','hidden'],childList:true,characterData:true,subtree:true});
 new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||r.target.matches('.r2token,.r2dock,.r2intel,.map93-controls,.shell64-goal-body,.game')))queue()})
   .observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','data-mode']});
 narrow.addEventListener('change',watched);window.addEventListener('resize',watched);window.visualViewport?.addEventListener('resize',watched);
 // Old exit captions may use plain text instead of a <kbd>; preserve labels and commands.
 const gameMode='.game.shell64:is([data-mode=world],[data-mode=town])';
 function strip(root){if(!touch.matches)return;
  const buttons=root.matches('button,a')?[root]:root.querySelectorAll('button,a');
  for(const el of buttons)if(el.closest(gameMode))for(const n of el.childNodes)
   if(n.nodeType===Node.TEXT_NODE&&/\s*\[[MIG]\]/.test(n.data))n.data=n.data.replace(/\s*\[[MIG]\]/g,'');
 }
 new MutationObserver(records=>{if(touch.matches)for(const r of records)for(const node of r.addedNodes)if(node instanceof Element)strip(node)})
   .observe(app,{childList:true,subtree:true});
 touch.addEventListener('change',()=>strip(app));
 strip(app);queue();
})();
