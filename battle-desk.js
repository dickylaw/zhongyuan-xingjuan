/* Presentation only; no native button, battle state, or save change. */
(() => {
 const s='dialog.hx-v10-dialog[data-war-map]';
 function install(d){
   if(!d || d.querySelector(':scope > button.battle146-dossier'))return;
   const button=document.createElement('button');
   button.type='button';
   button.className='battle146-dossier';
   button.textContent='陣中軍簿';
   button.setAttribute('aria-expanded', d.dataset.battle146Dossier==='open'?'true':'false');
   button.addEventListener('click',()=>{
     const open=d.dataset.battle146Dossier!=='open';
     d.dataset.battle146Dossier=open?'open':'closed';
     button.setAttribute('aria-expanded',String(open));
   });
   d.append(button);
 }
 const area=document.body;
 if(!area)return;
 new MutationObserver(batch=>{
  for(const change of batch){
   if(change.type==='attributes')install(change.target.matches?.(s)?change.target:null);
   else{
    const parent=change.target.closest?.(s);
    if(parent)install(parent);
    for(const node of change.addedNodes)
     if(node.nodeType===1)install(node.matches?.(s)?node:node.querySelector?.(s));
   }
  }
 }).observe(area,{attributes:true,attributeFilter:['data-war-map'],childList:true,subtree:true});
 area.querySelectorAll(s).forEach(install);
})();
