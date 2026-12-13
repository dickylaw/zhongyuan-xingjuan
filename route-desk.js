(() => {
 'use strict';
 const app=document.querySelector('#app');
 if(!app)return;
 const selector='.route49-card',modes='button[data-id^="travel:"],button[data-action="journey85-book"]';
 const node=(tag,label,cls)=>{const e=document.createElement(tag);e.textContent=label;if(cls)e.className=cls;return e};
 function dress(card){
  if(card.hasAttribute('data-route-desk'))return;
  const body=card.querySelector('.route49-content');if(!body)return;
  const main=[...body.children];
  const core=main.filter(e=>e.matches('.r2notice,.route-warning-v25,[data-p121-route],[aria-label="官道行旅"],.actions,.route-gates-v25,[data-action=nav][data-id=town]'));
  if(!core.length)return;
  card.dataset.routeDesk='';
  const cap=card.querySelector('.route49-heading .kicker'),onsite=core.some(e=>e.matches('[data-action=nav][data-id=town]'));
  const dest=card.querySelector('.route49-heading h3')?.textContent.trim()||'目的地';
  const origin=app.querySelector('.shell64-here')?.textContent.trim();
  if(cap)cap.textContent=onsite?'目前所在':origin&&origin!==dest?'出行　／　從'+origin+'出發':'選擇出行方式';
  const route=node('section','','route144-ways');route.setAttribute('aria-label',onsite?'入城':'可走路線');
  for(const part of core)route.append(part);
  const actual=[...route.querySelectorAll(modes)],available=actual.filter(b=>!b.disabled&&b.getAttribute('aria-disabled')!=='true');
  let roadEnergy,roadDays;
  for(const button of actual){
   const heading=button.querySelector('b'),detail=button.querySelector('small');
   if(!heading||!detail)continue;
   const first=dest+'・';if(heading.textContent.startsWith(first))heading.textContent=heading.textContent.slice(first.length);
   const m=detail.textContent.match(/^(\d+\s*日)\s*／\s*(\d+\s*錢)\s*／\s*精力\s*(\d+)([。．.]?)(.*)$/);
   if(!m)continue;
   if(button.dataset.id.endsWith(':road')){roadEnergy=Number(m[3]);roadDays=m[1]}
   const row=node('span','','route144-figures');
   row.append(node('span',m[1]),node('span',m[2]),node('span','體力 '+m[3]));
   const copy=m[5].trim().replace('無須應付道路事件。','如遇沿途小事，可照原程趕路，不另耗錢、體力或時間。');detail.replaceChildren(row);
   if(copy)detail.append(node('span',copy,'route144-risk'));
  }
  const status=route.querySelector('.r2notice');
  if(!onsite&&status){
   status.setAttribute('role','note');route.prepend(status);
   if(available.length&&/暫無可/.test(status.textContent))status.textContent='官道封閉。其他仍可走的方式列在下方。';
   if(status.querySelector('span')&&actual.some(b=>b.querySelector('.route144-figures'))){
    for(const n of [...status.childNodes])if(n.nodeType===Node.TEXT_NODE&&n.data.startsWith('官道 '))n.remove();
   }
  }else if(!onsite&&!available.length&&actual.length){
   route.prepend(node('p','目前沒有可出發的方式。各項原因列在下方。','route144-diversion'));
  }else if(actual.some(b=>b.querySelector('b')?.textContent.includes('繞行'))){
   route.prepend(node('p','目前需繞行。下方已按改道後日數、錢和體力報價。','route144-diversion'));
  }
  const trip=route.querySelector('[aria-label="官道行旅"]');
  if(trip){
   const intro=trip.querySelector('.journey85-route-note');
   if(intro)intro.textContent=intro.textContent
    .replace('普通驛道不接奇遇，亦免散車貨損。','普通驛道可略過沿途小事，亦免散車貨損。')
    .replace('普通驛路不接奇遇。','普通驛道可略過沿途小事。');
   for(const choice of trip.querySelectorAll('button[data-action="journey85-book"]')){
    const detail=choice.querySelector('small');
    if(!detail||!Number.isFinite(roadEnergy))continue;
    const source=detail.textContent,days=source.match(/\d+\s*日/)?.[0]||roadDays,price=source.match(/\d+\s*錢/)?.[0];
    if(days&&price){
     const row=node('span','','route144-figures');row.append(node('span',days),node('span',price),node('span','體力 '+roadEnergy));
     detail.replaceChildren(row);
    }
   }
   route.append(trip);
  }
  const tag=route.querySelector('[data-p121-route]');
  if(tag&&/^[春夏秋冬]令[・·]\s*官道\s*\d+\s*日$/.test(tag.textContent.trim()))body.append(tag);
  const draft=node('section','','route144-confirm');draft.hidden=true;draft.setAttribute('aria-label','出發核對');
  const title=node('strong','出發核對'),quote=node('p',''),yes=node('button','確認出發'),no=node('button','返回路線');
  yes.type=no.type='button';
  quote.style.color='#f5e6bd';
  yes.style.cssText='background:#d6b779;color:#182421;border:1px solid #eac78a;';
  no.style.cssText='background:#263f3b;color:#f5e6bd;border:1px solid #80764e;';
  draft.append(title,quote,yes,no);route.append(draft);
  let pending,dispatching=false;
  function reset(){const prev=pending;pending=null;draft.hidden=true;if(prev?.isConnected)prev.focus({preventScroll:true});}
  no.addEventListener('click',reset);
  draft.addEventListener('contextmenu',ev=>{
   if(draft.hidden||!pending)return;
   ev.preventDefault();ev.stopPropagation();reset();
  });
  draft.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();reset()}});
  yes.addEventListener('click',()=>{const go=pending;reset();if(!go?.isConnected||go.disabled)return;dispatching=true;try{go.click()}finally{dispatching=false}});
  card.addEventListener('click',ev=>{
   const choice=ev.target.closest(modes);if(!choice||dispatching||!route.contains(choice)||choice.disabled||choice.getAttribute('aria-disabled')==='true')return;
   ev.preventDefault();ev.stopImmediatePropagation();pending=choice;
   const dest=card.querySelector('.route49-heading h3')?.textContent.trim()||'目的地';
   let label=choice.innerText.replace(/\s+/g,' ').trim();
   const risk=choice.querySelector('.route144-risk')?.textContent.trim();
   if(risk&&label.endsWith(risk))label=label.slice(0,-risk.length).trimEnd()+' · '+risk;
   quote.textContent=dest+'　／　'+label;
   const narrow=window.matchMedia('(max-width: 600px)').matches;
   if(narrow){
    draft.style.gridColumn='1 / -1';
    choice.after(draft);
   }else route.append(draft);
   draft.hidden=false;
   yes.focus({preventScroll:true});
   if(narrow)choice.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
   else draft.scrollIntoView({block:'nearest'});
  },true);
  const secondary=[...body.children];
  if(secondary.length){
   const more=node('details','','route144-details'),heading=node('summary','城內情報、行情及其他');
   const fold=node('div','','route144-extra');fold.append(...secondary);more.append(heading,fold);
   body.append(route,more);
  }else body.append(route);
 }
 new MutationObserver(records=>{
  for(const {addedNodes} of records)for(const n of addedNodes)if(n instanceof Element){
   if(n.matches(selector))dress(n);else n.querySelectorAll(selector).forEach(dress);
  }
 }).observe(app,{childList:true,subtree:true});
 app.querySelectorAll(selector).forEach(dress);
})();
