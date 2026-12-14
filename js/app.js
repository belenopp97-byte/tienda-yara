{
  /* =========================================================
     Datos de ejemplo
     ========================================================= */
  // Tamaños: las velas en vaso vienen en dos tamaños; las figuras, en uno solo
  const VASO = [
    { id: 'chica', label: 'Chica · 180 g', hours: 35, mult: 1 },
    { id: 'grande', label: 'Grande · 300 g', hours: 60, mult: 1.6 },
  ];
  const unico = hours => [{ id: 'unica', label: 'Tamaño único', hours, mult: 1 }];

  // La foto de cada vela está en img/<id>.jpg
  // (type, wax y accent son para el dibujo que aparece si falta la foto)
  const products = [
    { id: 'osito', name: 'Vela Osito', fam: 'Figuras', price: 9500, tag: 'Más vendida',
      type: 'pillar', wax: '#fbf3ea', accent: '#f4a3b5', bg: '#fde4ec', sizes: unico(15),
      notes: 'vainilla y algodón',
      desc: 'Un osito sentado de cera de soja, tierno y suave. Queda divino en la mesa de luz o en un estante, y es el regalo perfecto para cumpleaños.' },
    { id: 'budita', name: 'Vela Budita', fam: 'Figuras', price: 11000,
      type: 'pillar', wax: '#fbf3e2', accent: '#c9b6ec', bg: '#efe7fb', sizes: unico(12),
      notes: 'sándalo y lavanda',
      desc: 'Budita en posición de meditación, para armar tu rincón zen. Viene con un platito hexagonal de cerámica.' },
    { id: 'burbujas', name: 'Vela Burbujas', fam: 'Figuras', price: 8500,
      type: 'pillar', wax: '#fbf1e6', accent: '#ffb48a', bg: '#ffeadf', sizes: unico(20),
      notes: 'coco y vainilla',
      desc: 'El cubo de burbujas que es tendencia en deco. Lindo prendido y también como adorno, sobre un platito o una bandeja.' },
    { id: 'margarita-rosa', name: 'Vela Margarita Rosa', fam: 'Flores', price: 16000, tag: 'Nuevo',
      type: 'jar', wax: '#fdf0e0', accent: '#f4a3b5', bg: '#fde4ec', sizes: VASO,
      notes: 'rosa, pera y almizcle',
      desc: 'Vaso de vidrio con una margarita rosa de cera hecha a mano, que corona la vela. Una flor que no se marchita.' },
    { id: 'margaritas', name: 'Vela Jardín de Margaritas', fam: 'Flores', price: 18000,
      type: 'jar', wax: '#fdf6e3', accent: '#ffd36e', bg: '#fff1dc', sizes: VASO,
      notes: 'manzanilla y flores blancas',
      desc: 'Tres margaritas blancas con centro amarillo, flotando sobre cera de soja. Lleva mecha de madera, que crepita suave al prenderla.' },
    { id: 'ambar', name: 'Vela Vaso Ámbar', fam: 'En vaso', price: 20000,
      type: 'jar', wax: '#f7efe4', accent: '#e8a85c', bg: '#ffeadf', sizes: VASO,
      notes: 'ámbar, vainilla y madera',
      desc: 'Vaso de vidrio ámbar con forma ondulada y mecha de madera. Cuando se termina la vela, te queda un vaso precioso para reusar.' },
    { id: 'clasica', name: 'Vela Clásica de Soja', fam: 'En vaso', price: 15000,
      type: 'jar', wax: '#fbf4ea', accent: '#d8c8b4', bg: '#f6efe8', sizes: VASO,
      notes: 'algodón limpio y flores blancas',
      desc: 'Nuestra vela de siempre: vaso de vidrio transparente, cera de soja natural y mecha de madera. Simple y elegante, combina con todo.' },
    { id: 'chopp', name: 'Vela Chopp de Cerveza', fam: 'Antojos', price: 17000, tag: 'Nuevo',
      type: 'jar', wax: '#fffaf0', accent: '#e8a85c', bg: '#fff1dc', sizes: unico(30),
      notes: 'malta, miel y un toque cítrico',
      desc: 'Un chopp de vidrio de verdad, con "cerveza" de gel y espuma de cera de soja. El regalo ideal para el Día del Padre o para el que ama las birras. Precio por unidad.' },
    { id: 'cafe', name: 'Vela Café con Chocolate', fam: 'Antojos', price: 16500,
      type: 'jar', wax: '#fbf4ea', accent: '#8a5a3c', bg: '#f6efe8', sizes: unico(30),
      notes: 'café, cacao y crema',
      desc: 'Vaso de vidrio con capas de "café", crema batida de cera, granos de café y tabletitas de chocolate, todo hecho de cera. Huele como una cafetería a la tarde.' },
    { id: 'copa-cookies', name: 'Vela Copa Cookies', fam: 'Antojos', price: 19000,
      type: 'cup', wax: '#fffaf2', accent: '#8a5a3c', bg: '#efe7e2', sizes: unico(35),
      notes: 'galletita de chocolate y vainilla',
      desc: 'Copa de vidrio con capas de chocolate y vainilla, copete de crema y galletitas de cera. Trae una pajita de papel de adorno: sacala antes de prender la vela.' },
  ];
  const families = ['Todas', ...new Set(products.map(p => p.fam))];

  // Velas dibujadas de la portada y de la guía de cuidados
  const heroCandles = {
    pillar: { name: 'Velón', type: 'pillar', wax: '#efe6dc', accent: '#b49ad8' },
    jar:    { name: 'Frasco', type: 'jar', wax: '#fdeef3', accent: '#f4a3b5' },
    cup:    { name: 'Cuenco', type: 'cup', wax: '#fff5f7', accent: '#c9b6ec' },
    tin:    { name: 'Lata', type: 'tin', wax: '#f7e3cf', accent: '#d8b48f' },
    care:   { name: 'Frasco', type: 'jar', wax: '#ffe1d6', accent: '#ff9f8a' },
  };
  const FREE_SHIPPING = 50000;
  const COMBO_UNITS = 3;
  const COMBO_OFF = 0.15;
  const CUOTAS = 3;

  /* =========================================================
     Ilustraciones de velas (SVG, viewBox 200 × 240)
     ========================================================= */
  let uid = 0;

  // Llama + halo de luz. (x, y) = punto donde está la mecha.
  function flame(x, y, id) {
    return `
      <g class="lit">
        <circle cx="${x}" cy="${y - 14}" r="54" fill="url(#${id}h)"/>
        <g transform="translate(${x} ${y - 11})">
          <path class="flame" d="M0 -30C9 -16 11 -6 9 2C7 9 3 11 0 11C-3 11 -7 9 -9 2C-11 -6 -9 -16 0 -30Z" fill="#ffb48a"/>
          <path class="flame" d="M0 -16C5 -8 6 -3 5 2C4 6 2 7 0 7C-2 7 -4 6 -5 2C-6 -3 -5 -8 0 -16Z" fill="#fff4cf"/>
        </g>
      </g>`;
  }
  function glowDef(id) {
    return `<radialGradient id="${id}h">
      <stop offset="0" stop-color="#ffd9a8" stop-opacity=".9"/>
      <stop offset=".35" stop-color="#ffb48a" stop-opacity=".35"/>
      <stop offset="1" stop-color="#ffb48a" stop-opacity="0"/></radialGradient>`;
  }
  const wick = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#3a2b45" stroke-width="3" stroke-linecap="round"/>`;

  // Devuelve el contenido de una vela (sin <svg>), para reusarlo en distintas ilustraciones
  function candleInner(p) {
    const id = 'v' + (uid++);
    const shade = body => `<clipPath id="${id}c">${body}</clipPath>
      <g clip-path="url(#${id}c)">
        <rect x="102" y="0" width="100" height="240" fill="#000" opacity=".1"/>
        <rect x="0" y="0" width="64" height="240" fill="#fff" opacity=".12"/>
      </g>`;
    let body, parts, fx, fy;

    if (p.type === 'jar') {
      body = '<rect x="52" y="78" width="96" height="146" rx="18"/>';
      fx = 100; fy = 96;
      parts = `
        <rect x="52" y="78" width="96" height="146" rx="18" fill="${p.accent}" opacity=".35"/>
        <rect x="59" y="100" width="82" height="117" rx="12" fill="${p.wax}"/>
        <ellipse cx="100" cy="101" rx="41" ry="6" fill="#0000000f"/>
        ${shade(body)}
        <rect x="52" y="78" width="96" height="146" rx="18" fill="none" stroke="#ffffffaa" stroke-width="3"/>
        <rect x="62" y="88" width="7" height="122" rx="3.5" fill="#fff" opacity=".55"/>
        <rect x="66" y="146" width="68" height="46" rx="5" fill="${p.accent}"/>
        <rect x="78" y="160" width="44" height="5" rx="2.5" fill="#fff" opacity=".85"/>
        <rect x="86" y="171" width="28" height="4" rx="2" fill="#fff" opacity=".6"/>
        ${wick(100, 101, fy)}`;
    } else if (p.type === 'tin') {
      body = '<rect x="42" y="150" width="116" height="72" rx="12"/>';
      fx = 100; fy = 142;
      parts = `
        <rect x="42" y="150" width="116" height="72" rx="12" fill="${p.accent}"/>
        ${shade(body)}
        <ellipse cx="100" cy="152" rx="58" ry="10" fill="${p.accent}"/>
        <ellipse cx="100" cy="152" rx="58" ry="10" fill="#fff" opacity=".25"/>
        <ellipse cx="100" cy="153" rx="50" ry="7" fill="${p.wax}"/>
        <rect x="68" y="176" width="64" height="28" rx="14" fill="#fff" opacity=".9"/>
        <rect x="82" y="187" width="36" height="5" rx="2.5" fill="${p.accent}"/>
        ${wick(100, 153, fy)}`;
    } else if (p.type === 'pillar') {
      body = '<rect x="62" y="72" width="76" height="152" rx="10"/>';
      fx = 100; fy = 62;
      parts = `
        <rect x="62" y="72" width="76" height="152" rx="10" fill="${p.wax}"/>
        <path d="M118 74v24q0 7 5.5 7t5.5-7V74z" fill="${p.wax}"/>
        <rect x="62" y="166" width="76" height="20" fill="${p.accent}"/>
        ${shade(body)}
        <ellipse cx="100" cy="74" rx="38" ry="7" fill="#0000000d"/>
        <ellipse cx="100" cy="74" rx="22" ry="4" fill="#00000010"/>
        ${wick(100, 74, fy)}`;
    } else { // cup: cuenco de cerámica
      body = '<path d="M44 140H156Q154 222 100 224Q46 222 44 140Z"/>';
      fx = 100; fy = 129;
      parts = `
        <rect x="80" y="216" width="40" height="10" rx="3" fill="${p.accent}"/>
        <path d="M44 140H156Q154 222 100 224Q46 222 44 140Z" fill="${p.accent}"/>
        ${shade(body)}
        <ellipse cx="100" cy="140" rx="56" ry="10" fill="${p.accent}"/>
        <ellipse cx="100" cy="140" rx="56" ry="10" fill="#fff" opacity=".2"/>
        <ellipse cx="100" cy="141" rx="49" ry="7" fill="${p.wax}"/>
        <path d="M60 176Q100 190 140 176" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>
        ${wick(100, 141, fy)}`;
    }
    return {
      defs: glowDef(id),
      // el halo va detrás de la vela; la llama, delante
      svg: `<g class="lit"><circle cx="${fx}" cy="${fy - 14}" r="54" fill="url(#${id}h)"/></g>
            <ellipse cx="100" cy="228" rx="64" ry="5" fill="#0000001f"/>
            ${parts}
            ${flame(fx, fy, id).replace(/<circle[^>]*\/>/, '')}`,
    };
  }

  // Foto real si existe en img/<id>.jpg; si no, queda el dibujo de abajo
  const photo = p => `<img class="photo" src="img/${p.id}.jpg" alt="" loading="lazy">`;
  const picture = p => candle(p) + photo(p);

  function candle(p) {
    const c = candleInner(p);
    return `<svg viewBox="0 0 200 240" role="img" aria-hidden="true"><defs>${c.defs}</defs>${c.svg}</svg>`;
  }

  /* ---------- Portada: velas sobre una mesa, de noche ---------- */
  function heroArt() {
    const scene = [
      { p: heroCandles.pillar, x: 10, y: 60, s: 1.25 },   // velón alto
      { p: heroCandles.jar, x: 175, y: 120, s: 1.05 },  // frasco
      { p: heroCandles.cup, x: 330, y: 170, s: .95 },   // cuenco
      { p: heroCandles.tin, x: 120, y: 230, s: .85 },   // lata adelante
    ];
    let defs = '';
    const candles = scene.map(({ p, x, y, s }, i) => {
      const c = candleInner(p);
      defs += c.defs;
      return `<g class="c" data-i="${i}" role="button" tabindex="0" aria-pressed="true" aria-label="${p.name}: tocá para apagarla"
                 transform="translate(${x} ${y}) scale(${s})">${c.svg}</g>`;
    }).join('');
    const stars = [[40, 40], [120, 22], [260, 50], [420, 30], [520, 70], [470, 140], [560, 20], [330, 18], [200, 90]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.4}" fill="#fff" opacity="${i % 2 ? .5 : .85}"/>`).join('');
    return `<svg viewBox="0 0 600 520" role="img" aria-label="Cuatro velas prendidas sobre una mesa, de noche">
      <defs>${defs}
        <radialGradient id="room">
          <stop offset="0" stop-color="#6b4a5e"/><stop offset="1" stop-color="#2a1f33" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5a4268"/><stop offset="1" stop-color="#3a2b45"/>
        </linearGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#a8c4a0"/><stop offset="1" stop-color="#7f9e83"/>
        </linearGradient>
      </defs>
      ${stars}
      <path d="M520 96a34 34 0 1 1-30-56a28 28 0 1 0 30 56z" fill="#ffe9cf" opacity=".9"/>
      <circle cx="240" cy="380" r="300" fill="url(#room)"/>
      <!-- mesa -->
      <rect x="16" y="452" width="568" height="40" rx="10" fill="url(#table)"/>
      <rect x="16" y="446" width="568" height="12" rx="6" fill="#6b5079"/>
      <!-- florero con ramas de eucalipto -->
      <path d="M490 300Q470 250 452 222M496 300Q500 240 526 206M493 300Q520 262 560 256" stroke="#7f9e83" stroke-width="3" fill="none"/>
      ${[[460, 236], [470, 258], [512, 222], [520, 246], [546, 258], [530, 270], [456, 214], [500, 262]]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="url(#leaf)"/>`).join('')}
      <path d="M470 300H520L528 444Q528 452 520 452H470Q462 452 462 444Z" fill="#c9b6ec" opacity=".55"/>
      <path d="M470 300H520L528 444Q528 452 520 452H470Q462 452 462 444Z" fill="none" stroke="#ffffff88" stroke-width="2"/>
      <rect x="470" y="310" width="6" height="128" rx="3" fill="#fff" opacity=".4"/>
      <!-- caja de fósforos -->
      <rect x="352" y="420" width="78" height="30" rx="4" fill="#f4a3b5"/>
      <rect x="352" y="420" width="78" height="8" rx="3" fill="#fff" opacity=".35"/>
      <rect x="370" y="432" width="42" height="10" rx="5" fill="#2a1f33" opacity=".25"/>
      <path d="M440 446L486 436" stroke="#efe1d3" stroke-width="3" stroke-linecap="round"/>
      <circle cx="488" cy="435.5" r="4" fill="#7a3b4a"/>
      ${candles}
    </svg>`;
  }

  /* ---------- Ilustración de cuidados: recortar la mecha ---------- */
  function careArt() {
    const c = candleInner(heroCandles.care);
    return `<svg viewBox="0 0 400 300" role="img" aria-hidden="true">
      <defs>${c.defs}</defs>
      <g transform="translate(40 30) scale(1.08)">${c.svg}</g>
      <!-- medida de 5 mm junto a la mecha -->
      <path d="M170 104H196M170 118H196" stroke="#ffb48a" stroke-width="2"/>
      <path d="M192 104V118" stroke="#ffb48a" stroke-width="2"/>
      <text x="204" y="116" fill="#ffb48a" font-size="16" font-family="Manrope, sans-serif" font-weight="700">5 mm</text>
      <!-- cortamechas -->
      <g transform="translate(250 150) rotate(-25)">
        <rect x="0" y="-4" width="120" height="8" rx="4" fill="#c9b6ec"/>
        <rect x="0" y="10" width="120" height="8" rx="4" fill="#b49ad8"/>
        <circle cx="122" cy="7" r="16" fill="none" stroke="#c9b6ec" stroke-width="6"/>
        <path d="M-26 0L0 -4V18L-26 10Z" fill="#efe6dc"/>
      </g>
      <text x="250" y="260" fill="#e3d6e8" font-size="15" font-family="Manrope, sans-serif">Cortamechas</text>
    </svg>`;
  }

  /* =========================================================
     Utilidades
     ========================================================= */
  const $ = sel => document.querySelector(sel);
  const money = n => '$' + Math.round(n).toLocaleString('es-AR');
  const byId = id => products.find(p => p.id === id);
  const sizeOf = (p, id) => p.sizes.find(s => s.id === id);
  const priceFor = (p, sizeId) => Math.round(p.price * sizeOf(p, sizeId).mult / 500) * 500;

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* =========================================================
     Catálogo y filtros
     ========================================================= */
  let currentFam = 'Todas';

  function renderFilters() {
    $('#filters').innerHTML = families.map(f =>
      `<button role="tab" data-fam="${f}" aria-selected="${f === currentFam}">${f}</button>`).join('');
  }

  function renderGrid() {
    const list = currentFam === 'Todas' ? products : products.filter(p => p.fam === currentFam);
    $('#grid').innerHTML = list.map(p => `
      <button class="card" data-id="${p.id}" aria-label="${p.name}, ${p.sizes.length > 1 ? 'desde ' : ''}${money(p.price)}">
        <div class="art" style="background:${p.bg}">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
          ${picture(p)}
        </div>
        <div class="meta">
          <span>${p.fam}</span>
          <b>${p.name}</b>
          <div class="from"><span>${p.sizes.length > 1 ? 'desde' : ''}</span><strong>${money(p.price)}</strong></div>
        </div>
      </button>`).join('');
  }

  /* =========================================================
     Ficha de producto
     ========================================================= */
  const dialog = $('#product');
  let selected = null;
  let selectedSize = 'chica';

  function openProduct(id) {
    selected = byId(id);
    selectedSize = selected.sizes[0].id;
    $('#productArt').innerHTML = picture(selected);
    $('#productCat').textContent = selected.fam;
    $('#productName').textContent = selected.name;
    $('#productDesc').textContent = selected.desc;
    $('#productNotes').textContent = selected.notes;
    const several = selected.sizes.length > 1;
    $('.label').hidden = !several;
    $('#sizes').hidden = !several;
    renderSizes();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  function closeProduct() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }
  function renderSizes() {
    $('#sizes').innerHTML = selected.sizes.map(s =>
      `<button data-size="${s.id}" aria-pressed="${s.id === selectedSize}">${s.label}</button>`).join('');
    const price = priceFor(selected, selectedSize);
    $('#productPrice').textContent = money(price);
    $('#productCuotas').textContent = `${CUOTAS} cuotas sin interés de ${money(price / CUOTAS)}`;
    $('#productBurn').textContent = `Dura aproximadamente ${sizeOf(selected, selectedSize).hours} horas encendida.`;
  }

  /* =========================================================
     Carrito (se guarda en localStorage si está disponible)
     ========================================================= */
  const KEY = 'yara-cart';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
  cart = cart.filter(i => byId(i.id) && sizeOf(byId(i.id), i.size));

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* sin almacenamiento */ }
  }

  function addToCart(id, size) {
    const line = cart.find(i => i.id === id && i.size === size);
    if (line) line.qty++;
    else cart.push({ id, size, qty: 1 });
    save();
    renderCart();
    const btn = $('#cartOpen');
    btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
  }

  function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    save();
    renderCart();
  }

  function renderCart() {
    const units = cart.reduce((n, i) => n + i.qty, 0);
    const subtotal = cart.reduce((n, i) => n + priceFor(byId(i.id), i.size) * i.qty, 0);
    const comboOn = units >= COMBO_UNITS;
    const discount = comboOn ? Math.round(subtotal * COMBO_OFF) : 0;
    const total = subtotal - discount;

    $('#cartCount').textContent = units;
    $('#cartTotal').textContent = money(total);
    $('#discountRow').hidden = !comboOn;
    $('#cartDiscount').textContent = '−' + money(discount);
    $('#checkout').disabled = units === 0;
    $('#checkoutMsg').textContent = '';

    const left = COMBO_UNITS - units;
    $('#comboMsg').textContent = units === 0 ? ''
      : comboOn ? '¡Combo activado! Tenés 15% off en toda la compra.'
      : `Sumá ${left} ${left === 1 ? 'vela más' : 'velas más'} y tenés 15% off.`;

    const missing = FREE_SHIPPING - total;
    $('#shipMsg').textContent = units === 0 ? `Envío gratis desde ${money(FREE_SHIPPING)}`
      : missing > 0 ? `Te faltan ${money(missing)} para el envío gratis`
      : '¡Tu envío es gratis!';
    $('#shipBar').style.width = Math.min(100, total / FREE_SHIPPING * 100) + '%';

    $('#cartList').innerHTML = cart.length === 0
      ? '<li class="empty">Tu carrito está vacío.<br>Elegí una vela que te guste.</li>'
      : cart.map((i, idx) => {
          const p = byId(i.id);
          return `<li>
            <div class="thumb" style="background:${p.bg}">${picture(p)}</div>
            <div>
              <div class="name">${p.name}</div>
              <div class="sub">${sizeOf(p, i.size).label}</div>
              <div class="qty">
                <button data-idx="${idx}" data-d="-1" aria-label="Quitar una">−</button>
                <span>${i.qty}</span>
                <button data-idx="${idx}" data-d="1" aria-label="Agregar una">+</button>
              </div>
            </div>
            <div class="line-price">${money(priceFor(p, i.size) * i.qty)}</div>
          </li>`;
        }).join('');
  }

  const drawer = $('#drawer');
  const scrim = $('#scrim');
  function openCart() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    $('#cartClose').focus();
  }
  function closeCart() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true;
  }

  /* =========================================================
     Eventos
     ========================================================= */
  // Si falta la foto de una vela, se borra la imagen rota y queda el dibujo
  document.addEventListener('error', e => {
    if (e.target.classList && e.target.classList.contains('photo')) e.target.remove();
  }, true);
  // Prender / apagar las velas de la portada
  function toggleCandle(g) {
    const off = g.classList.toggle('off');
    g.setAttribute('aria-pressed', String(!off));
    const name = g.getAttribute('aria-label').split(':')[0];
    g.setAttribute('aria-label', `${name}: tocá para ${off ? 'prenderla' : 'apagarla'}`);
  }
  $('#heroArt').addEventListener('click', e => {
    const g = e.target.closest('.c');
    if (!g) return;
    toggleCandle(g);
    if (e.detail > 0) g.blur(); // con mouse o dedo, sin recuadro de foco
  });
  $('#heroArt').addEventListener('keydown', e => {
    const g = e.target.closest('.c');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleCandle(g); }
  });

  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    currentFam = b.dataset.fam;
    renderFilters();
    renderGrid();
  });

  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) openProduct(card.dataset.id);
  });

  $('#sizes').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    selectedSize = b.dataset.size;
    renderSizes();
  });

  $('#addToCart').addEventListener('click', () => {
    addToCart(selected.id, selectedSize);
    closeProduct();
    toast(`${selected.name} se agregó al carrito`);
  });
  $('#productClose').addEventListener('click', closeProduct);
  dialog.addEventListener('click', e => { if (e.target === dialog) closeProduct(); });

  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  $('#cartList').addEventListener('click', e => {
    const b = e.target.closest('button[data-idx]');
    if (b) changeQty(+b.dataset.idx, +b.dataset.d);
  });

  $('#checkout').addEventListener('click', () => {
    $('#checkoutMsg').textContent = 'Esta es una tienda de demostración: acá iría la pasarela de pago.';
  });

  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    $('#newsMsg').textContent = '¡Gracias! Te vamos a avisar cuando salgan aromas nuevos.';
    e.target.reset();
  });

  /* =========================================================
     Inicio
     ========================================================= */
  $('#heroArt').innerHTML = heroArt();
  $('#careArt').innerHTML = careArt();
  renderFilters();
  renderGrid();
  renderCart();
}
