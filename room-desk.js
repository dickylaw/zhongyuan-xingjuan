(() => {
 'use strict';
 // A single reception hierarchy shared by every town facility.
 const app=document.querySelector('#app');
 if(!app)return;
 const direct={
  market:['trade','routes'],inn:['rest','news'],office:['work','news'],
  forge:['make','metal'],duel:['challenge','martial'],people:['meet','house'],home:['house','meet'],camp:['war','orders-camp'],meeting:['meet'],
 };
 const short={
  market:{trade:['買賣貨品','即時牌價、持有量和交割'],routes:['查看行情','商車成本與七城價格']},
  inn:{rest:['歇腳投宿','回復體力或留宿'],news:['打聽消息','旅人風訊與雅集']},
  office:{work:['辦理差事','領取差文或呈報成果'],news:['查看委託與局勢','節令差事及關東消息']},
  forge:{make:['打造器物','選方、備料、掌錘'],metal:['買賣鍛材','查看本地牌價']},
  duel:{challenge:['切磋比試','查看在場對手與挑戰'],martial:['請教武藝','查看可習武藝']},
  camp:{war:['出陣','查看現有戰事'], 'orders-camp':['辦理軍務','查看軍令及可辦事項']},
 };
 const make=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e};
 function dress(front){
  if(front.hasAttribute('data-room-desk')||!['','greeting'].includes(front.dataset.r123??''))return;
  const nav=front.querySelector('.r122-options');if(!nav)return;
  const site=front.dataset.r122Site;
  const buttons=[...nav.querySelectorAll(':scope > button[data-action="r122-choice"]')];
  const leave=buttons.find(b=>b.dataset.id==='leave');if(!leave)return;
  const rank=direct[site]??[];
  const regular=buttons.filter(b=>b!==leave);
  let choices=rank.map(id=>regular.find(b=>b.dataset.id===id)).filter(Boolean);
  if(!choices.length)choices=regular.filter(b=>!b.dataset.id.startsWith('link126:')&&b.dataset.id!=='offer125').slice(0,2);
  // A live invitation remains visible; optional books and peripheral commands move into More.
  const pending=regular.filter(b=>b.dataset.id.startsWith('link126:')||b.dataset.id==='offer125');
  const keep=new Set([...pending,...choices,leave]);
  const extra=[...nav.children].filter(el=>!keep.has(el));
  front.dataset.roomDesk=site||'true';
  nav.prepend(make('div','room143-label','在此可辦'));
  for(const btn of choices){
   nav.insertBefore(btn,leave);
   const copy=short[site]?.[btn.dataset.id], old=btn.querySelector(':scope > span');
   if(copy&&old){
    const pending=old.querySelector('.r122-pending');
    old.replaceChildren(make('b','room143-action',copy[0]),make('small','room143-intent',copy[1]));
    if(pending)old.firstElementChild.append(pending);
   }
  }
  if(extra.length){
   const more=make('details','room143-more'), title=make('summary',null,'更多事務');
   title.append(make('small',null,String(extra.length)+' 項'));
   const group=make('div','room143-secondary');
   group.append(...extra);more.append(title,group);nav.insertBefore(more,leave);
  }
 }
 const sel='.r122-front';
 app.querySelectorAll(sel).forEach(dress);
 new MutationObserver(records=>{
  for(const {addedNodes} of records)for(const node of addedNodes)if(node instanceof Element){
   if(node.matches(sel))dress(node);
   else node.querySelectorAll(sel).forEach(dress);
  }
 }).observe(app,{childList:true,subtree:true});
})();
