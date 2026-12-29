/* Edificio «Proyectos». Cada piso es una oficina donde los agentes de IA (o los módulos
   del sistema) aparecen como personas con nombre y se pasan el trabajo.
   La actividad es una recreación. Son reales el reloj, el cielo según la hora,
   los horarios programados y la fecha del último cambio en los repositorios públicos. */
(function () {
  const raiz = document.getElementById('edificio');
  if (!raiz) return;
  const en = document.documentElement.lang === 'en';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = (es, ing) => en ? ing : es;
  const colombia = () => new Date(Date.now() - 5 * 3600e3); // UTC-5, sin horario de verano
  const DIA_MS = 60000;
  let horaCiclo = colombia().getUTCHours() + colombia().getUTCMinutes() / 60;
  const hora = () => horaCiclo;
  const momento = h => h >= 5 && h < 7 ? L('Amanece', 'Sunrise') : h >= 7 && h < 16 ? L('De día', 'Daytime') : h >= 16 && h < 18.5 ? L('Atardece', 'Sunset') : L('De noche', 'Night time');

  // ---------- Contenido ----------
  // p(nombre, puesto, qué hace, lo que dice, línea de bitácora, [piel, pelo, camisa, peinado, gafas])
  const p = (nombre, rol, hace, dice, log, look) => ({ nombre, rol, hace, dice, log, look });
  const PISOS = [
    { id: 'nexus', stack: ['Claude','Cloudflare Workers','WhatsApp','Gmail','Telegram'], num: '4', color: '#467aff', nombre: 'Nexus',
      lema: L('Que tu negocio responda aunque estés ocupado', 'Your business replies even when you are busy'),
      texto: L('¿Se te van clientes por no contestar a tiempo? Te hago la página, el catálogo o las reservas, con un asistente que atiende tu WhatsApp.', 'Losing customers because you reply late? I build your website, catalogue or bookings, with an assistant that handles your WhatsApp.'),
      datos: [[L('Programado', 'Scheduled'), L('Lun a vie, 7:30 a. m.', 'Mon–Fri, 7:30 a.m.')], [L('Estado', 'Status'), L('Buscando primeros clientes', 'Looking for first clients')]],
      proxima: [7, 30, true],
      equipo: [
        p('Camila', L('Rastreadora', 'Scout'), L('Busca negocios de la región que todavía atienden todo a mano y revisa sus datos públicos.', 'Finds local businesses that still do everything by hand and checks their public details.'), L('¡Encontré un negocio!', 'Found a business!'), L('revisa los datos públicos de un negocio', 'checks a business’s public details'), ['#c98e68', '#2a1a14', '#467aff', 'largo', 0]),
        p('Mateo', L('Redactor', 'Writer'), L('Escribe un mensaje propio para cada negocio, sin prometer lo que no existe.', 'Writes a specific message for each business, with no made-up promises.'), L('Escribiendo el mensaje…', 'Writing the message…'), L('redacta un mensaje a la medida', 'writes a tailored message'), ['#e3b08c', '#4b2f1d', '#2fbf9b', 'corto', 1]),
        p('Laura', L('Correo', 'Mailer'), L('Envía pocos correos al día y deja de escribir a quien lo pida.', 'Sends only a few emails a day and stops whenever someone asks.'), L('Enviado, sin pasarme', 'Sent, within limits'), L('envía un correo dentro del límite diario', 'sends one email within the daily cap'), ['#8d5a3c', '#140e0c', '#ff9f43', 'mono', 0]),
        p('Sofía', L('Recepción', 'Front desk'), L('Contesta el WhatsApp con Claude. Si yo escribo en el chat, ella se calla.', 'Answers WhatsApp with Claude. If I type in the chat, she goes quiet.'), L('¡Hola! ¿En qué le ayudo?', 'Hi! How can I help?'), L('responde una pregunta por WhatsApp', 'answers a WhatsApp question'), ['#d9a07a', '#7a3b22', '#b57bff', 'largo', 1]),
        p('Andrés', L('Avisos', 'Alerts'), L('Me avisa al celular lo que necesita una persona y me entrega un resumen.', 'Pings my phone when a human is needed and sends me a summary.'), L('Ángel, hay algo para ti', 'Ángel, this one’s yours'), L('avisa por Telegram que hay algo por decidir', 'flags a decision on Telegram'), ['#b97f57', '#1c1c22', '#ff6b81', 'gorra', 0])
      ] },
    { id: 'morralito', stack: ['Claude','Cloudflare Workers','WhatsApp','Buffer','Telegram'], num: '3', color: '#ffac52', nombre: 'Morralito',
      lema: L('Morrales y loncheras con envío gratis', 'Backpacks and lunch bags, free shipping'),
      texto: L('Eliges, confirmamos que haya y te llega a la puerta, con envío gratis en 12 ciudades de Colombia. ¿Quieres una tienda así, sin llenar una bodega? También la hago.', 'You choose, we confirm stock and it arrives at your door, with free shipping to 12 Colombian cities. Want a shop like this, without a warehouse? I build those too.'),
      datos: [[L('Programado', 'Scheduled'), L('Todos los días, 7:30 a. m.', 'Daily, 7:30 a.m.')], [L('Estado', 'Status'), L('En pruebas', 'In testing')]],
      proxima: [7, 30, false],
      equipo: [
        p('Isabella', L('Catálogo', 'Catalogue'), L('Arma la ficha de cada producto con los datos del proveedor, su precio y el envío.', 'Builds each product page from supplier data, with price and shipping.'), L('Ficha nueva lista', 'New listing ready'), L('arma la ficha de un producto', 'builds a product page'), ['#e8b796', '#5a2e17', '#ffac52', 'mono', 1]),
        p('Julián', L('Publicista', 'Marketer'), L('Prepara videos cortos y los deja programados en las redes.', 'Makes short videos and schedules them on social media.'), L('¡Este video queda brutal!', 'This video slaps!'), L('programa un video corto', 'schedules a short video'), ['#a76a47', '#15100e', '#ef5da8', 'rizos', 0]),
        p('Mariana', L('Recepción', 'Front desk'), L('Responde dudas, toma el pedido y los datos de entrega.', 'Answers questions, takes the order and delivery details.'), L('Anoto su pedido', 'Taking your order'), L('toma un pedido de ejemplo', 'takes a sample order'), ['#d69a73', '#2b1710', '#55c2ff', 'largo', 0]),
        p('Tomás', L('Existencias', 'Stock'), L('Revisa que el proveedor tenga unidades antes de permitir un cobro.', 'Makes sure the supplier has units before any payment is allowed.'), L('Contando unidades…', 'Counting units…'), L('consulta las existencias del proveedor', 'checks supplier stock'), ['#c48a62', '#3a2416', '#7bd66f', 'corto', 1]),
        p('Paula', L('Pedidos', 'Orders'), L('Prepara la orden de compra y espera mi aprobación. Sin ella no se compra nada.', 'Prepares the purchase order and waits for my approval. Nothing is bought without it.'), L('Espero tu aprobación', 'Waiting for your OK'), L('deja la orden lista para que yo la apruebe', 'leaves the order ready for my approval'), ['#9a6242', '#0f0b0a', '#f4d35e', 'rizos', 0])
      ] },
    { id: 'mega', stack: ['PHP','Laravel','MySQL','Tailwind CSS','Alpine.js'], num: '2', color: '#a995ff', nombre: 'Mega Uni Store', repo: 'Mega_Uni_Store', enlace: '#mega',
      lema: L('Saber qué tienes, qué vendiste y qué falta', 'Know what you have, sold and need'),
      texto: L('Cada venta descuenta el inventario sola y queda registrado quién hizo qué. Se acaban las cuentas que no cuadran. Aquí cada persona es una parte del sistema.', 'Every sale updates stock by itself and records who did what. No more totals that do not add up. Here each person is a part of the system.'),
      datos: [[L('Pruebas', 'Tests'), L('493 automatizadas', '493 automated')], ['Stack', 'Laravel · MySQL']],
      equipo: [
        p('Diego', L('Caja', 'Till'), L('Punto de venta: registra la venta y el turno de caja.', 'Point of sale: records the sale and the cash shift.'), L('¡Venta registrada!', 'Sale recorded!'), L('registra una venta de ejemplo', 'records a sample sale'), ['#d9a07a', '#1d1512', '#a995ff', 'corto', 0]),
        p('Lucía', L('Kardex', 'Ledger'), L('Anota cada movimiento y calcula el saldo del producto.', 'Logs every movement and computes the product balance.'), L('El saldo cuadra', 'Balance checks out'), L('anota el movimiento y el nuevo saldo', 'logs the movement and new balance'), ['#e8b796', '#8a4a20', '#4fd1c5', 'largo', 1]),
        p('Felipe', L('Devoluciones', 'Returns'), L('Permite devolver solo una parte de la venta sin descuadrar el inventario.', 'Returns part of a sale without breaking the stock count.'), L('Devolución parcial, ok', 'Partial return, OK'), L('cuadra una devolución parcial', 'reconciles a partial return'), ['#8d5a3c', '#120d0b', '#ff8a5b', 'gorra', 0]),
        p('Gabriela', L('Reportes', 'Reports'), L('Arma los reportes y muestra a cada quien solo lo que su rol permite.', 'Builds reports and shows each person only what their role allows.'), L('Reporte actualizado', 'Report updated'), L('actualiza el reporte', 'updates the report'), ['#c98e68', '#33140f', '#6f98ff', 'mono', 1])
      ] },
    { id: 'aqua', stack: ['ESP32','Django REST','MySQL','Chart.js','Python'], num: '1', color: '#55eaca', nombre: 'SIGMAP Aqua', repo: 'Sigmap_aqua', enlace: '#aqua',
      lema: L('Agricultura 4.0 para estanques', 'Agriculture 4.0 for ponds'),
      texto: L('Vigila el agua de tu producción piscícola y avisa cuando algo se sale de lo normal, para actuar antes de perder peces. Prototipo hecho en equipo en el SENA.', 'Watches the water of your fish farm and warns when something is off, so you act before losing fish. Prototype built by a SENA team.'),
      datos: [[L('Mi rol', 'My role'), L('Líder y backend', 'Lead and backend')], ['Stack', 'Django REST · ESP32']],
      equipo: [
        p('Esteban', L('Sensor ESP32', 'ESP32 sensor'), L('El ESP32 toma las lecturas de pH, temperatura y turbidez y las envía.', 'The ESP32 reads pH, temperature and turbidity and sends them.'), L('Midiendo el estanque', 'Reading the pond'), L('envía una lectura de ejemplo', 'sends a sample reading'), ['#b97f57', '#201512', '#55eaca', 'gorra', 0]),
        p('Juliana', 'API', L('La API en Django REST recibe y valida cada lectura.', 'The Django REST API receives and validates each reading.'), L('Lectura válida', 'Valid reading'), L('valida la lectura', 'validates the reading'), ['#e3b08c', '#5b2a14', '#ffac52', 'largo', 1]),
        p('Martín', L('Base de datos', 'Database'), L('MySQL guarda el historial de cada estanque.', 'MySQL keeps the history of each pond.'), L('Guardado en MySQL', 'Saved to MySQL'), L('guarda el dato en el historial', 'stores it in history'), ['#9a6242', '#0f0b0a', '#6f98ff', 'corto', 0]),
        p('Sara', L('Panel', 'Dashboard'), L('Dibuja las curvas y avisa si una lectura sale de rango o un sensor deja de reportar.', 'Plots the curves and warns on out-of-range readings or silent sensors.'), L('Todo en rango', 'All in range'), L('revisa el rango y actualiza la curva', 'checks the range and updates the chart'), ['#d69a73', '#161018', '#ef5da8', 'rizos', 0])
      ] },
    { id: 'direccion', stack: ['Claude Code','Telegram',L('Agentes especializados','Specialised agents')], num: L('PB', 'G'), color: '#e8ecf6', nombre: L('Dirección', 'Control room'),
      lema: L('Mi oficina: quién coordina y quién decide', 'My office: who coordinates, who decides'),
      texto: L('La planta baja conecta los pisos. Doy la orden, Claudia reparte el trabajo, otro agente lo revisa y lo importante vuelve a mí.', 'The ground floor connects the others. I give the order, Claudia splits the work, another agent reviews it and anything important comes back to me.'),
      datos: [[L('Programado', 'Scheduled'), L('Todos los días, 7:30 a. m.', 'Daily, 7:30 a.m.')], [L('Regla', 'Rule'), L('Los pagos los apruebo yo', 'I approve payments')]],
      proxima: [7, 30, false],
      equipo: [
        p(L('Ángel (yo)', 'Ángel (me)'), L('Dirección', 'Director'), L('Doy la orden («trabajen») y apruebo lo que necesita una decisión mía.', 'I give the order (“get to work”) and approve whatever needs my decision.'), L('¡A trabajar, equipo!', 'Let’s get to work!'), L('arranca una ronda de trabajo', 'starts a work round'), ['#c98e68', '#17100d', '#f6f7fa', 'corto', 0]),
        p('Claudia', L('Orquestadora', 'Orchestrator'), L('Divide el trabajo y llama al agente de cada área, uno a la vez.', 'Splits the work and calls each area’s agent, one at a time.'), L('Yo lo reparto', 'I’ll hand it out'), L('entrega una tarea a un piso', 'hands a task to a floor'), ['#d9a07a', '#6b2b1a', '#467aff', 'mono', 1]),
        p('Ricardo', L('Evaluador', 'Reviewer'), L('Revisa lo que hizo otro agente y lo devuelve si falla, con un máximo de vueltas.', 'Reviews another agent’s work and sends it back if it fails, with a cap on rounds.'), L('Déjame revisar eso', 'Let me check that'), L('revisa la entrega', 'reviews the delivery'), ['#a76a47', '#8b8b94', '#7bd66f', 'corto', 1]),
        p('Elena', L('Informes', 'Reports'), L('Me cuenta qué se hizo y qué quedó esperando mi decisión.', 'Tells me what got done and what is waiting on my decision.'), L('Informe enviado', 'Report sent'), L('me envía el resumen', 'sends me the summary'), ['#e8b796', '#3a1d12', '#c399ff', 'largo', 0])
      ] }
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Dibujo ----------
  function caja(c, x, y, w, h, r, color) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = color; c.fill(); }
  function poli(c, pts, color) { c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fillStyle = color; c.fill(); }
  function circulo(c, x, y, r, color) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = color; c.fill(); }
  function tono(hex, f) { const n = parseInt(hex.slice(1), 16); return `rgb(${[16, 8, 0].map(s => Math.min(255, Math.round((n >> s & 255) * f))).join(',')})`; }

  // Persona con los pies en (x, y). o: {t, anda, sentado, teclea, saluda, carpeta, espalda, lado, resalta}
  function persona(c, x, y, s, look, o) {
    const [piel, pelo, camisa, peinado, gafas] = look;
    const t = o.t || 0, paso = o.anda ? Math.sin(t / 95) : 0;
    c.save(); c.translate(x, y); c.scale(s * (o.lado || 1), s);
    if (!o.sentado) { c.fillStyle = '#0006'; c.beginPath(); c.ellipse(0, 0, 19, 7, 0, 0, 7); c.fill(); }
    if (o.resalta) { c.strokeStyle = camisa; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 26, 11, 0, 0, 7); c.stroke(); }
    const sube = o.anda ? Math.abs(paso) * 3 : Math.sin(t / 700 + x) * .8;
    if (!o.sentado) for (const k of [-1, 1]) { // muslo, rodilla que se dobla y zapato
      const giro = k * paso * .5, rodilla = o.anda ? Math.max(0, -k * Math.cos(t / 95)) * .9 : 0;
      c.save(); c.translate(k * 7, -30); c.rotate(giro);
      caja(c, -5.5, -1, 11, 17, 5, '#2b3350');
      c.translate(0, 14); c.rotate(rodilla);
      caja(c, -4.8, -2, 9.6, 16, 4.5, '#252c47'); caja(c, -6, 11, 15, 7, 3.5, '#0c0f18'); c.restore();
    }
    c.translate(0, -sube);
    const brazo = (k, ang) => { // hombro y codo
      c.save(); c.translate(k * 15, -56); c.rotate(ang);
      caja(c, -5, -2, 10, 15, 5, tono(camisa, .82));
      c.translate(0, 11); c.rotate(o.teclea ? -k * (.55 + Math.sin(t / 55 + k) * .12) : o.anda ? -.25 : -k * .06);
      caja(c, -4.2, -1, 8.4, 13, 4, tono(camisa, .72)); circulo(c, 0, 13, 5, piel); c.restore();
    };
    if (o.saluda) brazo(1, -2.5 + Math.sin(t / 110) * .35); else brazo(1, o.carpeta ? -1.1 : o.teclea ? -.5 + Math.sin(t / 60) * .18 : -.12 - paso * .5);
    brazo(-1, o.teclea ? .5 - Math.sin(t / 60 + 2) * .18 : .12 + paso * .5);
    caja(c, -16, -62, 32, 36, 12, camisa);
    caja(c, 6, -58, 8, 28, 5, '#0000001f');
    if (!o.espalda) poli(c, [[-6, -62], [6, -62], [0, -53]], tono(camisa, .7));
    caja(c, -4.5, -67, 9, 8, 3, tono(piel, .85));
    c.save(); c.translate(0, -62); // la cabeza se ladea y mira a los lados
    c.rotate(o.anda ? paso * .03 : Math.sin(t / 1300 + x) * .05);
    c.translate(o.anda || o.teclea ? 0 : Math.sin(t / 2100 + y) * 1.5, 62);
    if (peinado === 'largo') caja(c, -18, -92, 36, 40, 15, pelo);
    circulo(c, 0, -78, 16.5, piel);
    if (o.espalda) circulo(c, 0, -80, 17, pelo);
    else {
      c.beginPath(); c.arc(0, -80, 17, Math.PI * .96, Math.PI * 2.04); c.quadraticCurveTo(6, -86, -17, -77); c.fillStyle = pelo; c.fill();
      const parpadea = (t + Math.abs(x) * 37) % 3800 < 130;
      for (const k of [-6, 6]) parpadea ? caja(c, k - 2.5, -76, 5, 1.6, 0, '#14100f') : circulo(c, k + 1, -75, 2.4, '#14100f');
      if (gafas) { c.strokeStyle = '#dfe6ff'; c.lineWidth = 1.5; c.beginPath(); c.arc(-5, -75, 5.6, 0, 7); c.moveTo(12.6, -75); c.arc(7, -75, 5.6, 0, 7); c.stroke(); }
      c.strokeStyle = '#6b2f26'; c.lineWidth = 1.6; c.beginPath(); c.arc(1, -70.5, 4, .25, Math.PI - .25); c.stroke();
      for (const k of [-10, 11]) circulo(c, k, -70, 2.6, '#ff7a7a44');
    }
    if (peinado === 'mono') circulo(c, 0, -100, 8.5, pelo);
    if (peinado === 'rizos') for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); circulo(c, Math.cos(a) * 15, -80 + Math.sin(a) * 15, 7.5, pelo); }
    if (peinado === 'gorra') { c.beginPath(); c.arc(0, -82, 17.5, Math.PI, 0); c.fillStyle = camisa; c.fill(); caja(c, 2, -85, 24, 5, 2.5, tono(camisa, .75)); }
    c.restore();
    if (o.carpeta) { c.save(); c.translate(24, -42); c.rotate(-.15); caja(c, -9, -8, 22, 17, 3, '#f6f7fa'); caja(c, -9, -12, 10, 6, 2, '#f6f7fa'); caja(c, -5, -3, 14, 2.4, 1, camisa); caja(c, -5, 2, 10, 2.4, 1, '#9aa3bb'); c.restore(); }
    c.restore();
  }

  function etiqueta(c, x, y, texto, color, tam) {
    c.font = `700 ${tam}px DM, Arial, sans-serif`;
    const w = c.measureText(texto).width + tam * 1.9, h = tam * 1.7;
    caja(c, x - w / 2, y, w, h, h / 2, '#05070ce6');
    circulo(c, x - w / 2 + tam * .75, y + h / 2, tam * .24, color);
    c.fillStyle = '#f6f7fa'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(texto, x - w / 2 + tam * 1.25, y + h / 2 + 1);
  }
  function globo(c, x, y, texto, tam, limite) {
    c.font = `700 ${tam}px DM, Arial, sans-serif`;
    const w = c.measureText(texto).width + tam * 1.8, h = tam * 2.2;
    const gx = Math.min(Math.max(x - w / 2, limite[0] + 8), limite[0] + limite[2] - w - 8);
    caja(c, gx, y - h, w, h, 12, '#f6f7fa'); poli(c, [[x - 7, y - 1], [x + 7, y - 1], [x, y + 9]], '#f6f7fa');
    c.fillStyle = '#080a10'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(texto, gx + tam * .9, y - h / 2 + 1);
  }
  function cielo(c, x, y, w, h) {
    const d = hora(), noche = d >= 18 || d < 6, tarde = d >= 16 && d < 18;
    const g = c.createLinearGradient(0, y, 0, y + h);
    (noche ? ['#070b22', '#1a2350'] : tarde ? ['#3b3a7a', '#ff9e6b'] : ['#4d9bff', '#bfe0ff']).forEach((col, i) => g.addColorStop(i, col));
    c.fillStyle = g; c.fillRect(x, y, w, h);
    if (noche) { for (let i = 0; i < 9; i++) circulo(c, x + (i * 37.7) % w, y + (i * 19.3) % (h * .6), 1.1, '#fff9'); circulo(c, x + w * .78, y + h * .24, 7, '#f4f1d8'); }
    else circulo(c, x + w * .78, y + h * (tarde ? .5 : .24), 8, '#ffe27a');
    for (let i = 0, bx = x; bx < x + w; i++) { // ciudad al fondo
      const bw = 12 + (i * 7) % 11, bh = h * (.22 + ((i * 13) % 9) / 30);
      c.fillStyle = noche ? '#05071a' : '#20315e'; c.fillRect(bx, y + h - bh, Math.min(bw, x + w - bx), bh);
      if (noche && i % 2 && bx + 6 < x + w) { c.fillStyle = '#ffd87a'; c.fillRect(bx + 3, y + h - bh + 5, 3, 4); }
      bx += bw + 1;
    }
  }

  // ---------- Fachada: la oficina vista desde la calle ----------
  function Fachada(piso, lienzo) {
    const c = lienzo.getContext('2d');
    return {
      lienzo,
      dibujar(t) {
        const d = Math.min(devicePixelRatio || 1, 2), w = lienzo.clientWidth, h = lienzo.clientHeight;
        if (!w) return;
        if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); }
        c.setTransform(d, 0, 0, d, 0, 0);
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, tono(piso.color, .28)); g.addColorStop(1, '#0d111d'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        const n = Math.min(piso.equipo.length, Math.max(3, Math.floor(w / 92))), hueco = w / n;
        for (let i = 0; i < n; i++) { const x = hueco * (i + .5) - 4, a = Math.min(44, hueco * .42); cielo(c, x, 10, a, 40); c.strokeStyle = '#ffffff45'; c.strokeRect(x, 10, a, 40); }
        c.fillStyle = '#ffffff17'; c.fillRect(0, h - 16, w, 16);
        for (let i = 0; i < n; i++) {
          const q = piso.equipo[i], base = hueco * (i + .5), camina = i % 3 === 1 && !quieto;
          const fase = t / 2600 + i * 2, x = base + (camina ? Math.sin(fase) * hueco * .24 : -14);
          persona(c, x, h - (camina ? 19 : 16), .62, q.look, { t: t + i * 500, anda: camina, teclea: !camina, lado: camina && Math.cos(fase) < 0 ? -1 : 1 });
          if (!camina) { caja(c, base - 8, h - 40, 36, 5, 2, '#596487'); c.fillStyle = '#343d5c'; c.fillRect(base + 22, h - 35, 3, 19); caja(c, base + 6, h - 57, 20, 15, 3, '#0b0e18'); caja(c, base + 9, h - 53, 12, 2, 1, piso.color); caja(c, base + 9, h - 49, 8, 2, 1, piso.color); }
          etiqueta(c, camina ? x : base - 4, h - 14, q.nombre.split(' ')[0], q.look[2], 9);
        }
        for (let x = hueco; x < w - 4; x += hueco) { c.fillStyle = '#ffffff0f'; c.fillRect(x, 0, 2, h - 16); }
      }
    };
  }

  // ---------- Oficina isométrica ----------
  const N = 9, TW = 100, TH = 50, AN = 960, AL = 660, OX = AN / 2, OY = 190;
  const iso = (x, y, z = 0) => [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2 - z];
  const prisma = (c, x, y, w, l, z, alto, color) => {
    const a = iso(x, y, z + alto), b = iso(x + w, y, z + alto), d = iso(x + w, y + l, z + alto), e = iso(x, y + l, z + alto);
    poli(c, [e, d, iso(x + w, y + l, z), iso(x, y + l, z)], tono(color, .72));
    poli(c, [b, d, iso(x + w, y + l, z), iso(x + w, y, z)], tono(color, .5));
    poli(c, [a, b, d, e], color);
  };
  const PUESTOS = {
    4: [[2.3, 2.5], [6.1, 2.3], [2.4, 6.1], [6.2, 5.6]],
    5: [[2.3, 2.3], [5.9, 2], [1.9, 5.2], [5.2, 4.9], [5.5, 7.6]]
  };
  const CAFE = [7.9, 1.7], PIZARRA = [4.4, .9], VENTANA = [.8, 6.3], SOFA = [1.6, 7.9];

  // Rejilla de media baldosa para que nadie atraviese los escritorios
  function ruta(libre, de, a) {
    const M = N * 2, id = (x, y) => y * M + x;
    const celda = v => Math.max(0, Math.min(M - 1, Math.floor(v * 2)));
    const ini = id(celda(de[0]), celda(de[1])), fin = id(celda(a[0]), celda(a[1]));
    const prev = new Map([[ini, -1]]), cola = [ini];
    while (cola.length) {
      const u = cola.shift(); if (u === fin) break;
      const ux = u % M, uy = u / M | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const x = ux + dx, y = uy + dy, v = id(x, y);
        if (x < 0 || y < 0 || x >= M || y >= M || prev.has(v) || (v !== fin && !libre(x / 2 + .25, y / 2 + .25))) continue;
        if (dx && dy && (!libre((ux + dx) / 2 + .25, uy / 2 + .25) || !libre(ux / 2 + .25, (uy + dy) / 2 + .25))) continue;
        prev.set(v, u); cola.push(v);
      }
    }
    if (!prev.has(fin)) return [a];
    const camino = [a];
    for (let u = prev.get(fin); u > -1 && u !== ini; u = prev.get(u)) camino.unshift([(u % M) / 2 + .25, (u / M | 0) / 2 + .25]);
    return camino;
  }

  function Oficina(piso, sala) {
    const lienzo = sala.querySelector('.ed-plano'), c = lienzo.getContext('2d');
    const ficha = sala.querySelector('.ed-ficha'), bitacora = sala.querySelector('.ed-bitacora ol');
    const chips = [...sala.querySelectorAll('.ed-chip')];
    const pasos = [...sala.querySelectorAll('.ed-flujo li')];
    const bPausa = sala.querySelector('[data-pausa]'), bVista = sala.querySelector('[data-vista]');
    const sitios = PUESTOS[piso.equipo.length];
    const escritorios = sitios.map(([x, y]) => [x - .85, y - .35, x + .85, y + .45]);
    const libre = (x, y) => !escritorios.some(([a, b, d, e]) => x > a - .1 && x < d + .1 && y > b - .1 && y < e + .1) &&
      !(x > 7.3 && y < 1.2) && !(x < 1.1 && y > 1.7 && y < 3.7) && !(x > 8.1 && y > 7.4) && !(x < 1 && y < 1) && !(x < 1.3 && y > 7.2 && y < 8.9) && x > .2 && y > .2;
    const gente = piso.equipo.map((q, i) => ({
      q, i, asiento: [sitios[i][0] - .3, sitios[i][1] - .72], visita: [sitios[i][0] + 1.25, sitios[i][1] + .1],
      pos: [sitios[i][0] - .3, sitios[i][1] - .72], camino: [], sentado: true, lado: 1, espalda: false,
      carpeta: false, dice: '', hasta: 0, saluda: 0, alLlegar: null, ocio: 4000 + i * 2300
    }));
    const perro = { pos: [4.5, 4], camino: [], lado: 1, ocio: 1000 };
    let turno = 0, elegido = 0, reloj = 0, proximo = Infinity, pausado = false, seguir = true, camara = [AN / 2, AL / 2];
    let vista = [0, 0, AN, AL], escala = 1, citas = [], encendido = 9999;

    // Temporizadores atados al reloj de la oficina, para que «Pausar» detenga todo
    const luego = (ms, f) => citas.push([reloj + ms, f]);
    function ir(a, destino, alLlegar) {
      a.sentado = false;
      a.camino = ruta(libre, a.pos, destino);
      a.alLlegar = alLlegar || null;
    }
    function sentar(a) { a.sentado = true; a.pos = [...a.asiento]; a.lado = 1; a.espalda = false; }
    const volver = a => ir(a, a.asiento, () => sentar(a));
    function decir(a, texto, ms) { a.dice = texto; a.hasta = reloj + ms; }

    function anotar(a) {
      const li = document.createElement('li');
      li.innerHTML = `<b>${esc(a.q.nombre)}</b> ${esc(a.q.log)}`;
      bitacora.prepend(li);
      while (bitacora.children.length > 6) bitacora.lastChild.remove();
    }
    function mostrar(i) {
      elegido = i;
      const q = piso.equipo[i];
      ficha.style.setProperty('--c', q.look[2]);
      ficha.querySelector('h4').textContent = `${q.nombre} · ${q.rol}`;
      ficha.querySelector('p').textContent = q.hace;
      ficha.querySelector('q').textContent = q.dice;
      retrato(ficha.querySelector('canvas'), q, true);
      chips.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    }
    // El turno: quien tiene el trabajo lo hace, se levanta y se lo lleva al siguiente
    function trabajar(i) {
      turno = i; proximo = Infinity;
      pasos.forEach((li, k) => { li.classList.toggle('ahora', k === i); li.classList.toggle('hecho', k < i); });
      const a = gente[i];
      const hacer = () => { decir(a, a.q.dice, 2400); anotar(a); proximo = reloj + 2700; };
      if (a.sentado) hacer(); else ir(a, a.asiento, () => { sentar(a); hacer(); });
    }
    function entregar() {
      const a = gente[turno], b = gente[(turno + 1) % gente.length];
      proximo = Infinity; a.carpeta = true; a.dice = '';
      ir(a, b.visita, () => {
        a.carpeta = false; a.lado = -1; a.espalda = false;
        decir(a, L(`Te toca, ${b.q.nombre.split(' ')[0]}`, `Your turn, ${b.q.nombre.split(' ')[0]}`), 1300);
        luego(1300, () => { if (turno !== a.i) volver(a); });
        trabajar(b.i);
      });
    }
    function paseo(a) {
      const [destino, frase] = [[CAFE, L('Un tintico y sigo', 'Coffee break')], [PIZARRA, L('Muevo una tarea', 'Moving a task')], [VENTANA, L('Qué buena vista', 'Nice view')], [SOFA, L('Un respiro', 'Quick rest')]][Math.random() * 4 | 0];
      // A veces, en vez de pasear, va a conversar con un compañero
      const otro = gente[(a.i + 2) % gente.length];
      if (Math.random() < .35 && otro.sentado && otro.i !== turno) {
        ir(a, otro.visita, () => {
          a.lado = -1; a.espalda = false; decir(a, L('¿Cómo vas?', 'How’s it going?'), 1400);
          luego(1500, () => { if (otro.sentado) { otro.saluda = reloj + 900; decir(otro, L('¡Todo bien!', 'All good!'), 1200); } });
          luego(3000, () => { if (turno !== a.i) volver(a); });
        });
        return;
      }
      ir(a, destino, () => { a.espalda = destino === PIZARRA; decir(a, frase, 1500); luego(1700, () => { if (turno !== a.i) volver(a); }); });
    }

    function andar(a, dt, vel) {
      a.marcha = a.camino.length ? Math.min(1, (a.marcha || .25) + dt / 450) : 0;
      const fin = a.camino[a.camino.length - 1];
      const frena = fin ? Math.max(.35, Math.min(1, Math.hypot(fin[0] - a.pos[0], fin[1] - a.pos[1]) * 1.6)) : 1;
      let queda = vel * a.marcha * frena * dt / 1000;
      while (queda > 0 && a.camino.length) {
        const d = a.camino[0], dx = d[0] - a.pos[0], dy = d[1] - a.pos[1], dist = Math.hypot(dx, dy);
        if (dist > .001) { if (Math.abs(dx - dy) > .02) a.lado = dx - dy > 0 ? 1 : -1; a.espalda = dx + dy < -.02; }
        if (dist <= queda) { a.pos = [...d]; a.camino.shift(); queda -= dist; }
        else { a.pos[0] += dx / dist * queda; a.pos[1] += dy / dist * queda; queda = 0; }
      }
      if (!a.camino.length && a.alLlegar) { const f = a.alLlegar; a.alLlegar = null; f(); }
    }
    function avanzar(dt) {
      reloj += dt;
      const vencidas = citas.filter(x => x[0] <= reloj);
      citas = citas.filter(x => x[0] > reloj);
      vencidas.forEach(x => x[1]());
      gente.forEach(a => {
        andar(a, dt, 2.2);
        if (a.dice && reloj > a.hasta) a.dice = '';
        a.ocio -= dt;
        const siguiente = (turno + 1) % gente.length;
        if (a.ocio < 0 && a.sentado && a.i !== turno && a.i !== siguiente) { a.ocio = 14000 + Math.random() * 12000; paseo(a); }
      });
      andar(perro, dt, 1.3);
      perro.ocio -= dt;
      if (perro.ocio < 0 && !perro.camino.length) { perro.ocio = 2500 + Math.random() * 4000; const d = [1 + Math.random() * 7, 1.5 + Math.random() * 6.5]; if (libre(...d)) perro.camino = ruta(libre, perro.pos, d); }
      if (reloj > proximo) entregar();
    }

    // --- pintado ---
    function sala3d() {
      const ALTO = 165;
      poli(c, [iso(0, 0, ALTO), iso(0, N, ALTO), iso(0, N), iso(0, 0)], '#1b2236');
      poli(c, [iso(0, 0, ALTO), iso(N, 0, ALTO), iso(N, 0), iso(0, 0)], '#222b45');
      prisma(c, -.18, 0, .18, N, 0, ALTO + 8, '#394263'); prisma(c, -.18, -.18, N + .18, .18, 0, ALTO + 8, '#394263');
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) poli(c, [iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], (x + y) % 2 ? '#151b2c' : '#181f33');
      poli(c, [iso(0, N), iso(N, N), iso(N, N, -14), iso(0, N, -14)], '#0f1422');
      poli(c, [iso(N, 0), iso(N, N), iso(N, N, -14), iso(N, 0, -14)], '#0b0f1a');
      poli(c, [iso(.5, 6.7), iso(3.1, 6.7), iso(3.1, 8.8), iso(.5, 8.8)], tono(piso.color, .26));
      for (const y of [1.6, 4.4, 7.2]) { // ventanas de la pared izquierda
        const [bx, by] = iso(0, y + .9);
        c.save(); c.transform(1, -TH / TW, 0, 1, bx, by);
        caja(c, -4, -134, 98, 90, 3, '#4a5580'); cielo(c, 0, -130, 90, 82); c.fillStyle = '#4a5580'; c.fillRect(44, -130, 3, 82); c.restore();
      }
      const enPared = (x, z, f) => { const [bx, by] = iso(x, 0, z); c.save(); c.transform(1, TH / TW, 0, 1, bx, by); f(); c.restore(); };
      enPared(1, 66, () => { // repisa con libros
        caja(c, 0, 0, 120, 5, 2, '#4a5580');
        [26, 32, 22, 30, 27].forEach((alto, i) => caja(c, 8 + i * 11, -alto, 9, alto, 2, ['#467aff', '#ffac52', '#2fbf9b', '#c399ff', '#ff6b81'][i]));
        caja(c, 84, -20, 24, 20, 4, '#f6f7fa'); caja(c, 88, -16, 16, 12, 2, piso.color);
      });
      enPared(.9, 120, () => {
        c.shadowColor = piso.color; c.shadowBlur = 16; c.fillStyle = piso.color; c.textAlign = 'left'; c.textBaseline = 'middle';
        c.font = `700 ${piso.nombre.length > 11 ? 17 : 22}px DM, Arial, sans-serif`; c.fillText(piso.nombre.toUpperCase(), 0, 0);
      });
      enPared(4.1, 132, () => { // tablero: las tareas avanzan solas
        caja(c, 0, 0, 118, 82, 6, '#e9edf7');
        [L('PEND.', 'TO DO'), L('HOY', 'NOW'), L('LISTO', 'DONE')].forEach((n, i) => { c.fillStyle = '#3a4468'; c.font = '700 8px DM, Arial'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(n, 20 + i * 39, 11); });
        const fase = Math.floor(reloj / 3400) % 5;
        for (let i = 0; i < 5; i++) { const col = i < fase ? 2 : i === fase ? 1 : 0; const k = col === 2 ? i : col === 1 ? 0 : i - fase - 1; caja(c, 5 + col * 39, 17 + k * 12, 31, 9, 2, ['#ffac52', '#467aff', '#2fbf9b'][col]); }
      });
      enPared(7.1, 118, () => {
        const f = colombia(), h = (f.getUTCHours() % 12 + f.getUTCMinutes() / 60) / 12 * Math.PI * 2, m = f.getUTCMinutes() / 60 * Math.PI * 2;
        circulo(c, 0, 0, 22, '#4a5580'); circulo(c, 0, 0, 19, '#f6f7fa');
        c.strokeStyle = '#111'; c.lineCap = 'round';
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circulo(c, Math.sin(a) * 16, -Math.cos(a) * 16, i % 3 ? .8 : 1.5, '#596487'); }
        for (const [a, r, g] of [[h, 10, 3], [m, 15, 2]]) { c.lineWidth = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * r, -Math.cos(a) * r); c.stroke(); }
      });
    }
    function mueble(a) {
      const [x, y] = sitios[a.i], activo = a.i === turno && a.sentado, col = a.q.look[2];
      for (const [dx, dy] of [[-.82, -.3], [.74, -.3], [-.82, .32], [.74, .32]]) prisma(c, x + dx, y + dy, .08, .08, 0, 27, '#343d5c');
      prisma(c, x - .85, y - .35, 1.7, .8, 27, 6, '#6b769c');
      prisma(c, x + .62, y - .12, .1, .14, 33, 9, '#20263a');
      prisma(c, x + .45, y - .12, .45, .09, 40, 29, '#2a3148');
      const [mx, my] = iso(x + .48, y - .03, 65);
      c.save(); c.transform(1, TH / TW, 0, 1, mx, my);
      caja(c, 0, 0, 19, 21, 2, activo ? tono(col, .55) : '#0a0e1a');
      for (let i = 0; i < 4; i++) caja(c, 3, 3 + i * 4.4, activo ? 5 + (i * 7 + Math.floor(reloj / 180)) % 9 : 7, 2, 1, activo ? '#fff' : col);
      c.restore();
      prisma(c, x - .42, y - .02, .48, .2, 33, 2, '#1a2033');
      prisma(c, x - .72, y + .1, .14, .14, 33, 9, col);
      if (activo || hora() >= 18 || hora() < 6) {
        const [lx, ly] = iso(x, y, 36), g = c.createRadialGradient(lx, ly, 0, lx, ly, 85);
        g.addColorStop(0, col + (activo ? '38' : '16')); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(lx - 85, ly - 85, 170, 170);
      }
    }
    const planta = (x, y) => { prisma(c, x, y, .45, .45, 0, 26, '#a06a50'); const [px, py] = iso(x + .22, y + .22, 30); for (const [dx, dy, r] of [[0, -22, 17], [-14, -8, 13], [14, -10, 14], [2, -40, 11]]) circulo(c, px + dx, py + dy + Math.sin(reloj / 900 + dx) * 1.2, r, dx < 0 ? '#2f9e6e' : '#37b983'); };
    const silla = a => prisma(c, a.asiento[0] - .28, a.asiento[1] - .34, .56, .12, 0, 58, '#3a4468');
    function perrito() {
      const [x, y] = iso(...perro.pos), anda = perro.camino.length > 0, k = anda ? Math.sin(reloj / 70) * 3 : 0;
      c.save(); c.translate(x, y); c.scale(perro.lado, 1);
      c.fillStyle = '#0005'; c.beginPath(); c.ellipse(0, 0, 17, 5, 0, 0, 7); c.fill();
      for (const [px, s] of [[-10, 1], [-4, -1], [6, -1], [11, 1]]) caja(c, px + k * s * .6, -10, 4, 10, 2, '#b9783f');
      caja(c, -14, -21, 28, 14, 7, '#d99552'); circulo(c, 14, -24, 9, '#d99552'); caja(c, 8, -34, 6, 11, 3, '#8a5327'); circulo(c, 17, -26, 1.8, '#14100f'); circulo(c, 22, -22, 2.4, '#14100f');
      caja(c, -19, -26 + Math.sin(reloj / 90) * 2, 6, 10, 3, '#d99552'); c.restore();
    }

    function pintar() {
      const d = Math.min(devicePixelRatio || 1, 2), w = lienzo.clientWidth;
      if (!w) return;
      // En pantallas angostas la cámara sigue a quien tiene el trabajo
      const angosto = w < 640, sigue = angosto && seguir;
      const vw = sigue ? 480 : angosto ? 940 : AN, vh = sigue ? 540 : angosto ? 620 : AL;
      const h = Math.round(w * vh / vw);
      if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); lienzo.style.aspectRatio = `${vw}/${vh}`; }
      bVista.hidden = !angosto;
      let cx = AN / 2, cy = angosto ? 345 : AL / 2;
      if (sigue) {
        const obj = iso(...gente[turno].pos, 50), k = quieto ? 1 : .05;
        camara = [camara[0] + (obj[0] - camara[0]) * k, camara[1] + (obj[1] - camara[1]) * k];
        cx = Math.max(vw / 2 - 10, Math.min(AN - vw / 2 + 10, camara[0]));
        cy = Math.max(vh / 2 - 10, Math.min(AL - vh / 2 + 10, camara[1]));
      }
      vista = [cx - vw / 2, cy - vh / 2, vw, vh]; escala = w / vw;
      c.setTransform(d * escala, 0, 0, d * escala, -vista[0] * d * escala, -vista[1] * d * escala);
      c.fillStyle = '#070a12'; c.fillRect(...vista);
      sala3d();

      const cosas = [];
      cosas.push([8.4, () => { prisma(c, 7.6, .25, .9, .7, 0, 46, '#4a5580'); prisma(c, 7.7, .3, .7, .5, 46, 30, '#20263a'); const [sx, sy] = iso(8.05, .8, 70); circulo(c, sx, sy, 3, Math.floor(reloj / 600) % 2 ? '#7bd66f' : '#2c5a2a'); for (let i = 0; i < 3; i++) circulo(c, sx - 8 + Math.sin(reloj / 300 + i) * 3, sy - 20 - ((reloj / 40 + i * 12) % 30), 2.4, '#ffffff30'); }]);
      cosas.push([3.2, () => { prisma(c, .2, 1.95, .65, 1.45, 0, 104, '#2e3654'); for (let i = 0; i < 7; i++) { const [sx, sy] = iso(.87, 2.3 + (i % 3) * .4, 16 + i * 12); circulo(c, sx - 1, sy, 2.4, (Math.floor(reloj / 260) + i) % 3 ? piso.color : '#2b3350'); } }]);
      cosas.push([1, () => planta(.25, .3)], [9.2, () => planta(.2, 8.35)], [10.2, () => planta(8.35, 7.8)]);
      cosas.push([9, () => { prisma(c, .3, 7.3, .8, 1.3, 0, 20, tono(piso.color, .6)); prisma(c, .3, 7.3, .25, 1.3, 20, 24, tono(piso.color, .6)); }]);
      gente.forEach(a => {
        const [sx, sy] = sitios[a.i];
        cosas.push([sx + sy + .1, () => mueble(a)]);
        if (a.sentado) cosas.push([sx + sy - .2, () => { silla(a); const [px, py] = iso(...a.asiento); persona(c, px, py + 4, .98, a.q.look, { t: reloj + a.i * 400, sentado: true, teclea: a.i === turno, saluda: reloj < a.saluda, resalta: a.i === elegido }); }]);
        else {
          cosas.push([sx + sy - .2, () => silla(a)]);
          cosas.push([a.pos[0] + a.pos[1], () => { const [px, py] = iso(...a.pos); persona(c, px, py, .98, a.q.look, { t: reloj, anda: a.camino.length > 0, lado: a.lado, espalda: a.espalda, carpeta: a.carpeta, saluda: reloj < a.saluda, resalta: a.i === elegido }); }]);
        }
      });
      cosas.push([perro.pos[0] + perro.pos[1], perrito]);
      cosas.sort((u, v) => u[0] - v[0]).forEach(u => u[1]());
      const luz = c.createRadialGradient(AN / 2, 330, 180, AN / 2, 360, 560);
      luz.addColorStop(0, '#0000'); luz.addColorStop(1, '#0009'); c.fillStyle = luz; c.fillRect(...vista);

      // Al entrar, las luces parpadean como tubos que arrancan
      if (encendido < 1500) {
        const k = encendido / 1500, parpadeo = k < .55 && Math.floor(encendido / 110) % 3 === 0 ? .25 : 0;
        c.fillStyle = `rgba(3,4,9,${Math.max(0, .92 * (1 - k * k) - parpadeo)})`; c.fillRect(...vista);
      }

      // Nombres y diálogos siempre encima; el texto no baja de un tamaño legible
      const tam = Math.max(13, 10.5 / escala);
      gente.forEach(a => {
        if (a.sentado) { const [ex, ey] = iso(sitios[a.i][0], sitios[a.i][1] + .45, 8); etiqueta(c, ex, ey, a.q.nombre, a.q.look[2], tam); }
        else { const [px, py] = iso(...a.pos); etiqueta(c, px, py + 6, a.q.nombre, a.q.look[2], tam); }
      });
      gente.forEach(a => { if (!a.dice) return; const [px, py] = iso(...a.pos); globo(c, px, py - (a.sentado ? 106 : 112), a.dice, tam, vista); });
    }

    function elegirPersona(i) {
      mostrar(i);
      const a = gente[i];
      a.saluda = reloj + 1800; decir(a, L(`Hola, soy ${a.q.nombre.split(' ')[0]}`, `Hi, I’m ${a.q.nombre.split(' ')[0]}`), 1800);
      pintar();
    }
    lienzo.addEventListener('click', e => {
      const r = lienzo.getBoundingClientRect(), x = vista[0] + (e.clientX - r.left) / escala, y = vista[1] + (e.clientY - r.top) / escala;
      const a = gente.find(a => { const [px, py] = iso(...a.pos); return Math.abs(x - px) < 34 && y < py + 30 && y > py - 108; });
      if (a) { elegirPersona(a.i); return; }
      const [kx, ky] = iso(8.05, .7, 50); // la cafetera
      if (Math.hypot(x - kx, y - ky) < 55) {
        const g = gente.find(g => g.sentado && g.i !== turno);
        if (g) ir(g, CAFE, () => { decir(g, L('¡Gracias por el tinto!', 'Thanks for the coffee!'), 1600); luego(1800, () => { if (turno !== g.i) volver(g); }); });
      }
    });
    chips.forEach((b, i) => b.addEventListener('click', () => elegirPersona(i)));
    pasos.forEach((li, i) => li.firstElementChild.addEventListener('click', () => elegirPersona(i)));
    bPausa.hidden = quieto;
    bPausa.addEventListener('click', () => { pausado = !pausado; bPausa.textContent = pausado ? L('Seguir', 'Play') : L('Pausar', 'Pause'); });
    bVista.addEventListener('click', () => { seguir = !seguir; bVista.textContent = seguir ? L('Ver toda', 'See all') : L('Acercar', 'Zoom in'); pintar(); });
    new ResizeObserver(() => pintar()).observe(sala);

    let abierta = false;
    return {
      lienzo,
      abrir() {
        encendido = quieto ? 9999 : 0;
        mostrar(elegido);
        if (!abierta) { abierta = true; trabajar(0); }
        pintar();
      },
      cuadro(dt) { encendido += dt; if (!pausado) avanzar(dt); pintar(); }
    };
  }

  // Retrato para las fichas y la lista del equipo
  function retrato(lienzo, q, saluda) {
    const d = Math.min(devicePixelRatio || 1, 2), w = +lienzo.dataset.w, h = +lienzo.dataset.h;
    lienzo.width = w * d; lienzo.height = h * d;
    const c = lienzo.getContext('2d'), s = w / 52;
    c.setTransform(d, 0, 0, d, 0, 0);
    persona(c, w / 2, h / 2 + 76 * s, s, q.look, { t: 500, saluda, sentado: true });
  }

  // ---------- El cielo: un día completo pasa sobre el edificio ----------
  const CIELOS = [ // hora, color arriba, color del horizonte
    [0, '#03040f', '#111a3d'], [4.5, '#070b22', '#232c5c'], [6, '#39418a', '#ff9e7a'], [7.5, '#3f8ff0', '#bfe4ff'],
    [12, '#2a7ae8', '#a8d8ff'], [16, '#3f7fd8', '#ffd9a0'], [17.8, '#40347a', '#ff7f5c'], [19.2, '#0b0f30', '#38306a'], [24, '#03040f', '#111a3d']];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mezcla = (a, b, k) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
  function colores(h) {
    const i = CIELOS.findIndex((x, k) => h >= x[0] && h <= CIELOS[k + 1][0]);
    const a = CIELOS[i], b = CIELOS[i + 1], k = (h - a[0]) / (b[0] - a[0]);
    return [mezcla(a[1], b[1], k), mezcla(a[2], b[2], k)];
  }
  const oscuridad = h => h >= 19.2 || h < 4.8 ? 1 : h >= 17.2 ? (h - 17.2) / 2 : h < 6.8 ? (6.8 - h) / 2 : 0;
  function Cielo(lienzo) {
    const c = lienzo.getContext('2d');
    const azar = (i, m) => (Math.sin(i * 91.7) * 43758.5 % 1 + 1) % 1 * m;
    function astro(w, h, k, sol) { // k: de 0 (sale) a 1 (se oculta)
      const x = w * (.05 + .9 * k), y = h - 46 - Math.sin(Math.PI * k) * (h - 92);
      const radio = sol ? 24 : 19;
      const g = c.createRadialGradient(x, y, radio * .5, x, y, radio * (sol ? 5 : 3.6));
      g.addColorStop(0, sol ? '#ffe27acc' : '#cfd8ff66'); g.addColorStop(1, '#ffffff00');
      c.fillStyle = g; c.fillRect(x - 130, y - 130, 260, 260);
      if (sol) {
        c.save(); c.translate(x, y); c.rotate(horaCiclo * .5); c.strokeStyle = '#ffd95c'; c.lineWidth = 3; c.lineCap = 'round';
        for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, -31); c.lineTo(0, i % 2 ? -37 : -43); c.stroke(); }
        c.restore(); circulo(c, x, y, radio, '#ffdd55'); circulo(c, x - 6, y - 6, radio * .5, '#fff1a8');
      } else {
        circulo(c, x, y, radio, '#f1f0dc');
        for (const [dx, dy, rr] of [[-6, -4, 4.5], [5, 5, 3.4], [6, -7, 2.4], [-3, 9, 2]]) circulo(c, x + dx, y + dy, rr, '#d3d2bc');
      }
    }
    function nube(x, y, e, alfa) {
      c.globalAlpha = alfa;
      for (const [dx, dy, rr] of [[0, 0, 18], [20, -8, 22], [44, 0, 17], [22, 6, 19]]) circulo(c, x + dx * e, y + dy * e, rr * e, '#ffffff');
      c.globalAlpha = 1;
    }
    return {
      lienzo, fluido: true,
      dibujar(t) {
        const d = Math.min(devicePixelRatio || 1, 2), w = lienzo.clientWidth, h = lienzo.clientHeight;
        if (!w) return;
        if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); }
        c.setTransform(d, 0, 0, d, 0, 0);
        const hh = horaCiclo, [alto, bajo] = colores(hh), noche = oscuridad(hh);
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, alto); g.addColorStop(1, bajo); c.fillStyle = g; c.fillRect(0, 0, w, h);
        if (noche > 0) {
          for (let i = 0; i < 90; i++) { c.globalAlpha = noche * (.35 + .65 * Math.abs(Math.sin(t / 700 + i))); circulo(c, azar(i + 1, w), azar(i + 200, h * .82), i % 11 ? .9 : 1.7, '#ffffff'); }
          const f = (t % 7000) / 900; // estrella fugaz
          if (f < 1) { c.globalAlpha = noche * (1 - f); c.strokeStyle = '#fff'; c.lineWidth = 1.6; const x = w * .25 + f * w * .3, y = 24 + f * 70; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 46, y - 11); c.stroke(); }
          c.globalAlpha = 1;
        }
        // la órbita que recorren
        c.strokeStyle = '#ffffff26'; c.setLineDash([2, 8]); c.lineWidth = 1.4; c.beginPath();
        for (let i = 0; i <= 40; i++) { const k = i / 40, x = w * (.05 + .9 * k), y = h - 46 - Math.sin(Math.PI * k) * (h - 92); i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.stroke(); c.setLineDash([]);
        if (hh >= 6 && hh < 18) astro(w, h, (hh - 6) / 12, true); else astro(w, h, ((hh - 18 + 24) % 24) / 12, false);
        for (let i = 0; i < 4; i++) nube((t * (.008 + i * .003) + i * w * .31) % (w + 200) - 100, 40 + i * 34, .7 + (i % 3) * .2, .7 * (1 - noche) + .06);
        // ciudad al horizonte, con ventanas que se prenden de noche
        for (let i = 0, x = 0; x < w; i++) {
          const bw = 26 + azar(i + 3, 34), bh = 24 + azar(i + 50, 66);
          c.fillStyle = mezcla('#3c5a9a', '#090c1d', noche); c.fillRect(x, h - bh, bw, bh);
          if (noche > .25) for (let vy = h - bh + 7; vy < h - 6; vy += 11) for (let vx = x + 5; vx < x + bw - 6; vx += 10) if (azar(vx * 3 + vy, 1) > .62) { c.fillStyle = `rgba(255,216,122,${noche * .85})`; c.fillRect(vx, vy, 4, 5); }
          x += bw + 2;
        }
      }
    };
  }

  // ---------- La calle frente al edificio ----------
  function Calle(lienzo, alEntrar) {
    const PEDIDOS = [ // lo que dicen y el piso al que van
      [L('¿Me hacen una página?', 'Can you build my site?'), 0], [L('¡Quiero ese morral!', 'I want that backpack!'), 1],
      [L('Necesito controlar mi inventario', 'I need stock control'), 2], [L('¿Y el agua de mis estanques?', 'What about my ponds?'), 3],
      [L('¿Contestan mi WhatsApp?', 'Can you answer my WhatsApp?'), 0], [L('¿Quién dirige todo esto?', 'Who runs all this?'), 4],
      [L('Quiero vender también de noche', 'I want to sell at night too'), 0], [L('¿Hacen envíos a Neiva?', 'Do you ship to Neiva?'), 1],
      [L('Se me pierde la mercancía…', 'My stock goes missing…'), 2], [L('Tengo peces, ¿me sirve?', 'I farm fish, can this help?'), 3]];
    const SEGUNDO = [L('¿Cuánto se demora?', 'How long does it take?'), L('¡Ese color me gusta!', 'I love that colour!'),
      L('¿Y sé qué falta?', 'Will I know what is missing?'), L('¿Me avisa al celular?', 'Does it alert my phone?'), L('¿Aunque yo duerma?', 'Even while I sleep?'), L('Quiero verlo por dentro', 'Show me inside')];
    const CURIOSOS = [L('¡Mira, trabajan de noche!', 'Look, they work at night!'), L('¿Qué harán adentro?', 'What goes on in there?'),
      L('Yo quiero algo así', 'I want something like that'), L('¡Cuánto movimiento!', 'So busy!'), L('Entremos a ver', 'Let’s go and see'),
      L('¿Ese es el del agua?', 'Is that the water one?'), L('Mi negocio lo necesita', 'My business needs this'), L('¡Qué buen edificio!', 'Nice building!')];
    const TRAJES = [['#d9a07a', '#2b1710', '#f4d35e', 'largo', 0], ['#8d5a3c', '#140e0c', '#ff6b81', 'rizos', 0], ['#e8b796', '#8a4a20', '#55eaca', 'corto', 1],
      ['#c48a62', '#1c1c22', '#b57bff', 'mono', 0], ['#e3b08c', '#4b2f1d', '#ff9f43', 'gorra', 0]];
    const CADA = 11000;
    let numero = -1, avisado = -1;
    // Un cliente recorre: llegar (0-3,4 s), mirar y preguntar (3,4-7,4 s), entrar (7,4-9,6 s)
    function cliente(t, w, turno, desfase) {
      const vuelta = t + desfase, n = Math.floor(vuelta / CADA), k = vuelta % CADA, id = n * 3 + turno * 2;
      if (k > 9600) return;
      const lado = turno % 2 ? -1 : 1, puerta = w / 2, parada = puerta - lado * Math.min(w * (turno > 1 ? .37 : .2), turno > 1 ? 390 : 170), borde = turno % 2 ? w + 30 : -30;
      let x, anda = true, escala = .62, alfa = 1;
      if (k < 3400) x = borde + (parada - borde) * (k / 3400);
      else if (k < 7400) { x = parada; anda = false; }
      else { const p = (k - 7400) / 2200; x = parada + (puerta - parada) * p; if (p > .8) { alfa = (1 - p) * 5; escala = .62 - (p - .8) * .5; } }
      const [dice, piso] = PEDIDOS[id % PEDIDOS.length];
      c.globalAlpha = Math.max(0, alfa);
      persona(c, x, 50, escala, TRAJES[id % TRAJES.length], { t: t + turno * 900, anda, lado, saluda: !anda && k > 5600 });
      etiqueta(c, x, -26 + (1 - escala / .62) * 30, [L('Tú', 'You'), L('Próximo cliente', 'Next client'), L('Cliente', 'Client')][turno], ['#467aff', '#ffac52', '#55eaca'][turno], 10);
      if (!anda && k > 3600) globo(c, x, turno > 1 ? -62 : -38, k < 5600 ? dice : SEGUNDO[id % SEGUNDO.length], w < 500 ? 10 : 12, [0, -90, w, 0]);
      c.globalAlpha = 1;
      if (k > 9200 && avisado !== id) { avisado = id; alEntrar(piso, turno); }
    }
    const c = lienzo.getContext('2d');
    // [piel, pelo, camisa, peinado, gafas] de la gente que pasa
    const vecinos = [['#c98e68', '#2a1a14', '#ef5da8', 'largo', 0], ['#8d5a3c', '#140e0c', '#2fbf9b', 'gorra', 0], ['#e3b08c', '#5a2e17', '#6f98ff', 'corto', 1],
      ['#b97a55', '#1c1c22', '#ffd15c', 'rizos', 0], ['#f0c4a0', '#6b3a1c', '#b57bff', 'mono', 1], ['#9a6443', '#140e0c', '#ff7a59', 'corto', 0],
      ['#d9a07a', '#2b1710', '#63e6ff', 'largo', 1], ['#c48a62', '#3a2416', '#e8ecf6', 'gorra', 0], ['#e8b796', '#1c1c22', '#8fd16a', 'mono', 0], ['#8d5a3c', '#2a1a14', '#ff5a8a', 'rizos', 1]];
    function gente(t, w) {
      const n = w < 600 ? 5 : vecinos.length, habla = Math.floor(t / 3200);
      vecinos.slice(0, n).forEach((v, i) => {
        const dir = i % 2 ? -1 : 1, avance = (((t * (.014 + (i % 4) * .005) + i * (w + 60) / n) % (w + 60)) + w + 60) % (w + 60) - 30;
        const x = dir > 0 ? avance : w - avance, y = i % 3 === 0 ? 40 : i % 3 === 1 ? 46 : 52;
        persona(c, x, y, y === 40 ? .4 : y === 46 ? .45 : .5, v, { t: t + i * 700, anda: true, lado: dir });
        // de a uno (dos en pantallas anchas) comentan lo que ven
        const toca = habla % n === i || (w > 1000 && (habla + 5) % n === i);
        if (toca && t % 3200 < 2500 && x > 60 && x < w - 60 && Math.abs(x - w / 2) > 120) globo(c, x, y - 58, CURIOSOS[(habla + i) % CURIOSOS.length], w < 500 ? 9 : 11, [0, -90, w, 0]);
      });
    }
    function carro(x, y, color, dir) {
      c.save(); c.translate(x, y); c.scale(dir, 1);
      if (hora() >= 18 || hora() < 6) poli(c, [[34, -14], [110, -24], [110, 2], [34, -8]], '#ffe9a522');
      caja(c, -36, -22, 72, 16, 7, color); caja(c, -20, -34, 38, 16, 8, color); caja(c, -15, -30, 13, 9, 3, '#bfe0ff'); caja(c, 1, -30, 13, 9, 3, '#bfe0ff');
      for (const k of [-21, 21]) { circulo(c, k, -5, 8, '#05060a'); circulo(c, k, -5, 3, '#8b93a7'); }
      circulo(c, 34, -13, 2.6, '#ffe9a5'); circulo(c, -34, -13, 2.4, '#ff5a6a'); c.restore();
    }
    function arbol(x, y, t) {
      caja(c, x - 3, y - 26, 6, 26, 2, '#6b4a36');
      for (const [dx, dy, rr] of [[0, -44, 16], [-12, -33, 12], [12, -34, 12]]) circulo(c, x + dx + Math.sin(t / 900 + x + dy) * 1.3, y + dy, rr, dx < 0 ? '#1f7a56' : '#279468');
    }
    function farol(x, y) {
      caja(c, x - 1.5, y - 62, 3, 62, 1, '#4a5580'); caja(c, x - 7, y - 66, 14, 7, 3, '#4a5580');
      if (hora() >= 18 || hora() < 6) { const g = c.createRadialGradient(x, y - 58, 0, x, y - 58, 40); g.addColorStop(0, '#ffe9a555'); g.addColorStop(1, '#ffe9a500'); c.fillStyle = g; c.fillRect(x - 40, y - 98, 80, 80); circulo(c, x, y - 59, 3, '#fff3c4'); }
    }
    return {
      lienzo, fluido: true,
      dibujar(t) {
        const d = Math.min(devicePixelRatio || 1, 2), w = lienzo.clientWidth, h = lienzo.clientHeight;
        if (!w) return;
        if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); }
        c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.translate(0, 90);
        // andén, carretera de tres carriles de lado a lado, cebra frente a la puerta y andén de abajo
        c.fillStyle = '#2a3148'; c.fillRect(0, 34, w, 22);
        c.fillStyle = '#59648f'; c.fillRect(0, 56, w, 3);
        c.fillStyle = '#10131d'; c.fillRect(0, 59, w, 116);
        c.fillStyle = '#ffd87a88'; for (let x = 0; x < w; x += 46) { c.fillRect(x, 96, 22, 3); c.fillRect(x, 135, 22, 3); }
        c.fillStyle = '#e8ecf655'; for (let y = 63; y < 172; y += 15) c.fillRect(w / 2 - 46, y, 92, 8);
        c.fillStyle = '#59648f'; c.fillRect(0, 175, w, 3);
        c.fillStyle = '#2a3148'; c.fillRect(0, 178, w, h - 268);
        for (const x of [w * .04, w * .24, w * .39, w * .61, w * .76, w * .96]) farol(x, 46);
        for (const x of [w * .12, w * .31, w * .69, w * .88]) arbol(x, 46, t);
        const vuelta = w + 320, pos = (v, k) => (t * v + k * vuelta) % vuelta - 160;
        gente(t, w);
        if (!quieto) { cliente(t, w, 0, 2600); cliente(t, w, 1, 8100); if (w >= 600) cliente(t, w, 2, 5400); }
        carro(pos(.1, 0), 94, '#467aff', 1); carro(pos(.075, .55), 94, '#63e6ff', 1);
        carro(w - pos(.065, .3), 132, '#ffac52', -1); carro(w - pos(.085, .8), 132, '#ef5da8', -1);
        carro(pos(.055, .2), 170, '#e8ecf6', 1);
      }
    };
  }

  // ---------- Edificio ----------
  // Edificios vecinos: ventanas que se prenden de noche
  const vecino = (lado, pisos, columnas, letrero) => `<div class="ed-vecino ${lado}" aria-hidden="true"><span class="ed-vecino-techo"></span>
    <div class="ed-vecino-ventanas">${Array.from({ length: pisos * columnas }, (_, i) => `<i${(i * 7 + pisos) % 5 < 3 ? ' class="luz"' : ''} style="--r:${(i * 37) % 11}"></i>`).join('')}</div>
    <b>${letrero}</b><span class="ed-vecino-puerta"></span></div>`;
  raiz.innerHTML = `
    <div class="ed-cab">
      <div><h3>${L('El edificio', 'The building')}<em>.</em></h3>
      <p>${L('Cada piso es un proyecto y una oficina. Entra, conoce al equipo por su nombre y mira cómo se pasan el trabajo.', 'Each floor is a project and an office. Step in, meet the team by name and watch them hand work along.')}</p></div>
      <div class="ed-mandos">
        <div class="ed-reloj mono">Colombia <b data-reloj>--:--</b></div>
        <button type="button" class="ed-tour" data-tour aria-pressed="false">▶ ${L('Recorrido guiado', 'Guided tour')}</button>
      </div>
    </div>
    <dl class="ed-cifras">${[[PISOS.length, L('pisos', 'floors')], [PISOS.reduce((n, x) => n + x.equipo.length, 0), L('en el equipo', 'on the team')], [4, L('proyectos', 'projects')]].map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>
    <div class="ed-mundo">
      <div class="ed-firmamento">
        <canvas class="ed-cielo" aria-hidden="true"></canvas>
        <div class="ed-lema"><b>24/7</b><span>${L('Mis agentes y proyectos, trabajando de día y de noche', 'My agents and projects, working day and night')}</span>
        <small>${L('WhatsApp contesta a cualquier hora; las rondas corren solas en su horario.', 'WhatsApp replies at any hour; scheduled rounds run on their own.')}</small></div>
        <button type="button" class="ed-momento mono" data-ciclo><i></i><span></span></button>
      </div>
    <div class="ed-manzana">
    ${vecino('izq', 6, 3, L('CAFÉ', 'CAFÉ'))}${vecino('der', 4, 3, L('TIENDA', 'SHOP'))}
    <div class="ed-torre">
      <div class="ed-ciudad" aria-hidden="true"></div>
      <div class="ed-azotea" aria-hidden="true"><span class="ed-tanque"></span><span class="ed-baranda"></span><span class="ed-helice"></span><div class="ed-letrero">${L('PROYECTOS', 'PROJECTS')}</div><span class="ed-antena"><i></i></span></div>
      <div class="ed-cuerpo">
        <div class="ed-hueco" aria-hidden="true"><div class="ed-cabina">4</div></div>
        ${PISOS.map(piso => `
        <div class="ed-piso" id="piso-${piso.id}" style="--piso:${piso.color}">
          <button type="button" class="ed-fachada" aria-expanded="false" aria-controls="sala-${piso.id}">
            <span class="ed-num">${piso.num}</span>
            <span class="ed-rotulo"><b>${piso.nombre}</b><span>${piso.lema}</span></span>
            <canvas class="ed-vitrina" aria-hidden="true"></canvas>
            <span class="ed-entrar mono"><span data-accion>${L('Entrar', 'Enter')}</span><i aria-hidden="true">+</i></span>
          </button>
          <div class="ed-plegable" id="sala-${piso.id}"><div>
            <div class="ed-sala">
              <span class="ed-puerta izq" aria-hidden="true"></span><span class="ed-puerta der" aria-hidden="true"></span>
              <div class="ed-intro"><p>${piso.texto}</p><div class="ed-datos">
                ${piso.datos.map(([k, v]) => `<div class="ed-dato">${k}<b>${v}</b></div>`).join('')}
                ${piso.proxima ? `<div class="ed-dato">${L('Próxima ronda en', 'Next round in')}<b data-proxima>--</b></div>` : ''}
                ${piso.repo ? `<div class="ed-dato" hidden data-repo="${piso.repo}">${L('Último cambio en GitHub', 'Last GitHub push')}<b></b></div>` : ''}
              </div></div>
              <div class="ed-escena">
                <div class="ed-barra mono"><span><i class="ed-punto"></i>${L('La oficina · recreación animada', 'The office · animated re-enactment')}</span><span class="ed-botones"><button type="button" data-vista hidden>${L('Ver toda', 'See all')}</button><button type="button" data-pausa>${L('Pausar', 'Pause')}</button></span></div>
                <canvas class="ed-plano" role="img" aria-label="${esc(L('Oficina de ', 'Office of ') + piso.nombre + ': ' + piso.equipo.map(q => q.nombre + ', ' + q.rol).join('; '))}"></canvas>
                <p class="ed-pista mono">${L('Toca a una persona para conocerla · toca la cafetera', 'Tap a person to meet them · tap the coffee machine')}</p>
              </div>
              <ol class="ed-flujo" aria-label="${L('Flujo de trabajo', 'Workflow')}">${piso.equipo.map((q, i) => `<li style="--c:${q.look[2]}"><button type="button" data-paso="${i}"><i>${i + 1}</i>${q.rol}</button></li>`).join('')}</ol>
              <div class="ed-equipo">${piso.equipo.map(q => `<button type="button" class="ed-chip" aria-pressed="false" style="--c:${q.look[2]}"><canvas data-w="44" data-h="48" aria-hidden="true"></canvas><span><b>${q.nombre}</b><small>${q.rol}</small></span></button>`).join('')}</div>
              <div class="ed-pie">
                <div class="ed-ficha" aria-live="polite"><canvas data-w="84" data-h="104" aria-hidden="true"></canvas><div><h4></h4><p></p><q></q></div></div>
                <div class="ed-bitacora"><h4 class="mono">${L('Bitácora de ejemplo', 'Sample log')}</h4><ol></ol></div>
              </div>
              <ul class="ed-stack mono" aria-label="${L('Hecho con', 'Built with')}">${piso.stack.map(x => `<li>${x}</li>`).join('')}</ul>
              ${piso.enlace ? `<a class="ed-enlace" href="${piso.enlace}">${L('Ver el detalle del proyecto', 'See the project in detail')} ↓</a>` : ''}
            </div>
          </div></div>
          <div class="ed-losa" aria-hidden="true"></div>
        </div>`).join('')}
      </div>
      <div class="ed-base" aria-hidden="true"><span class="ed-toldo">${L('ENTRADA', 'ENTRANCE')}</span><span class="ed-puertas"><i></i><i></i></span></div>
      
    </div>
    </div>
    <canvas class="ed-calle" aria-hidden="true"></canvas>
    </div>
    <p class="ed-nota">${L('Las personas de estas oficinas son agentes de IA y módulos de mis sistemas, dibujados como equipo. Lo que hacen en pantalla es un ejemplo; el reloj y los horarios sí son reales. El cielo es un día acelerado en un minuto y los clientes de la calle son ilustrativos.',
                          'The people in these offices are AI agents and modules of my systems, drawn as a team. What they do on screen is an example; the clock and schedules are real. The sky is one day sped up into a minute, and the clients in the street are illustrative.')}</p>`;

  // ---------- Ascensor, puertas y animación ----------
  const pisos = [...raiz.querySelectorAll('.ed-piso')];
  const fachadas = pisos.map((el, i) => Fachada(PISOS[i], el.querySelector('.ed-vitrina')));
  const oficinas = pisos.map((el, i) => Oficina(PISOS[i], el.querySelector('.ed-sala')));
  pisos.forEach((el, i) => el.querySelectorAll('.ed-chip canvas').forEach((l, k) => retrato(l, PISOS[i].equipo[k])));
  // Cuando un cliente cruza la puerta, el ascensor lo lleva a su piso
  const mundo = raiz.querySelector('.ed-mundo');
  function recibir(i, turno) {
    const el = pisos[i];
    if (!el) return;
    el.dataset.visita = turno ? L('Entra un próximo cliente', 'A next client walks in') : L('Entras tú', 'You walk in');
    el.classList.add('visitado');
    setTimeout(() => el.classList.remove('visitado'), 3200);
    if (actual < 0) { ultimo = i; moverCabina(); }
  }
  const calle = Calle(raiz.querySelector('.ed-calle'), recibir);
  const cielo3 = Cielo(raiz.querySelector('.ed-cielo'));
  fachadas.push(calle, cielo3);
  // El ciclo de un día, con botón para detenerlo
  const bCiclo = raiz.querySelector('[data-ciclo]');
  let corre = !quieto, anterior = '';
  function marcar() {
    const h = Math.floor(horaCiclo), m = Math.floor(horaCiclo % 1 * 6) * 10;
    const texto = `${momento(horaCiclo)} · ${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}${corre ? '' : ' ❚❚'}`;
    if (texto === anterior) return;
    anterior = texto;
    bCiclo.lastElementChild.textContent = texto;
    mundo.dataset.cielo = oscuridad(horaCiclo) > .5 ? 'noche' : 'dia';
    mundo.style.setProperty('--horizonte', colores(horaCiclo)[1]);
  }
  bCiclo.disabled = quieto;
  bCiclo.title = L('Detener o seguir el ciclo de día y noche', 'Pause or resume the day-night cycle');
  bCiclo.addEventListener('click', () => { corre = !corre; marcar(); });
  marcar();
  const cabina = raiz.querySelector('.ed-cabina');
  const cuerpo = raiz.querySelector('.ed-cuerpo');
  let actual = -1, ultimo = 0, espera = 0;

  const visibles = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
  fachadas.forEach(f => io.observe(f.lienzo));
  if (quieto) new ResizeObserver(() => { calle.dibujar(0); cielo3.dibujar(0); }).observe(mundo); oficinas.forEach(o => io.observe(o.lienzo));
  let antes = performance.now(), tFachada = 0;
  function bucle(ahora) {
    const dt = Math.max(0, Math.min(ahora - antes, 60)); antes = ahora;
    if (corre) { horaCiclo = (horaCiclo + dt * 24 / DIA_MS) % 24; marcar(); }
    if (actual >= 0 && visibles.has(oficinas[actual].lienzo)) oficinas[actual].cuadro(dt);
    fachadas.forEach(f => f.fluido && visibles.has(f.lienzo) && f.dibujar(ahora));
    if (ahora - tFachada > 45) { tFachada = ahora; fachadas.forEach(f => !f.fluido && visibles.has(f.lienzo) && f.dibujar(ahora)); }
    requestAnimationFrame(bucle);
  }
  if (quieto) new ResizeObserver(() => fachadas.forEach(f => f.dibujar(0))).observe(cuerpo);
  else requestAnimationFrame(bucle);

  function moverCabina() {
    const el = pisos[ultimo], f = el.querySelector('.ed-fachada');
    cabina.style.transform = `translateY(${el.offsetTop + (f.offsetHeight - cabina.offsetHeight) / 2}px)`;
    cabina.style.setProperty('--piso', PISOS[ultimo].color);
    cabina.textContent = PISOS[ultimo].num;
  }
  function cerrar() {
    if (actual < 0) return;
    pisos[actual].classList.remove('abierto');
    pisos[actual].querySelector('.ed-fachada').setAttribute('aria-expanded', 'false');
    pisos[actual].querySelector('[data-accion]').textContent = L('Entrar', 'Enter');
    actual = -1;
  }
  function entrar(i) {
    clearTimeout(espera);
    if (i === actual) { cerrar(); return; }
    cerrar(); ultimo = i; moverCabina();
    espera = setTimeout(() => {
      actual = i;
      const el = pisos[i];
      el.classList.add('abierto');
      el.querySelector('.ed-fachada').setAttribute('aria-expanded', 'true');
      el.querySelector('[data-accion]').textContent = L('Salir', 'Close');
      oficinas[i].abrir();
      // Cuando los demás pisos ya se acomodaron, dejar el piso elegido a la vista
      espera = setTimeout(() => {
        const y = el.getBoundingClientRect().top;
        const cabeza = document.querySelector('#bar')?.offsetHeight || 0;
        if (y < cabeza || y > innerHeight * .4) scrollBy({ top: y - cabeza - 12, behavior: quieto ? 'auto' : 'smooth' });
      }, quieto ? 0 : 720);
    }, quieto ? 0 : 420);
  }
  // Recorrido: el ascensor visita cada piso, de arriba abajo
  const bTour = raiz.querySelector('[data-tour]');
  let tour = 0;
  function parar() {
    clearTimeout(tour); tour = 0;
    bTour.setAttribute('aria-pressed', 'false');
    bTour.textContent = '▶ ' + L('Recorrido guiado', 'Guided tour');
  }
  function visitar(i) {
    if (i >= PISOS.length) { parar(); return; }
    if (i !== actual) entrar(i);
    tour = setTimeout(() => visitar(i + 1), 11000);
  }
  bTour.addEventListener('click', () => {
    if (tour) { parar(); return; }
    bTour.setAttribute('aria-pressed', 'true');
    bTour.textContent = '■ ' + L('Detener recorrido', 'Stop tour');
    visitar(0);
  });
  // Si la persona toca el edificio, el recorrido le cede el control
  cuerpo.addEventListener('pointerdown', parar);
  cuerpo.addEventListener('keydown', parar);
  pisos.forEach((el, i) => el.querySelector('.ed-fachada').addEventListener('click', () => entrar(i)));
  new ResizeObserver(moverCabina).observe(cuerpo);

  // ---------- Entrada y ascensor que acompaña el desplazamiento ----------
  const torre = raiz.querySelector('.ed-torre');
  if (!quieto) {
    torre.classList.add('por-construir');
    [...pisos].reverse().forEach((el, i) => el.style.setProperty('--orden', i));
    new IntersectionObserver((es, obs) => {
      if (!es[0].isIntersecting) return;
      obs.disconnect(); torre.classList.add('construido');
      setTimeout(() => torre.classList.remove('por-construir', 'construido'), 2600);
    }, { rootMargin: '0px 0px -18% 0px' }).observe(torre); // toda la torre: así también arranca si se salta a la mitad
    let pendiente = false;
    addEventListener('scroll', () => {
      if (pendiente || actual >= 0) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        const medio = innerHeight * .5;
        const i = pisos.findIndex(el => { const b = el.getBoundingClientRect(); return b.top <= medio && b.bottom > medio; });
        if (i >= 0 && i !== ultimo && actual < 0) { ultimo = i; moverCabina(); }
      });
    }, { passive: true });
  }

  // ---------- Reloj de Colombia ----------
  function reloj() {
    const c = colombia(), h = c.getUTCHours(), m = String(c.getUTCMinutes()).padStart(2, '0');
    raiz.querySelector('[data-reloj]').textContent = `${h % 12 || 12}:${m} ${h < 12 ? 'a. m.' : 'p. m.'}`;
    pisos.forEach((el, i) => {
      const hueco = el.querySelector('[data-proxima]');
      if (!hueco) return;
      const [ph, pm, habiles] = PISOS[i].proxima;
      const n = new Date(c); n.setUTCHours(ph, pm, 0, 0);
      while (n <= c || (habiles && (n.getUTCDay() === 0 || n.getUTCDay() === 6))) n.setUTCDate(n.getUTCDate() + 1);
      const min = Math.ceil((n - c) / 60000);
      hueco.textContent = min >= 1440 ? `${Math.floor(min / 1440)} d ${Math.floor(min % 1440 / 60)} h` : `${Math.floor(min / 60)} h ${min % 60} min`;
    });
  }
  reloj(); setInterval(reloj, 15000);

  // ---------- Dato real: último cambio en los repositorios públicos ----------
  new IntersectionObserver((es, obs) => {
    if (!es[0].isIntersecting) return;
    obs.disconnect();
    raiz.querySelectorAll('[data-repo]').forEach(el => {
      fetch(`https://api.github.com/repos/AngelAbrilq/${el.dataset.repo}`)
        .then(r => r.ok ? r.json() : Promise.reject())
        .then(r => {
          const f = new Date(r.pushed_at);
          if (isNaN(f)) return;
          el.querySelector('b').textContent = f.toLocaleDateString(en ? 'en-US' : 'es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Bogota' });
          el.hidden = false;
        }).catch(() => {});
    });
  }).observe(raiz);
})();
