/* Cuadro de estado de Mega Uni Store: lee la tabla del inventario y resume
   cuántos productos están bajos o agotados, igual que el cuadro de SIGMAP Aqua. */
(function () {
  const filas = document.getElementById('filas');
  const caja = document.getElementById('monitorStock');
  if (!filas || !caja) return;
  const en = document.documentElement.lang === 'en';
  const estado = document.getElementById('stockState');
  const alarma = document.getElementById('stockAlarm');
  const pct = document.getElementById('stockPct');
  const barra = document.getElementById('stockBarra');
  const movs = document.getElementById('stockMovs');
  const registro = document.getElementById('registro');
  let movimientos = 0, antes = null;

  function nombre(tr) { const n = tr.querySelector('.prod-nombre'); return n ? n.textContent.trim() : ''; }
  function leer() {
    const trs = [...filas.querySelectorAll('tr')];
    if (!trs.length) return;
    const bajos = trs.filter(tr => tr.querySelector('.estado.bajo')).map(nombre);
    const agotados = trs.filter(tr => tr.querySelector('.estado.agotado')).map(nombre);
    const ok = trs.length - bajos.length - agotados.length;
    const nivel = agotados.length ? 2 : bajos.length ? 1 : 0;
    const clave = nivel + '|' + bajos.join() + '|' + agotados.join();
    caja.style.setProperty('--status', ['#62f1cc', '#ffca71', '#ff8a9d'][nivel]);
    estado.textContent = en ? ['Normal', 'Attention', 'Out of stock'][nivel] : ['Normal', 'Atención', 'Agotado'][nivel];
    if (nivel === 2) alarma.textContent = (en ? 'Restock now: ' : 'Reponer ya: ') + agotados.join(', ') + '.';
    else if (nivel === 1) alarma.textContent = (en ? 'Low stock: ' : 'Existencias bajas: ') + bajos.join(', ') + '.';
    else alarma.textContent = en ? 'All stock levels are above the minimum.' : 'Todas las existencias están por encima del mínimo.';
    const p = Math.round(ok / trs.length * 100);
    pct.textContent = p + '%';
    barra.style.transform = `scaleX(${p / 100})`;
    if (antes !== null && clave !== antes) {
      estado.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
    antes = clave;
  }
  new MutationObserver(leer).observe(filas, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  if (registro) new MutationObserver(m => {
    m.forEach(r => movimientos += r.addedNodes.length);
    movs.textContent = movimientos;
  }).observe(registro, { childList: true });
  leer();
})();
