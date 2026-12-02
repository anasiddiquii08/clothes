/* The Style House — shared script */
(() => {
  'use strict';
  const WA = '923000000000';            // <- apni WhatsApp number yahan likho (country code ke saath, + ke baghair)
  const SHOP = 'The Style House';

  const PRODUCTS = [
    { id:'m-cotton',   cat:'men',   name:'Cotton Suit',              sub:'Everyday Comfort • Breathable Cotton',    price:8500,  img:'img/men-cotton.webp' },
    { id:'m-emb',      cat:'men',   name:'Embroidered Suit',         sub:'Festive Detail • Fine Threadwork',        price:12000, img:'img/men-polo.webp' },
    { id:'m-shalwar',  cat:'men',   name:'Traditional Shalwar Kameez', sub:'Elegant Style • Comfortable Wear',      price:12000, img:'img/men-shalwar-studio.webp' },
    { id:'m-polo',     cat:'men',   name:'Classic Polo Shirt',       sub:'Smart Style • Comfortable Fit',           price:4000,  img:'img/men-white-casual.webp' },
    { id:'m-formal',   cat:'men',   name:"Men's Formal Collection",  sub:'Classic Style • Modern Fit',              price:7000,  img:'img/men-formal.webp' },
    { id:'w-lawn',     cat:'women', name:'Lawn Suit',                sub:'Light Summer Lawn • Printed',             price:6000,  img:'img/women-blue-embroidered.webp' },
    { id:'w-party2',   cat:'women', name:'Party Wear Suit',          sub:'Evening Elegance • Rich Fabric',          price:20000, img:'img/women-burgundy.webp' },
    { id:'w-western',  cat:'women', name:"Women's Western Wear",     sub:'Modern Style • Trendy Look',              price:16000, img:'img/women-western.webp' },
    { id:'w-shalwar',  cat:'women', name:"Women's Shalwar Kameez",   sub:'Traditional Elegance • Modern Style',     price:10000, img:'img/women-pink-party.webp' },
    { id:'w-party',    cat:'women', name:"Women's Party Collection", sub:'Elegant Style • Perfect for Every Occasion', price:14000, img:'img/women-black-party.webp' }
  ];
  const FEATURED = ['m-cotton','m-emb','w-lawn','w-party2'];

  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const rs = n => 'Rs. ' + n.toLocaleString('en-PK');
  const byId = id => PRODUCTS.find(p => p.id === id);
  const store = {
    get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  let cart = store.get('sh-cart', []);          // [{id,size,qty}]
  let wish = new Set(store.get('sh-wish', []));
  const page = document.body.dataset.page;

  const I = {
    bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10Z"/></svg>',
    menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm5.800 14.200c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.200 1-2.500c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .5l-.4.600-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.4.100.6-.1l.8-1c.2-.3.400-.2.600-.1l2 1c.3.100.5.200.5.300.1.100.1.700-.1 1.200Z"/></svg>'
  };

  /* ---------- shell: header, footer, cart, modal, toast ---------- */
  const links = [['index.html','Home','home'],['gallery.html','Gallery','gallery'],['about.html','About Us','about'],['contact.html','Contact Us','contact']];
  document.body.insertAdjacentHTML('beforeend', `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="Cart" aria-hidden="true">
      <div class="drawer-h"><h2>Your Cart</h2><button class="icon-btn" id="cartX" aria-label="Close cart">${I.close}</button></div>
      <div class="drawer-body" id="cartBody"></div>
      <div class="drawer-f" id="cartF"></div>
    </aside>
    <div class="modal" id="modal" aria-hidden="true" role="dialog" aria-modal="true"><div class="modal-box" id="modalBox"></div></div>
    <div class="toast" id="toast" role="status"></div>
    <div class="fab"><button id="topBtn" aria-label="Back to top">${I.up}</button>
      <a href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a></div>`);

  $$('[data-wa]').forEach(a => a.href = `https://wa.me/${WA}`);
  const nav=$('#nav'), scrim=$('#scrim'), drawer=$('#drawer'), modal=$('#modal'), toastEl=$('#toast'), topBtn=$('#topBtn'), menu=$('#menu'), burger=$('#burger');

  /* ---------- helpers ---------- */
  let tt; const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>toastEl.classList.remove('on'), 2200); };
  const lockScroll = on => document.body.style.overflow = on ? 'hidden' : '';
  const badge = (el,n)=>{ el.textContent=n; el.classList.toggle('on', n>0); };
  const cartCount = () => cart.reduce((a,l)=>a+l.qty,0);
  const cartTotal = () => cart.reduce((a,l)=>a+byId(l.id).price*l.qty,0);
  const save = () => { store.set('sh-cart',cart); store.set('sh-wish',[...wish]); badge($('#cartN'),cartCount()); badge($('#wishN'),wish.size); };

  /* ---------- header / scroll behaviour ---------- */
  const onScroll = () => { nav.classList.toggle('stuck', scrollY>8); topBtn.classList.toggle('on', scrollY>700); };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded',o); burger.innerHTML = o ? I.close : I.menu; };
  topBtn.onclick = () => scrollTo({top:0});

  /* ---------- cart drawer ---------- */
  function renderCart(){
    const body=$('#cartBody'), f=$('#cartF');
    if(!cart.length){ body.innerHTML='<p class="void">Your cart is empty.<br>Gallery se kuch pasand karein.</p>'; f.innerHTML='<a class="btn" href="gallery.html">Browse Gallery</a>'; return; }
    body.innerHTML = cart.map((l,i)=>{ const p=byId(l.id); return `
      <div class="line"><img src="${p.img}" alt="${p.name}">
        <div><h4>${p.name}</h4><small>Size ${l.size} • ${rs(p.price)}</small>
          <div class="qty"><button data-q="${i}:-1" aria-label="Less">−</button><span>${l.qty}</span><button data-q="${i}:1" aria-label="More">+</button></div>
          <button class="rm" data-rm="${i}">Remove</button></div>
        <b class="price" style="font-size:1.15rem">${rs(p.price*l.qty)}</b></div>`; }).join('');
    f.innerHTML = `<div class="total"><span>Total</span><b>${rs(cartTotal())}</b></div>
      <button class="btn gold" id="waOrder">Order on WhatsApp</button>
      <a class="btn ghost" href="contact.html#order">Send order via form</a>`;
  }
  const orderText = () => `Assalam o Alaikum! I'd like to order from ${SHOP}:\n` +
    cart.map(l=>`• ${byId(l.id).name} (Size ${l.size}) × ${l.qty} = ${rs(byId(l.id).price*l.qty)}`).join('\n') + `\nTotal: ${rs(cartTotal())}`;
  function openCart(){ renderCart(); drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden','false'); lockScroll(true); $('#cartX').focus(); }
  function closeAll(){ drawer.classList.remove('on'); modal.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden','true'); modal.setAttribute('aria-hidden','true'); lockScroll(false); }
  $('#cartBtn').onclick = openCart; $('#cartX').onclick = closeAll; scrim.onclick = closeAll;
  addEventListener('keydown', e => { if(e.key==='Escape') closeAll(); });
  drawer.addEventListener('click', e => {
    const q=e.target.closest('[data-q]'), r=e.target.closest('[data-rm]');
    if(q){ const [i,d]=q.dataset.q.split(':').map(Number); cart[i].qty+=d; if(cart[i].qty<1) cart.splice(i,1); save(); renderCart(); }
    if(r){ cart.splice(+r.dataset.rm,1); save(); renderCart(); }
    if(e.target.id==='waOrder') open(`https://wa.me/${WA}?text=${encodeURIComponent(orderText())}`,'_blank');
  });
  function addToCart(id,size='M'){
    const l = cart.find(x=>x.id===id&&x.size===size);
    l ? l.qty++ : cart.push({id,size,qty:1});
    save(); toast(`${byId(id).name} added to cart`);
  }

  /* ---------- wishlist ---------- */
  function toggleWish(id, btn){
    wish.has(id) ? wish.delete(id) : wish.add(id);
    btn.classList.toggle('on', wish.has(id)); btn.setAttribute('aria-pressed', wish.has(id));
    save(); toast(wish.has(id) ? 'Saved to your favourites' : 'Removed from favourites');
    if(window.__onWish) window.__onWish();
  }

  /* ---------- product card + quick view ---------- */
  const card = p => `
    <article class="card" data-id="${p.id}">
      <div class="card-img" data-view="${p.id}"><img src="${p.img}" alt="${p.name} - ${p.sub}" loading="lazy">
        <button class="heart ${wish.has(p.id)?'on':''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.has(p.id)}">${I.heart}</button>
        <span class="quick">Quick view</span></div>
      <div class="card-body"><h3>${p.name}</h3><p class="sub">${p.sub}</p>
        <div class="card-foot"><span class="price">${rs(p.price)}</span><button class="btn sm" data-add="${p.id}">Add to cart</button></div></div>
    </article>`;
  function quickView(id){
    const p=byId(id); let size='M';
    $('#modalBox').innerHTML = `<button class="icon-btn x" id="mX" aria-label="Close">${I.close}</button>
      <img src="${p.img}" alt="${p.name}">
      <div class="modal-info"><h2>${p.name}</h2><p class="lead">${p.sub}</p><span class="price" style="font-size:1.8rem">${rs(p.price)}</span>
        <div><p style="font-size:.9rem;color:var(--muted);margin-bottom:8px">Size</p>
        <div class="sizes">${['S','M','L','XL'].map(s=>`<button data-size="${s}" class="${s==='M'?'on':''}">${s}</button>`).join('')}</div></div>
        <div style="display:grid;gap:10px;margin-top:10px"><button class="btn" id="mAdd">Add to cart</button>
        <a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Hi! I'm interested in the ${p.name} (${rs(p.price)}).`)}">Ask on WhatsApp</a></div></div>`;
    modal.classList.add('on'); scrim.classList.add('on'); modal.setAttribute('aria-hidden','false'); lockScroll(true);
    $('#mX').onclick = closeAll; $('#mX').focus();
    $('#modalBox').onclick = e => { const s=e.target.closest('[data-size]'); if(s){ size=s.dataset.size; $$('.sizes button').forEach(b=>b.classList.toggle('on',b===s)); } };
    $('#mAdd').onclick = () => { addToCart(id,size); closeAll(); };
  }
  modal.addEventListener('click', e => { if(e.target===modal) closeAll(); });
  document.addEventListener('click', e => {
    const w=e.target.closest('[data-wish]'), a=e.target.closest('[data-add]'), v=e.target.closest('[data-view]');
    if(w){ e.stopPropagation(); toggleWish(w.dataset.wish,w); }
    else if(a) addToCart(a.dataset.add);
    else if(v) quickView(v.dataset.view);
  });

  /* ---------- reveal (section headings only) ---------- */
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target);} }),{threshold:.15});
    $$('.rv').forEach(el=>io.observe(el));
  } else $$('.rv').forEach(el=>el.classList.add('in'));

  /* ---------- page: home ---------- */
  if(page==='home') $('#featured').innerHTML = FEATURED.map(id=>card(byId(id))).join('');

  /* ---------- page: gallery ---------- */
  if(page==='gallery'){
    let cat = location.hash==='#men'?'men': location.hash==='#women'?'women': location.hash==='#saved'?'saved':'all', sort='default';
    const grid=$('#grid'), empty=$('#empty');
    const draw = () => {
      let list = PRODUCTS.filter(p => cat==='all' || (cat==='saved' ? wish.has(p.id) : p.cat===cat));
      if(sort==='low') list=[...list].sort((a,b)=>a.price-b.price);
      if(sort==='high') list=[...list].sort((a,b)=>b.price-a.price);
      grid.innerHTML = list.map(card).join('');
      empty.style.display = list.length ? 'none' : 'block';
      empty.textContent = cat==='saved' ? 'Abhi tak koi item save nahi kiya. Dil wale icon par tap karein.' : 'No items found.';
      $$('.chip').forEach(c=>{ const on=c.dataset.cat===cat; c.classList.toggle('on',on); c.setAttribute('aria-pressed',on); });
      $('#count').textContent = `${list.length} ${list.length===1?'piece':'pieces'}`;
    };
    $$('.chip').forEach(c=>c.onclick=()=>{ cat=c.dataset.cat; history.replaceState(null,'',cat==='all'?'gallery.html':'#'+cat); draw(); });
    $('#sort').onchange = e => { sort=e.target.value; draw(); };
    addEventListener('hashchange', () => { cat=['men','women','saved'].includes(location.hash.slice(1))?location.hash.slice(1):'all'; draw(); });
    window.__onWish = () => { if(cat==='saved') draw(); };
    draw();
  }

  /* ---------- page: about (count-up) ---------- */
  if(page==='about' && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(x=>{ if(!x.isIntersecting) return; io.unobserve(x.target);
      const el=x.target, end=+el.dataset.n, suf=el.dataset.s||'', t0=performance.now();
      const step=t=>{ const k=Math.min((t-t0)/1400,1); el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString()+suf; if(k<1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }),{threshold:.6});
    $$('[data-n]').forEach(el=>io.observe(el));
  }

  /* ---------- page: contact ---------- */
  if(page==='contact'){
    const form=$('#form'), msg=$('#msg');
    if(cart.length && location.hash==='#order') msg.value = orderText();
    const upd=()=>$('#cnt').textContent=`${msg.value.length}/400`; msg.addEventListener('input',upd); upd();
    const rules = {
      name:  v => v.trim().length>=3 || 'Please enter your full name',
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address',
      phone: v => /^(03\d{9}|\+?92\d{10})$/.test(v.replace(/[\s-]/g,'')) || 'Use a Pakistani number like 03XX-XXXXXXX',
      city:  v => !!v || 'Please select your city',
      gender:()=> !!$('input[name=gender]:checked') || 'Please choose one',
      message: v => v.trim().length>=10 || 'Please write at least 10 characters'
    };
    const check = k => { const f=form.elements[k], box=f.closest?f.closest('.field'):f[0].closest('.field');
      const r = rules[k](f.value||''); box.classList.toggle('bad', r!==true); $('.err',box).textContent = r===true?'':r; return r===true; };
    Object.keys(rules).forEach(k => { const f=form.elements[k]; (f instanceof RadioNodeList?[...f]:[f]).forEach(el=>{ el.addEventListener('blur',()=>check(k)); el.addEventListener('input',()=>{ if(el.closest('.field').classList.contains('bad')) check(k); }); }); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = Object.keys(rules).map(check).every(Boolean);
      if(!ok){ const b=$('.field.bad',form); b && b.querySelector('input,select,textarea').focus(); toast('Please fix the highlighted fields'); return; }
      const d=new FormData(form);
      const text=`New enquiry — ${SHOP}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nCity: ${d.get('city')}\nMessage: ${d.get('message')}`;
      form.style.display='none'; $('#ok').style.display='block'; $('#okName').textContent=d.get('name').split(' ')[0];
      $('#okWa').href=`https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }

  save();
})();
