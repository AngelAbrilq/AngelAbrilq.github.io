/* Carnet colgante (fusión v3, sección Sobre mí): cae al aparecer, se arrastra con física de cuerda
   y al tocarlo gira con efecto de resorte para mostrar el reverso. */
(function () {
  const escena = document.getElementById('carnetEscena');
  const carnet = document.getElementById('carnet');
  const giro = document.getElementById('carnetGiro');
  const linea = document.getElementById('cintaLinea');
  const borde = document.getElementById('cintaBorde');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!escena || !carnet) return;

  const N = 12, GRAVEDAD = 0.6, ROCE = 0.986, ITERACIONES = 14;
  let puntos = [], tramo = 20, ancla = { x: 0, y: 0 };
  let agarre = null, angulo = 0, visible = false, corriendo = false, quieto = 0, cayo = false;

  // Estado del giro (resorte)
  let giroActual = 0, giroVel = 0, giroMeta = 0;
  // Inclinación 3D con el mouse (solo al pasar por encima, sin arrastrar)
  let tilt = { x: 0, y: 0 }, tiltMeta = { x: 0, y: 0 }, encima = false;

  function medir() {
    const w = escena.clientWidth, h = escena.clientHeight, alto = carnet.offsetHeight;
    ancla = { x: w / 2, y: -60 };
    tramo = Math.max(10, (h - alto - 40 - ancla.y) / (N - 1));
  }

  // modo: 'colgando' (quieto) o 'caer' (entra desde arriba, como en el video)
  function iniciar(modo) {
    medir();
    puntos = [];
    for (let i = 0; i < N; i++) {
      let x = ancla.x, y = ancla.y + i * tramo;
      if (modo === 'caer') { x = ancla.x + i * tramo * 0.55; y = ancla.y - i * tramo * 0.35; }
      puntos.push({ x, y, px: x, py: y });
    }
  }

  function paso() {
    for (let i = 1; i < N; i++) {
      const p = puntos[i];
      const vx = (p.x - p.px) * ROCE, vy = (p.y - p.py) * ROCE;
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + GRAVEDAD;
    }
    const u = puntos[N - 1];
    if (agarre) { u.px = u.x; u.py = u.y; u.x = agarre.x; u.y = agarre.y; }
    for (let k = 0; k < ITERACIONES; k++) {
      puntos[0].x = ancla.x; puntos[0].y = ancla.y;
      for (let i = 0; i < N - 1; i++) {
        const a = puntos[i], b = puntos[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const dif = (d - tramo) / d;
        const fijoA = i === 0, fijoB = agarre && i + 1 === N - 1;
        if (fijoA && fijoB) continue;
        if (fijoA) { b.x -= dx * dif; b.y -= dy * dif; }
        else if (fijoB) { a.x += dx * dif; a.y += dy * dif; }
        else { a.x += dx * dif * .5; a.y += dy * dif * .5; b.x -= dx * dif * .5; b.y -= dy * dif * .5; }
      }
    }
    // Resorte del giro: rápido, con un pequeño rebote al final
    const fuerza = (giroMeta - giroActual) * 0.07;
    giroVel = (giroVel + fuerza) * 0.82;
    giroActual += giroVel;
    tilt.x += (tiltMeta.x - tilt.x) * 0.12;
    tilt.y += (tiltMeta.y - tilt.y) * 0.12;
  }

  function dibujar() {
    const d = 'M' + puntos.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L');
    linea.setAttribute('d', d);
    borde.setAttribute('d', d);
    const u = puntos[N - 1], a = puntos[N - 3];
    const objetivo = -Math.atan2(u.x - a.x, u.y - a.y) * 180 / Math.PI;
    angulo += (objetivo - angulo) * 0.35;
    const w = carnet.offsetWidth;
    carnet.style.transform = `translate(${(u.x - w / 2).toFixed(1)}px, ${(u.y - 12).toFixed(1)}px) rotate(${angulo.toFixed(2)}deg)`;

    // Durante el giro la tarjeta se acerca, se inclina y le pasa un brillo
    // avance: qué tan lejos está del final del giro (0 quieto, 1 girando a fondo)
    const avance = Math.min(1, Math.abs(giroMeta - giroActual) / 200);
    const velX = (u.x - u.px);
    giro.style.setProperty('--giro', giroActual.toFixed(2) + 'deg');
    // Cara visible según el ángulo (evita que la foto del frente se vea a través del reverso)
    const vuelta = (((giroActual + tilt.y) % 360) + 360) % 360;
    giro.classList.toggle('atras', vuelta > 90 && vuelta < 270);
    giro.style.setProperty('--escala', (1 + avance * 0.16 + (encima ? 0.03 : 0)).toFixed(3));
    giro.style.setProperty('--inclinar', (avance * -10 + velX * 0.6).toFixed(2) + 'deg');
    giro.style.setProperty('--tx', tilt.x.toFixed(2) + 'deg');
    giro.style.setProperty('--ty', tilt.y.toFixed(2) + 'deg');
    const brillo = -60 + ((giroActual % 360) + 360) % 180 / 180 * 120 + angulo * 1.5 + tilt.y * 3;
    giro.querySelectorAll('.brillo').forEach(b => b.style.setProperty('--brillo', brillo.toFixed(1) + '%'));
    // la lámina holográfica se enciende al girar o al inclinarla y cambia de color con el ángulo
    // solo brilla fuerte mientras gira; al inclinarla apenas un reflejo, para que la foto se vea limpia
    const holo = Math.min(0.8, avance * 1.4 + (Math.abs(tilt.x) + Math.abs(tilt.y)) / 120);
    giro.style.setProperty('--holo', holo.toFixed(3));
    giro.style.setProperty('--hx', (50 + tilt.y * 3 + angulo * 2 + (giroActual % 360) / 6).toFixed(1) + '%');
    giro.style.setProperty('--hy', (50 - tilt.x * 3).toFixed(1) + '%');
  }

  function energia() {
    let e = Math.abs(giroVel) + Math.abs(giroMeta - giroActual) + Math.abs(tiltMeta.x - tilt.x) + Math.abs(tiltMeta.y - tilt.y);
    for (const p of puntos) e += Math.abs(p.x - p.px) + Math.abs(p.y - p.py);
    return e;
  }

  function bucle() {
    if (!visible && !agarre) { corriendo = false; return; }
    paso(); dibujar();
    quieto = energia() < 0.05 && !agarre ? quieto + 1 : 0;
    if (quieto > 60) { corriendo = false; return; }
    requestAnimationFrame(bucle);
  }
  function arrancar() { quieto = 0; if (!corriendo) { corriendo = true; requestAnimationFrame(bucle); } }

  function posLocal(e) {
    const r = escena.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // ----- Arrastrar -----
  let inicio = null, huboArrastre = false;
  carnet.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    carnet.setPointerCapture(e.pointerId);
    const p = posLocal(e), u = puntos[N - 1];
    agarre = { dx: p.x - u.x, dy: p.y - u.y, x: u.x, y: u.y };
    inicio = { x: e.clientX, y: e.clientY };
    huboArrastre = false;
    arrancar();
  });
  carnet.addEventListener('pointermove', (e) => {
    if (!agarre) {
      if (e.pointerType !== 'mouse' || reducido.matches) return;
      const r = carnet.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      tiltMeta = { x: -py * 18, y: px * 24 };
      encima = true;
      arrancar();
      return;
    }
    tiltMeta = { x: 0, y: 0 };
    if (Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 6) huboArrastre = true;
    const p = posLocal(e);
    let x = p.x - agarre.dx, y = p.y - agarre.dy;
    const max = tramo * (N - 1) * 1.35;
    const dx = x - ancla.x, dy = y - ancla.y, d = Math.hypot(dx, dy);
    if (d > max) { x = ancla.x + dx / d * max; y = ancla.y + dy / d * max; }
    agarre.x = x; agarre.y = y;
  });
  const soltar = () => {
    if (!agarre) return;
    agarre = null;
    arrancar();
  };
  carnet.addEventListener('pointerup', () => { const toque = !huboArrastre; soltar(); if (toque) voltear(); });
  carnet.addEventListener('pointercancel', soltar);
  carnet.addEventListener('pointerleave', () => { tiltMeta = { x: 0, y: 0 }; encima = false; arrancar(); });

  // ----- Girar -----
  let ultimoGiro = 0;
  function voltear() {
    // Un toque = media vuelta exacta. Los toques seguidos (doble clic) se ignoran
    // mientras la tarjeta todavía está girando, para que no quede de canto ni al revés.
    const ahora = performance.now();
    if (ahora - ultimoGiro < 700 || Math.abs(giroMeta - giroActual) > 120) return;
    ultimoGiro = ahora;
    giroMeta = Math.round(giroMeta / 180) * 180;
    // vuelta y media con resorte: da una vuelta completa y cae del otro lado
    giroMeta += reducido.matches ? 180 : 540;
    giroVel += reducido.matches ? 6 : 16;   // empujón inicial
    const u = puntos[N - 1];
    u.py += 14;                         // el carnet "salta" hacia arriba
    carnet.classList.remove('volteando'); void carnet.offsetWidth;
    carnet.classList.add('volteando');
    setTimeout(() => carnet.classList.remove('volteando'), 850);
    carnet.setAttribute('aria-pressed', String((giroMeta / 180) % 2 === 1));
    arrancar();
  }
  carnet.addEventListener('click', (e) => { if (e.detail === 0) voltear(); });
  carnet.addEventListener('dblclick', (e) => e.preventDefault()); // teclado: Enter o Espacio

  carnet.addEventListener('keydown', (e) => {
    const f = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 8] }[e.key];
    if (!f) return;
    e.preventDefault();
    const u = puntos[N - 1];
    u.px -= f[0]; u.py -= f[1];
    arrancar();
  });

  // Cae desde arriba la primera vez que la sección aparece
  new IntersectionObserver((entradas) => {
    visible = entradas[0].isIntersecting;
    if (visible && !cayo) {
      cayo = true;
      if (!reducido.matches) iniciar('caer');
      escena.classList.add('listo');
      // cuando termina de caer, la foto se imprime con el escáner
      const espera = reducido.matches ? 0 : 900;
      setTimeout(() => escena.classList.add('imprimiendo'), espera);  // un escáner azul pasa una vez sobre la foto
    }
    if (visible) arrancar();
  }, { threshold: 0.25 }).observe(escena);

  window.addEventListener('resize', () => { iniciar('colgando'); dibujar(); arrancar(); });
  iniciar('colgando');
  dibujar();
})();
