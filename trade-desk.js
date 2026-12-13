(() => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sec = (name,wide=false) => `<section class="trade143 ${wide?'trade143-stage':''}" aria-label="${escape(name)}">`;
  const action = (id,label,extra='') => `<button type="button" data-action="r123-room" data-id="${escape(id)}" ${extra}>${label}</button>`;
  const stockIcon={grain:'粟',cloth:'布',salt:'鹽',iron:'鐵',steel:'鋼',meteor:'隕',jade:'玉'};
  
  const phaseLabels={buy:'買入',sell:'賣出'};
  let side='buy';
  function infoFor(view,item){
    const [kind,id]=item.id.split(':');
    const list=kind==='goods'?view?.markets:kind==='forge'?view?.forge?.materials:null;
    return [...(list??[])].find(x=>x.id===id)??{};
  }
  function product(view,item,active){
    const [kind,id]=item.id.split(':'), m=infoFor(view,item);
    const image=Object.hasOwn(stockIcon,id)?`<img src="./art/goods-v09/${id}.webp" alt="" draggable="false">`:`<span aria-hidden="true">特</span>`;
    const one=item.amounts[0];
    const buy=quoteNumber(one?.buy)?.unit??m.buy??m.price;
    const sell=quoteNumber(one?.sell)?.unit;
    const buyLabel=Number.isFinite(buy)?`買價 ${buy} 錢`:kind==='wares'?'本地特產':'核對買價';
    const sellLabel=Number.isFinite(sell)?`賣價 ${sell} 錢`:one?.sell?'核對賣價':'不收購';
    return action(item.id,`<i class="trade143-thumb">${image}</i><span><b>${escape(item.label)}</b><small data-shelf-buy="${escape(buyLabel)}" data-shelf-sell="${escape(sellLabel)}">${escape(side==='sell'?sellLabel:buyLabel)}</small></span>`,`aria-pressed="${active}" class="trade143-item"`);
  }
  function quoteNumber(order){
    const match=/每件\s*([0-9]+)\s*錢[；;，,]\s*共\s*([0-9]+)\s*錢/.exec(order?.description??'');
    return match?{unit:Number(match[1]),total:Number(match[2])}:null;
  }
  function offer(which,order){
    const label=phaseLabels[which], n=quoteNumber(order);
    if(!order) return `<div data-trade-offer="${which}" class="trade143-offer" ${side!==which?'hidden':''}><p>這批貨暫時${which==='buy'?'買不到':'不收購'}。</p></div>`;
    const blocked=order.enabled===false;
    return `<div data-trade-offer="${which}" class="trade143-offer" ${side!==which?'hidden':''}>
      <div class="trade143-grand"><span>${which==='buy'?'應付':'可收'}</span><strong>${n?n.total+' <small>錢</small>':escape(order.description||'請核對牌價')}</strong>${n?`<small>每件 ${n.unit} 錢</small>`:''}</div>
      ${blocked?`<p class="trade143-blocked">${escape(order.reason||'暫時未能交割。')}</p>`:''}
      ${action(order.id,`核對${label} <span aria-hidden="true">›</span>`,`class="trade143-primary" ${blocked?'disabled aria-disabled="true"':''}`)}</div>`;
  }
  function render(model){
    const {goods,good,quote,view,heard}=model;
    const location=escape(view?.cityName??'本城'), money=Number.isFinite(view?.money)?view.money:'—';
    let html=sec('市集買賣',true)+`<header class="trade143-head"><div><small>${location} ／ 現貨交易</small><h2>${escape(model.label||'買賣貨簿')}</h2></div>
      <div class="trade143-wallet"><span>手上現錢</span><strong>${money}<small> 錢</small></strong></div>${action('back','‹ 返回','class="trade143-return"')}</header>`;
    if(!quote||!good)return html+'<p class="trade143-empty">這更沒有可交割的貨。</p></section>';
    const m=infoFor(view,good),unit=m.unit||'件';
    if(model.receipt){
      return html+`<section class="trade143-finish" aria-live="polite"><i aria-hidden="true">✓</i><small>收據已入帳</small><h3>交易完成</h3>${model.receipt.map(t=>'<p>'+escape(t)+'</p>').join('')}${action('back','繼續買賣 →','class="trade143-primary"')}</section></section>`;
    }
    if(Object.hasOwn(model,'confirm')){
      const o=model.confirm, n=quoteNumber(o), which=o&&/^(?:sell:|wares:sell:|forge:sellmat:)/.test(o.id)?'sell':'buy';
      return html+`<section class="trade143-finish"><i aria-hidden="true">印</i><small>尚未成交</small><h3>${escape(o?.label??'貨價已變')}</h3><p>${escape(o?.description??'請返回重新核價。')}</p>${n?`<strong class="trade143-confirmTotal">${which==='buy'?'實付':'實收'} ${n.total} 錢</strong>`:''}${o&&o.enabled===false?`<p>${escape(o.reason)}</p>`:''}<div class="trade143-pair">${action('back','改單')}${o?action('execute','確認'+phaseLabels[which],`class="trade143-primary" ${o.enabled===false?'disabled aria-disabled="true"':''}`):''}</div></section></section>`;
    }
    const shelves=[['行貨',goods.filter(i=>!i.id.startsWith('forge:'))],['鍛材',goods.filter(i=>i.id.startsWith('forge:'))]].filter(x=>x[1].length);
    return html+`<div class="trade143-body">
      <div class="trade143-shelves">${shelves.map(([title,items])=>`<section aria-label="${title}"><h3>${title}</h3><div class="trade143-items">${items.map(i=>product(view,i,i===good)).join('')}</div></section>`).join('')}</div>
      <section class="trade143-ticket" aria-label="交易單">
      <div class="trade143-side" role="group" aria-label="交易方向">${Object.entries(phaseLabels).map(([k,v])=>`<button type="button" data-trade-side="${k}" aria-pressed="${side===k}">${v}</button>`).join('')}</div>
      <div class="trade143-line"><h3>${escape(good.label)}</h3><div>${Number.isFinite(m.stock)?`<span>市存 <b>${m.stock}</b></span>`:''}${Number.isFinite(m.owned)?`<span>持有 <b>${m.owned}</b></span>`:''}</div></div>
      ${heard?`<p class="trade143-heard">${escape(heard.label)} · 到埗需再核價</p>`:''}
      <div class="trade143-quant"><span>數量</span><div role="group" aria-label="交易數量">${good.amounts.map(a=>action('qty:'+a.qty,`<b>${a.qty}</b> ${escape(unit)}`,`aria-pressed="${a.qty===quote.qty}"`)).join('')}</div></div>
      ${offer('buy',quote.buy)}${offer('sell',quote.sell)}</section></div></section>`;
  }
  globalThis.ZYTradeDesk=Object.freeze({render});
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-trade-side]'), panel=button?.closest('.trade143');
    if(!panel||!Object.hasOwn(phaseLabels,button.dataset.tradeSide)) return;
    side=button.dataset.tradeSide;
    for(const b of panel.querySelectorAll('[data-trade-side]'))b.setAttribute('aria-pressed',String(b===button));
    for(const offer of panel.querySelectorAll('[data-trade-offer]'))offer.hidden=offer.dataset.tradeOffer!==side;
    for(const tag of panel.querySelectorAll('[data-shelf-buy]'))tag.textContent=side==='sell'?tag.dataset.shelfSell:tag.dataset.shelfBuy;
  });
})();
