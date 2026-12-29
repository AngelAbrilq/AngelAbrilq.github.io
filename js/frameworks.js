/* Filtro «Frameworks»: cada lenguaje con su framework y los paquetes que aparecen en mis proyectos. */
(() => {
  const filtros = document.querySelector('.filters');
  const tecs = document.querySelector('.tecs');
  if (!filtros || !tecs) return;
  const en = document.documentElement.lang === 'en';
  const L = (es, ing) => en ? ing : es;
  // [lenguaje, color, framework, para qué, paquetes, proyectos]
  const MARCOS = [
    ['PHP', '#8f93d8', 'Laravel', L('Sistemas de gestión completos', 'Full management systems'), ['Breeze', 'Spatie Permission', 'ESC/POS', 'Eloquent', 'Blade'], 'Mega Uni Store · Sistema Invent 26'],
    ['Python', '#5aa9e6', 'Django', L('APIs y tableros de datos', 'APIs and data dashboards'), ['Django REST Framework', 'CORS Headers', 'ReportLab', 'openpyxl', 'Pillow'], 'SIGMAP Aqua'],
    ['Node.js', '#6cc04a', 'Express', L('Servidores y APIs', 'Servers and APIs'), ['Mongoose', 'JWT', 'bcrypt', 'Helmet', 'ExcelJS', 'PDFKit', 'Winston'], 'Mega Uni Store MVP'],
    ['JavaScript', '#61dafb', 'React', L('Pantallas rápidas e interactivas', 'Fast, interactive screens'), ['Vite', 'React Router', 'Axios', 'Lucide'], 'Mega Uni Store MVP'],
    ['CSS', '#38bdf8', 'Tailwind CSS', L('Diseño que se adapta al celular', 'Layouts that fit any phone'), ['Tailwind Forms', 'Bootstrap', 'AdminLTE'], 'Mega Uni Store · Sistema Invent 26'],
    ['JavaScript', '#f7df1e', 'Alpine.js', L('Interacción ligera y gráficas', 'Light interaction and charts'), ['Chart.js', 'Laravel Vite Plugin'], 'Mega Uni Store'],
    ['Dart', '#45d1fd', 'Flutter', L('Aplicaciones móviles', 'Mobile apps'), ['Cupertino Icons', 'Flutter Lints'], L('Clínica Plus (en desarrollo)', 'Clínica Plus (in progress)')],
    ['C++', '#00b4a0', 'Arduino · ESP32', L('Sensores y dispositivos', 'Sensors and devices'), ['ArduinoJson', 'DallasTemperature', 'OneWire', 'TFT_eSPI', 'LittleFS'], 'SIGMAP Aqua'],
    [L('Pruebas', 'Testing'), '#f472b6', L('PHPUnit y Jest', 'PHPUnit and Jest'), L('Comprobar que todo funcione', 'Making sure it all works'), ['Mockery', 'Supertest', 'Laravel Pint', 'ESLint'], 'Mega Uni Store · MVP']
  ];
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.dataset.filter = 'marcos';
  boton.setAttribute('aria-pressed', 'false');
  boton.textContent = 'Frameworks';
  filtros.appendChild(boton);
  const panel = document.createElement('ul');
  panel.className = 'marcos';
  panel.hidden = true;
  panel.innerHTML = MARCOS.map(([leng, color, nombre, para, paquetes, donde], i) => `<li style="--c:${color};--n:${i}">
    <span class="marcos-leng mono">${leng}</span>
    <h3>${nombre}</h3>
    <p>${para}</p>
    <div>${paquetes.map(p => `<span>${p}</span>`).join('')}</div>
    <small>${L('Usado en', 'Used in')}: ${donde}</small></li>`).join('');
  tecs.after(panel);
  filtros.addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    const si = b.dataset.filter === 'marcos';
    panel.hidden = !si;
    tecs.style.display = si ? 'none' : '';
    const pista = document.querySelector('#gridHint');
    if (pista) pista.style.display = si ? 'none' : '';
  });
})();
