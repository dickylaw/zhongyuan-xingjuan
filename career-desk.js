/* View-only rearrangement. Keep the game's original buttons, validators and saves. */
(() => {
 const dialogs=document.getElementById('dialogs');
 if(!dialogs)return;
 const groups = [
  ['存','手記與備份',['save-now75','export','import','backup47-open','volumes-v19','legacy-start-v19']],
  ['調','畫面與聲音',['input47-settings','sound']],
  ['行','隨身整備',['gear43-open','medicine45-open']],
  ['閱','指南與版本',['help','credits48','diagnostics49']],
 ];
 function el(tag,cls,parent,text) {const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;parent.append(n);return n;}
 function update() {
  const d=dialogs.querySelector('.dialog[aria-label="系統與存檔"]');
  if (!d || d.dataset.careerDesk) return;
  const old=d.querySelector('.system-grid'),head=d.querySelector('.dialog-title');
  if (!old||!head)return;
  const active=d.contains(document.activeElement)?document.activeElement:null;
  const candidates=[...old.querySelectorAll('button[data-action]'),...d.querySelectorAll(':scope > button[data-action]')];
  const drawer=document.createElement('div');
  drawer.className='career145-system';
  old.before(drawer);
  for(const [mark,title,actions] of groups){
   const used=actions.map(a=>candidates.find(x=>x.dataset.action===a)).filter(Boolean);
   if(!used.length)continue;
   const block=el('section','career145-group',drawer);
   const h=el('h3','',block);el('i','',h,mark).setAttribute('aria-hidden','true');el('span','',h,title);
   const rail=el('div','career145-actions',block);
   for(const b of used)rail.append(b);
  }
  // The native save status and full sound controls stay intact and visible.
  if(!old.querySelector('button'))old.remove();
  const back=candidates.find(x=>x.dataset.action==='to-title');
  if(back)el('footer','career145-end',d).append(back);
  d.dataset.careerDesk='system';
  if(active&&active.isConnected&&active!==document.activeElement)active.focus({preventScroll:true});
 }
 const watch=new MutationObserver(update);
 watch.observe(dialogs,{childList:true,subtree:true});
 update();
})();
