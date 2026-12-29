/* Equipo de cursores del portafolio anterior, adaptado al v3.
   Después de la entrada solo se ve el ángel: el equipo gira alrededor de él y luego
   escribe tu nombre, el rol y la descripción, y arrastra los botones a su lugar.
   En cada sección arman las piezas: marcos que se estiran, pantallas que se encienden,
   textos que se escriben, tarjetas que se arrastran y logos que se dibujan.
   Cuando no hay nada que construir esperan en un costado con su inicial. */
(function () {
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducido) return;                 // todo visible desde el inicio, sin cursores
  const en = document.documentElement.lang === 'en';

  // ---------- Piezas ----------
  const hero = document.querySelector('#inicio');
  const piezas = [];
  const ya = new Set();
  function agregar(el, tipo, extra) {
    if (!el || ya.has(el)) return;
    ya.add(el);
    piezas.push(Object.assign({ el, tipo, estado: 'pendiente' }, extra || {}));
  }
  // Portada: el ángel queda solo; luego el equipo escribe y trae los botones
  ['.available', 'h1 > span', '.role', '.lead'].forEach(s => hero.querySelectorAll(s).forEach(el => agregar(el, 'escribir')));
  hero.querySelectorAll('.actions .btn').forEach(el => agregar(el, 'arrastrar'));
  agregar(document.querySelector('#bar .brand'), 'marco');
  // Grupos de etiquetas: un cursor las va soltando una por una
  document.querySelectorAll('main .tags').forEach(ul => {
    const items = [...ul.children];
    if (!items.length) return;
    items.forEach(i => ya.add(i));
    piezas.push({ el: items[0], items, tipo: 'etiquetas', estado: 'pendiente' });
  });
  document.querySelectorAll('.description > p:not(.mono), .bio-text > p:not(.kicker), .contacto-tarjeta > p').forEach(el => agregar(el, 'escribir'));
  document.querySelectorAll('.archive > .archive-titulo').forEach(el => agregar(el, 'arrastrar'));
  document.querySelectorAll('.contacto-tarjeta').forEach(el => agregar(el, 'arrastrar'));
  document.querySelectorAll('.contacto-tarjeta:not(.viva) .contacto-tarjeta-botones .btn').forEach(el => agregar(el, 'arrastrar'));
  // Resto de la página: lo que el v2 marcaba para construir, más los títulos de sección
  document.querySelectorAll('main .kicker').forEach(el => { if (!el.closest('#inicio')) agregar(el, 'escribir'); });
  document.querySelectorAll('[data-build]').forEach(el => {
    if (el.closest('#inicio') || ya.has(el)) return;
    const b = el.dataset.build;
    if (b === 'logo') return;                                   // se agrupan abajo
    if (el.matches('.vista')) {                                 // fila de pantallas
      const grupo = el.parentElement;
      const items = [...grupo.querySelectorAll(':scope > .vista[data-build]')];
      items.forEach(i => ya.add(i));
      piezas.push({ el: items[0], items, tipo: 'galeria', estado: 'pendiente' });
      return;
    }
    agregar(el, b === 'text' ? 'escribir' : (b === 'frame' || b === 'resize') ? 'marco' : 'arrastrar');
  });
  const tecs = [...document.querySelectorAll('.tecs .tec')];
  for (let i = 0; i < tecs.length; i += 6) {
    const trozo = tecs.slice(i, i + 6);
    trozo.forEach(t => ya.add(t));
    piezas.push({ el: trozo[0], items: trozo, tipo: 'cuadritos', estado: 'pendiente' });
  }
  piezas.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);

  const partes = (pz) => pz.items || [pz.el];
  piezas.forEach(pz => partes(pz).forEach(el => el.classList.add('pieza-pendiente')));

  // ---------- Capa ----------
  const capa = document.createElement('div');
  capa.className = 'cursores-globales equipo-v3';
  capa.setAttribute('aria-hidden', 'true');
  document.body.appendChild(capa);
  function ajustarCapa() { capa.style.height = document.documentElement.scrollHeight + 'px'; }
  ajustarCapa();
  new ResizeObserver(ajustarCapa).observe(document.body);

  const personas = [
    { nombre: en ? 'Client' : 'Cliente', color: '#3b82f6' },
    { nombre: en ? 'Camila (Design)' : 'Camila (Diseño)', color: '#a855f7' },
    { nombre: 'Mateo (Backend)', color: '#6366f1' },
    { nombre: en ? 'Recruiter' : 'Reclutador', color: '#0ea5e9' },
    { nombre: 'Valentina', color: '#ec4899' },
    { nombre: 'Product owner', color: '#14b8a6' },
    { nombre: 'Andrés (QA)', color: '#f59e0b' },
    { nombre: 'Santiago', color: '#f43f5e' },
  ].slice(0, window.innerWidth < 760 ? 4 : 8);

  const flecha = '<svg viewBox="0 0 24 24"><path d="M3 2 L20 11 L12 13 L8 21 Z"/></svg>';
  const esperar = (ms) => new Promise(r => setTimeout(r, ms));
  const azar = (a, b) => a + Math.random() * (b - a);
  const sx = () => window.scrollX, sy = () => window.scrollY;
  let activos = true, generacion = 0, empezado = false, cierreHecho = false;

  function rectDoc(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + sx(), y: r.top + sy(), w: r.width, h: r.height, top: r.top, bottom: r.bottom };
  }
  function crear(p, i) {
    const el = document.createElement('div');
    el.className = 'cursor';
    el.style.setProperty('--c', p.color);
    el.innerHTML = `${flecha}<span class="onda"></span><span class="etiqueta">${p.nombre}</span><span class="inicial">${p.nombre[0]}</span>`;
    capa.appendChild(el);
    p.el = el;
    const ang = (i / personas.length) * Math.PI * 2 + azar(-0.3, 0.3);
    p.x = window.innerWidth * (0.5 + Math.cos(ang) * 0.55);
    p.y = sy() + window.innerHeight * (0.5 + Math.sin(ang) * 0.55);
    el.style.transitionDuration = '0ms';
    el.style.transform = `translate(${p.x}px, ${p.y}px)`;
  }
  async function mover(p, x, y, dur) {
    const d = Math.hypot(x - p.x, y - p.y);
    dur = dur || Math.min(850, 220 + d * 0.55) * azar(0.85, 1.15);
    p.el.style.transitionDuration = `${dur}ms, 300ms`;
    p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    p.el.classList.toggle('reverse', x > document.documentElement.clientWidth - 150);
    p.x = x; p.y = y;
    await esperar(dur);
  }
  async function clic(p) {
    p.el.classList.remove('clic'); void p.el.offsetWidth;
    p.el.classList.add('clic');
    await esperar(140);
    p.el.classList.remove('clic');
  }
  function crearMarco(p, x, y) {
    const m = document.createElement('div');
    m.className = 'marco';
    m.style.setProperty('--c', p.color);
    m.innerHTML = '<i></i>'.repeat(8) + '<span class="marco-tam"></span>';
    m.style.left = x + 'px'; m.style.top = y + 'px';
    m.style.width = '0px'; m.style.height = '0px';
    capa.appendChild(m);
    return m;
  }
  async function quitarMarco(m, ms = 350) { m.classList.add('saliendo'); await esperar(ms); m.remove(); }
  function guias(r, color, ms = 1100) {
    const extra = 140, lineas = [];
    [r.y, r.y + r.h].forEach(y => { const g = document.createElement('div'); g.className = 'guia h'; g.style.top = y + 'px'; lineas.push(g); });
    [r.x, r.x + r.w].forEach(x => {
      const g = document.createElement('div'); g.className = 'guia v';
      g.style.left = x + 'px'; g.style.top = (r.y - extra) + 'px'; g.style.height = (r.h + extra * 2) + 'px'; lineas.push(g);
    });
    lineas.forEach(g => { g.style.setProperty('--c', color); capa.appendChild(g); });
    requestAnimationFrame(() => lineas.forEach(g => g.classList.add('visible')));
    setTimeout(() => { lineas.forEach(g => g.classList.remove('visible')); setTimeout(() => lineas.forEach(g => g.remove()), 350); }, ms);
  }
  async function trazar(p, r, dur, texto) {
    await mover(p, r.x, r.y);
    await clic(p);
    const m = crearMarco(p, r.x, r.y);
    m.querySelector('.marco-tam').textContent = texto || '';
    guias(r, p.color, dur + 500);
    m.style.transition = `width ${dur}ms cubic-bezier(.65,0,.35,1), height ${dur}ms cubic-bezier(.65,0,.35,1), opacity .35s`;
    void m.offsetWidth;
    m.style.width = r.w + 'px'; m.style.height = r.h + 'px';
    await mover(p, r.x + r.w, r.y + r.h, dur);
    return m;
  }
  const construido = (el) => el.dispatchEvent(new Event('built'));
  function revelarItem(el) {
    if (el.dataset.hecho) return;
    el.dataset.hecho = '1';
    el.classList.remove('pieza-pendiente');
    if (el.matches('.vista')) {
      el.classList.add('vista-armando');
      setTimeout(() => { el.classList.remove('vista-armando'); construido(el); }, 260);
    } else {
      el.classList.remove('tec-entrando'); void el.offsetWidth;
      el.classList.add('tec-entrando');
      clearTimeout(el.finLogo);
      el.finLogo = setTimeout(() => el.classList.remove('tec-entrando'), 1900);
    }
  }
  function libre(pz) {
    if (pz.estado !== 'pendiente') return false;
    const padre = pz.el.parentElement && pz.el.parentElement.closest('.pieza-pendiente, .pieza-trabajo');
    return !padre;
  }
  function terminar(pz) {
    pz.estado = 'lista';
    partes(pz).forEach(el => {
      el.classList.remove('pieza-pendiente', 'pieza-trabajo', 'pieza-escribiendo', 'pieza-arrastrando', 'vista-armando');
      if (!el.dataset.hecho) { el.dataset.hecho = '1'; construido(el); }
    });
    pz.el.style.transform = ''; pz.el.style.transition = ''; pz.el.style.clipPath = ''; pz.el.style.transformOrigin = '';
    if (pz.el.matches('.contacto-tarjeta:not(.viva)') && !cierreHecho) { cierreHecho = true; lanzarEnjambre(pz.el, 3200); }
  }

  // ---- Tipos de trabajo ----
  async function escribir(p, pz) {
    const r = rectDoc(pz.el);
    const linea = Math.min(r.h, 40);
    await mover(p, r.x - 6, r.y + linea * 0.5);
    await clic(p);
    const m = crearMarco(p, r.x - 4, r.y - 4);
    pz.el.classList.add('pieza-trabajo', 'pieza-escribiendo');
    pz.el.style.transition = 'none';
    pz.el.style.clipPath = 'inset(0 100% 0 0)';
    pz.el.classList.remove('pieza-pendiente');
    const largo = (pz.el.textContent || '').trim().length;
    const pasos = Math.max(6, Math.min(40, largo));
    const dur = Math.min(1100, 320 + largo * 9);
    void pz.el.offsetWidth;
    pz.el.style.transition = `clip-path ${dur}ms steps(${pasos}), opacity .2s`;
    pz.el.style.clipPath = 'inset(0 -2% 0 0)';
    m.style.transition = `width ${dur}ms steps(${pasos}), height ${dur}ms ease, opacity .35s`;
    m.style.width = (r.w + 8) + 'px'; m.style.height = (r.h + 8) + 'px';
    m.querySelector('.marco-tam').textContent = en ? 'Text' : 'Texto';
    await mover(p, r.x + r.w, r.y + r.h - Math.min(r.h, 20) * 0.5, dur);
    await esperar(120);
    pz.el.classList.remove('pieza-escribiendo');
    terminar(pz);
    quitarMarco(m);
  }
  async function marco(p, pz) {
    const r = rectDoc(pz.el);
    await mover(p, r.x, r.y);
    await clic(p);
    const m = crearMarco(p, r.x, r.y);
    m.querySelector('.marco-tam').textContent = `${Math.round(r.w)} × ${Math.round(r.h)}`;
    guias(r, p.color, 2000);
    const k = azar(0.62, 0.78), dur = 480;
    m.style.transition = `width ${dur}ms cubic-bezier(.65,0,.35,1), height ${dur}ms cubic-bezier(.65,0,.35,1), opacity .35s`;
    void m.offsetWidth;
    m.style.width = r.w * k + 'px'; m.style.height = r.h * k + 'px';
    await mover(p, r.x + r.w * k, r.y + r.h * k, dur);
    pz.el.classList.add('pieza-trabajo');
    pz.el.style.transition = 'none';
    pz.el.style.transformOrigin = 'top left';
    pz.el.style.transform = `scale(${k.toFixed(3)})`;
    pz.el.classList.remove('pieza-pendiente');
    m.classList.add('activo');
    await esperar(260);
    await clic(p);
    const dur2 = azar(650, 850), curva = 'cubic-bezier(.22,1,.36,1)';
    m.style.transition = `width ${dur2}ms ${curva}, height ${dur2}ms ${curva}, opacity .35s`;
    pz.el.style.transition = `transform ${dur2}ms ${curva}`;
    void m.offsetWidth;
    m.style.width = r.w + 'px'; m.style.height = r.h + 'px';
    pz.el.style.transform = 'scale(1)';
    const tam = m.querySelector('.marco-tam'), t0 = performance.now();
    (function contar() {
      const t = Math.min(1, (performance.now() - t0) / dur2), e = 1 - Math.pow(1 - t, 3), f = k + (1 - k) * e;
      tam.textContent = `${Math.round(r.w * f)} × ${Math.round(r.h * f)}`;
      if (t < 1) requestAnimationFrame(contar);
    })();
    await mover(p, r.x + r.w, r.y + r.h, dur2);
    await esperar(200);
    terminar(pz);
    quitarMarco(m);
  }
  async function arrastrar(p, pz) {
    const r = rectDoc(pz.el);
    const lado = Math.random() < 0.5 ? -1 : 1;
    const lejos = Math.min(220, 90 + r.w * 0.25);
    const dx = lado * azar(lejos * 0.7, lejos), dy = azar(-80, 60);
    const giro = lado * azar(2.5, 6);
    const agarreX = r.w * azar(0.3, 0.7), agarreY = Math.min(r.h * 0.5, 30);
    // 1) la zona donde va a caer se marca con un borde punteado
    const destino = document.createElement('div');
    destino.className = 'destino';
    destino.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;--c:${p.color}`;
    capa.appendChild(destino);
    // 2) el cursor llega y la pieza aparece suelta a un lado, justo bajo él
    pz.el.classList.add('pieza-trabajo');
    await mover(p, r.x + dx + agarreX, r.y + dy + agarreY);
    pz.el.style.transition = 'none';
    pz.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${giro.toFixed(1)}deg) scale(.9)`;
    pz.el.classList.remove('pieza-pendiente');
    pz.el.style.setProperty('--c', p.color);
    void pz.el.offsetWidth;
    pz.el.style.transition = 'transform 220ms cubic-bezier(.34,1.56,.64,1)';
    pz.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${giro.toFixed(1)}deg) scale(.97)`;
    await esperar(200);
    // 3) la agarra: se levanta con sombra
    await clic(p);
    pz.el.classList.add('pieza-arrastrando');
    pz.el.style.transition = 'transform 180ms cubic-bezier(.22,1,.36,1)';
    pz.el.style.transform = `translate(${dx}px, ${dy - 8}px) rotate(${(giro * 0.6).toFixed(1)}deg) scale(1.05)`;
    await esperar(170);
    // 4) la lleva en curva y la suelta con un pequeño rebote
    const dur = azar(620, 820);
    pz.el.style.transition = `transform ${dur}ms cubic-bezier(.34,1.32,.5,1)`;
    pz.el.style.transform = 'translate(0px, 0px) rotate(0deg) scale(1)';
    await mover(p, r.x + agarreX, r.y + agarreY, dur * 0.82);
    await esperar(dur * 0.18);
    await clic(p);
    pz.el.classList.remove('pieza-arrastrando');
    pz.el.classList.add('pieza-soltada');
    destino.classList.add('lleno');
    setTimeout(() => { pz.el.classList.remove('pieza-soltada'); destino.remove(); }, 650);
    terminar(pz);
  }
  async function etiquetas(p, pz) {
    for (const el of pz.items) {
      if (el.dataset.hecho) continue;
      const r = rectDoc(el);
      const dx = azar(-40, 40), dy = azar(-46, -24);
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${azar(-8, 8).toFixed(1)}deg)`;
      el.classList.remove('pieza-pendiente');
      el.style.opacity = '0';
      await mover(p, r.x + dx + r.w / 2, r.y + dy + r.h / 2, 200);
      el.style.opacity = '';
      await clic(p);
      el.style.transition = 'transform 360ms cubic-bezier(.34,1.5,.5,1)';
      el.style.transform = 'none';
      await mover(p, r.x + r.w / 2, r.y + r.h / 2, 300);
      el.dataset.hecho = '1';
      setTimeout(() => { el.style.transition = ''; el.style.transform = ''; }, 380);
    }
    terminar(pz);
  }
  // Ajustar: agarra un borde y mueve un poco una tarjeta, como afinando el diseño
  async function ajustar(p, el) {
    const r = rectDoc(el);
    await mover(p, r.x - 3, r.y - 3);
    await clic(p);
    const m = crearMarco(p, r.x - 3, r.y - 3);
    m.querySelector('.marco-tam').textContent = p.nombre.split(' ')[0];
    m.style.transition = 'width .35s cubic-bezier(.65,0,.35,1), height .35s cubic-bezier(.65,0,.35,1), transform .45s cubic-bezier(.22,1,.36,1), opacity .35s';
    void m.offsetWidth;
    m.style.width = (r.w + 6) + 'px'; m.style.height = (r.h + 6) + 'px';
    await mover(p, r.x + r.w * 0.5, r.y + r.h * 0.5, 350);
    m.classList.add('activo');
    await clic(p);
    const dx = azar(-16, 16), dy = azar(-10, 10);
    el.classList.add('ajustando');
    el.style.transition = 'transform .45s cubic-bezier(.22,1,.36,1)';
    el.style.transform = `translate(${dx}px, ${dy}px)`;
    m.style.transform = `translate(${dx}px, ${dy}px)`;
    await mover(p, p.x + dx, p.y + dy, 450);
    await esperar(320);
    el.style.transform = ''; m.style.transform = '';
    await mover(p, p.x - dx, p.y - dy, 450);
    el.classList.remove('ajustando');
    setTimeout(() => { el.style.transition = ''; }, 460);
    quitarMarco(m);
  }
  const AJUSTABLE = '.vista, .tec, .event, .services details, .contacto-lista li, .proyecto-ficha > div, .monitor, .archive a, .tags li';
  let ultimoAjuste = 0;
  function algoParaAjustar() {
    const vh = innerHeight;
    const lista = [...document.querySelectorAll(AJUSTABLE)].filter(el => {
      if (el.closest('.pieza-pendiente, .pieza-trabajo, .ajustando') || el.matches('.pieza-pendiente')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 30 && r.top > 100 && r.bottom < vh - 80;
    });
    return lista[Math.floor(Math.random() * lista.length)];
  }
  async function galeria(p, pz) {
    for (const [i, el] of pz.items.entries()) {
      if (el.dataset.hecho) continue;
      const r = rectDoc(el);
      const m = await trazar(p, r, 460, `${en ? 'Screen' : 'Pantalla'} 0${i + 1}`);
      m.classList.add('activo');
      el.classList.add('vista-armando');
      el.classList.remove('pieza-pendiente');
      el.dataset.hecho = '1';
      await esperar(280);
      el.classList.remove('vista-armando');
      construido(el);
      await esperar(420);
      quitarMarco(m);
    }
    terminar(pz);
  }
  async function cuadritos(p, pz) {
    for (const el of pz.items) {
      if (el.dataset.hecho) continue;
      if (!el.offsetWidth) { el.dataset.hecho = '1'; el.classList.remove('pieza-pendiente'); continue; }
      const r = rectDoc(el);
      await mover(p, r.x - 2, r.y - 2, Math.min(420, 160 + Math.hypot(r.x - p.x, r.y - p.y) * 0.4));
      await clic(p);
      const m = crearMarco(p, r.x - 2, r.y - 2);
      const nombre = el.querySelector('.tec-nombre');
      m.querySelector('.marco-tam').textContent = nombre ? nombre.textContent : '';
      m.style.transition = 'width 220ms cubic-bezier(.65,0,.35,1), height 220ms cubic-bezier(.65,0,.35,1), opacity .35s';
      void m.offsetWidth;
      m.style.width = (r.w + 4) + 'px'; m.style.height = (r.h + 4) + 'px';
      await mover(p, r.x + r.w * 0.85, r.y + r.h * 0.8, 220);
      revelarItem(el);
      await esperar(150);
      quitarMarco(m, 250);
    }
    terminar(pz);
  }
  async function construir(p, pz) {
    pz.estado = 'trabajando';
    pz.el.style.setProperty('--c', p.color);
    try {
      if (pz.tipo === 'escribir') await escribir(p, pz);
      else if (pz.tipo === 'marco') await marco(p, pz);
      else if (pz.tipo === 'galeria') await galeria(p, pz);
      else if (pz.tipo === 'cuadritos') await cuadritos(p, pz);
      else if (pz.tipo === 'etiquetas') await etiquetas(p, pz);
      else await arrastrar(p, pz);
    } catch (e) { terminar(pz); }
  }
  function siguientePieza() {
    const vh = window.innerHeight;
    let mejor = null, mejorD = Infinity;
    for (const pz of piezas) {
      if (pz.estado !== 'pendiente') continue;
      const r = pz.el.getBoundingClientRect();
      if (r.bottom < 0) { terminar(pz); continue; }
      if (!libre(pz)) continue;
      if (!r.width && !r.height) continue;
      if (r.top > vh * 0.92 || r.bottom < vh * 0.05) continue;
      if (r.top < mejorD) { mejorD = r.top; mejor = pz; }
    }
    return mejor;
  }
  async function seleccionar(p, el) {
    const r = rectDoc(el);
    await mover(p, r.x - 3, r.y - 3);
    await clic(p);
    const m = crearMarco(p, r.x - 3, r.y - 3);
    m.querySelector('.marco-tam').textContent = p.nombre.split(' ')[0];
    guias({ x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 }, p.color, 1200);
    m.style.transition = 'width .4s cubic-bezier(.65,0,.35,1), height .4s cubic-bezier(.65,0,.35,1), opacity .35s';
    void m.offsetWidth;
    m.style.width = (r.w + 6) + 'px'; m.style.height = (r.h + 6) + 'px';
    await mover(p, r.x + r.w + 3, r.y + r.h + 3, 400);
    m.classList.add('activo');
    await esperar(azar(400, 800));
    quitarMarco(m);
  }

  // Punto de espera: el equipo se queda quieto en un costado, fuera del texto
  function puntoEspera(p) {
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const i = personas.indexOf(p), n = personas.length;
    const margen = (vw - Math.min(1350, vw * 0.86)) / 2;
    if (margen >= 64) {
      const gap = 40;
      return { x: vw - margen / 2 - 12, y: sy() + vh / 2 - (n - 1) * gap / 2 + i * gap };
    }
    const wa = document.querySelector('#waFlotante');
    const arriba = wa && !wa.hidden && wa.offsetWidth ? wa.getBoundingClientRect().top - 34 : vh - 66;
    return { x: vw - 48 - (n - 1 - i) * 30, y: sy() + arriba };
  }
  function salirDeEspera(p) {
    if (!p.aparcado) return;
    p.aparcado = false;
    p.el.classList.remove('aparcado');
  }
  async function aparcar(p) {
    if (p.aparcado) { await esperar(220); return; }
    const d = puntoEspera(p);
    await mover(p, d.x, d.y, Math.min(900, 380 + Math.hypot(d.x - p.x, d.y - p.y) * 0.4));
    if (siguientePieza()) return;
    p.aparcado = true;
    p.el.classList.add('aparcado');
  }
  function recolocar() {
    personas.forEach(p => {
      if (!p.aparcado || !p.el) return;
      const d = puntoEspera(p);
      p.el.style.transitionDuration = '0ms, 300ms';
      p.el.style.transform = `translate(${d.x}px, ${d.y}px)`;
      p.x = d.x; p.y = d.y;
    });
  }
  window.addEventListener('scroll', recolocar, { passive: true });
  window.addEventListener('resize', recolocar);

  // Enjambre: todos convergen y giran alrededor de un punto (el ángel al inicio, el contacto al final)
  let enjambre = null;
  function lanzarEnjambre(el, ms) {
    const r = rectDoc(el);
    const radio = Math.max(70, Math.min(r.w, r.h) * 0.36);
    enjambre = { x: r.x + r.w / 2, y: r.y + r.h / 2, rx: radio, ry: radio, hasta: Date.now() + ms, t0: 0, listos: 0 };
  }
  // Anillo punteado que se dibuja mientras el equipo gira
  function anillo(e, ms) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const R = e.rx, pad = 30, size = (R + pad) * 2;
    svg.setAttribute('class', 'anillo-equipo');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.style.cssText = `left:${e.x - size / 2}px;top:${e.y - size / 2}px;width:${size}px;height:${size}px`;
    svg.innerHTML = `<circle cx="${size / 2}" cy="${size / 2}" r="${R}" pathLength="1"/><circle class="b" cx="${size / 2}" cy="${size / 2}" r="${R}" pathLength="1"/>`;
    capa.appendChild(svg);
    setTimeout(() => svg.classList.add('fuera'), ms - 450);
    setTimeout(() => svg.remove(), ms + 200);
  }
  async function orbitar(p, i) {
    const e = enjambre, n = personas.length;
    const base = (i / n) * Math.PI * 2 - Math.PI / 2;
    // 1) cada uno llega a su lugar en el círculo
    await mover(p, e.x + Math.cos(base) * e.rx, e.y + Math.sin(base) * e.ry, 650 + i * 45);
    e.listos++;
    if (e.listos === 1) anillo(e, Math.max(900, e.hasta - Date.now()));
    while (e.listos < n && Date.now() < e.hasta) await esperar(30);
    if (!e.t0) e.t0 = performance.now();
    // 2) giran juntos a velocidad constante (rAF, sin saltos)
    p.el.style.transitionDuration = '0ms, 300ms';
    await new Promise(fin => {
      (function paso(t) {
        if (enjambre !== e || !activos || Date.now() >= e.hasta) return fin();
        const a = base + (t - e.t0) / 1000 * 1.9;
        const x = e.x + Math.cos(a) * e.rx, y = e.y + Math.sin(a) * e.ry;
        p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        p.x = x; p.y = y;
        requestAnimationFrame(paso);
      })(performance.now());
    });
    if (enjambre === e && Date.now() >= e.hasta) {
      // 3) clic de todos a la vez y se abren hacia afuera para ir a trabajar
      clic(p);
      enjambre = e.fin ? enjambre : null;
    }
  }
  // En el celular dos del equipo siguen paseando con su nombre, para que se vean
  async function pasear(p) {
    salirDeEspera(p);
    const i = personas.indexOf(p);
    await mover(p, azar(16, window.innerWidth - 150), sy() + window.innerHeight * azar(i ? .5 : .2, i ? .82 : .48), 1100);
    if (Math.random() < .4) await clic(p);
    await esperar(azar(900, 2200));
  }
  const presentacion = [];
  async function trabajar(p, gen) {
    while (activos && gen === generacion) {
      if (document.hidden) { await esperar(800); continue; }
      if (enjambre && Date.now() < enjambre.hasta) { salirDeEspera(p); await orbitar(p, personas.indexOf(p)); continue; }
      const pz = siguientePieza();
      if (pz) { salirDeEspera(p); await construir(p, pz); }
      else if (presentacion.length) { salirDeEspera(p); const el = presentacion.shift(); const r = el.getBoundingClientRect(); if (r.bottom > 60 && r.top < innerHeight - 60) await seleccionar(p, el); }
      else if (Date.now() - ultimoAjuste > 4200 && Math.random() < 0.35 && (pz2 => pz2)(algoParaAjustar())) {
        ultimoAjuste = Date.now(); salirDeEspera(p);
        const el = algoParaAjustar(); if (el) await ajustar(p, el);
      }
      else if (window.innerWidth < 760 && personas.indexOf(p) < 2) { await pasear(p); }
      else { await aparcar(p); continue; }
      const top = sy(), bajo = sy() + window.innerHeight;
      if (p.y < top - 50 || p.y > bajo + 50) {
        p.el.style.transitionDuration = '0ms, 300ms';
        p.y = p.y < top ? top + 80 : bajo - 80;
        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
      }
    }
  }
  function encender() {
    generacion++;
    capa.classList.remove('oculto');
    personas.forEach((p, i) => { if (!p.el) crear(p, i); trabajar(p, generacion); });
  }
  function mostrarTodo() {
    piezas.forEach(pz => { if (pz.estado !== 'lista') terminar(pz); });
    capa.querySelectorAll('.marco, .guia').forEach(m => m.remove());
  }

  // El botón "Cursores" del v2 enciende y apaga al equipo
  document.addEventListener('aa:cursors', (e) => {
    const valor = !!e.detail;
    if (valor === activos) return;
    activos = valor;
    if (activos) { if (empezado) encender(); }
    else { generacion++; capa.classList.add('oculto'); mostrarTodo(); }
  });
  // "Repetir montaje" y los logos que eliges en la cuadrícula se vuelven a armar
  document.addEventListener('aa:rebuild', (e) => {
    if (!activos) return;
    for (const el of e.detail || []) {
      const pz = piezas.find(z => z.el === el || (z.items && z.items.includes(el)));
      if (!pz || pz.estado === 'trabajando') continue;
      const cuales = pz.items ? pz.items.filter(i => e.detail.includes(i)) : [pz.el];
      cuales.forEach(i => { delete i.dataset.hecho; i.classList.add('pieza-pendiente'); });
      pz.estado = 'pendiente';
    }
  });

  function empezar() {
    if (empezado) return;
    empezado = true;
    ajustarCapa();
    const arte = document.querySelector('#art');
    if (arte && arte.getBoundingClientRect().bottom > 0 && scrollY < innerHeight * 0.5) {
      lanzarEnjambre(arte, 2300);
    }
    if (activos) encender();
  }
  const intro = document.querySelector('#splash');
  if (intro && !intro.hidden) document.addEventListener('aa:intro-fin', () => setTimeout(empezar, 250), { once: true });
  else setTimeout(empezar, 400);
  window.addEventListener('load', ajustarCapa);
})();
