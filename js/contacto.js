/* Tarjeta de contacto: el visitante elige su problema y ve un ejemplo animado de la solución. */
(() => {
  const tarjeta = document.querySelector('.contacto-tarjeta');
  if (!tarjeta) return;
  const en = document.documentElement.lang === 'en';
  const L = (es, ing) => en ? ing : es;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CASOS = [
    { chip: L('Vender más', 'Sell more'), pedido: L('quiero vender más y contestar a tiempo', 'I want to sell more and reply on time'), color: '#5df4a6', pasos: [
      ['💬', L('10:42 p. m. · «¿Tienen disponible?»', '10:42 pm · “Is it in stock?”'), L('Un cliente escribe mientras duermes', 'A customer writes while you sleep')],
      ['⚡', L('Respuesta al instante', 'Instant reply'), L('Recibe precio y fotos sin esperar', 'They get price and photos right away')],
      ['✅', L('Pedido anotado', 'Order saved'), L('En la mañana solo confirmas', 'In the morning you just confirm')]] },
    { chip: L('Ordenar mi tienda', 'Organise my shop'), pedido: L('quiero saber qué tengo y qué falta en mi tienda', 'I want to know what I have in stock'), color: '#b9a7ff', pasos: [
      ['🛒', L('Venta: 1 mochila', 'Sale: 1 backpack'), L('El inventario se descuenta solo', 'Stock updates by itself')],
      ['📦', L('Quedan 3 unidades', '3 units left'), L('Lo ves sin contar a mano', 'No counting by hand')],
      ['🔔', L('Toca pedir', 'Time to reorder'), L('Antes de quedarte sin vender', 'Before you run out')]] },
    { chip: L('Cuidar mis estanques', 'Protect my ponds'), pedido: L('quiero vigilar el agua de mis estanques', 'I want to monitor the water in my ponds'), color: '#63e6ff', pasos: [
      ['💧', L('Estanque 2 · pH 6.1', 'Pond 2 · pH 6.1'), L('El sensor mide el agua', 'The sensor checks the water')],
      ['⚠️', L('Aviso: fuera de rango', 'Alert: out of range'), L('No esperas a ver peces enfermos', 'No waiting for sick fish')],
      ['🐟', L('Actúas a tiempo', 'You act in time'), L('Proteges tu producción', 'You protect your harvest')]] },
    { chip: L('Tener mi página', 'Get my website'), pedido: L('quiero una página para mi negocio', 'I want a website for my business'), color: '#ffc56b', pasos: [
      ['🔎', L('Buscan tu negocio', 'People look you up'), L('Y esta vez sí te encuentran', 'And this time they find you')],
      ['🖼️', L('Ven fotos y precios', 'They see photos and prices'), L('Sin preguntar uno por uno', 'No asking one by one')],
      ['📲', L('Te escriben', 'They message you'), L('Ya decididos a comprar', 'Ready to talk business')]] }
  ];
  const zona = document.createElement('div');
  zona.className = 'idea';
  zona.innerHTML = `<p class="idea-pregunta">${L('¿Qué necesitas resolver? Toca una.', 'What do you need to solve? Tap one.')}</p>
    <div class="idea-chips">${CASOS.map((c, i) => `<button type="button" aria-pressed="false" data-i="${i}" style="--c:${c.color}">${c.chip}</button>`).join('')}</div>
    <ol class="idea-pasos"></ol><span class="idea-nota">${L('Ejemplo de cómo funcionaría', 'Example of how it would work')}</span>`;
  const botones = tarjeta.querySelector('.contacto-tarjeta-botones');
  tarjeta.insertBefore(zona, botones);
  tarjeta.classList.add('viva');
  const lista = zona.querySelector('.idea-pasos'), chips = [...zona.querySelectorAll('button')];
  const wa = botones.querySelector('[data-whatsapp]');
  let actual = 0, elegido = false, visible = false;
  function mostrar(i) {
    actual = i;
    const c = CASOS[i];
    tarjeta.style.setProperty('--caso', c.color);
    chips.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    lista.innerHTML = c.pasos.map((p, k) => `<li style="--n:${k}"><i aria-hidden="true">${p[0]}</i><span><b>${p[1]}</b><small>${p[2]}</small></span></li>`).join('');
    const url = new URL(wa.href);
    url.searchParams.set('text', L('Hola Ángel, ', 'Hi Ángel, ') + c.pedido + '.');
    wa.href = url.href;
  }
  chips.forEach(b => b.addEventListener('click', () => { elegido = true; mostrar(+b.dataset.i); }));
  mostrar(0);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; tarjeta.classList.toggle('en-vista', visible); }, { threshold: .15 }).observe(tarjeta);
  // Pasa de caso sola hasta que la persona elige uno
  if (!quieto) setInterval(() => { if (visible && !elegido && !document.hidden) mostrar((actual + 1) % CASOS.length); }, 5200);
})();
