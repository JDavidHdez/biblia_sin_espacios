// Endpoints de la API
const API_BASE = 'https://bible-api.deno.dev/api';
const VERSION_DEFAULT = 'rv1960';
let versionActual = VERSION_DEFAULT;

// Lista de libros (id interno, nombre mostrado, slug usado por la API y testamento)
const libros = [
  { id: 'GEN', nombre: 'Génesis',          slug: 'genesis',          testamento: 'Antiguo Testamento' },
  { id: 'EXO', nombre: 'Éxodo',            slug: 'exodo',            testamento: 'Antiguo Testamento' },
  { id: 'LEV', nombre: 'Levítico',         slug: 'levitico',         testamento: 'Antiguo Testamento' },
  { id: 'NUM', nombre: 'Números',          slug: 'numeros',          testamento: 'Antiguo Testamento' },
  { id: 'DEU', nombre: 'Deuteronomio',     slug: 'deuteronomio',     testamento: 'Antiguo Testamento' },
  { id: 'JOS', nombre: 'Josué',            slug: 'josue',            testamento: 'Antiguo Testamento' },
  { id: 'JDG', nombre: 'Jueces',           slug: 'jueces',           testamento: 'Antiguo Testamento' },
  { id: 'RUT', nombre: 'Rut',              slug: 'rut',              testamento: 'Antiguo Testamento' },
  { id: '1SA', nombre: '1 Samuel',         slug: '1-samuel',         testamento: 'Antiguo Testamento' },
  { id: '2SA', nombre: '2 Samuel',         slug: '2-samuel',         testamento: 'Antiguo Testamento' },
  { id: '1KI', nombre: '1 Reyes',          slug: '1-reyes',          testamento: 'Antiguo Testamento' },
  { id: '2KI', nombre: '2 Reyes',          slug: '2-reyes',          testamento: 'Antiguo Testamento' },
  { id: '1CH', nombre: '1 Crónicas',       slug: '1-cronicas',       testamento: 'Antiguo Testamento' },
  { id: '2CH', nombre: '2 Crónicas',       slug: '2-cronicas',       testamento: 'Antiguo Testamento' },
  { id: 'EZR', nombre: 'Esdras',           slug: 'esdras',           testamento: 'Antiguo Testamento' },
  { id: 'NEH', nombre: 'Nehemías',         slug: 'nehemias',         testamento: 'Antiguo Testamento' },
  { id: 'EST', nombre: 'Ester',            slug: 'ester',            testamento: 'Antiguo Testamento' },
  { id: 'JOB', nombre: 'Job',              slug: 'job',              testamento: 'Antiguo Testamento' },
  { id: 'PSA', nombre: 'Salmos',           slug: 'salmos',           testamento: 'Antiguo Testamento' },
  { id: 'PRO', nombre: 'Proverbios',       slug: 'proverbios',       testamento: 'Antiguo Testamento' },
  { id: 'ECC', nombre: 'Eclesiastés',      slug: 'eclesiastes',      testamento: 'Antiguo Testamento' },
  { id: 'SNG', nombre: 'Cantares',         slug: 'cantares',         testamento: 'Antiguo Testamento' },
  { id: 'ISA', nombre: 'Isaías',           slug: 'isaias',           testamento: 'Antiguo Testamento' },
  { id: 'JER', nombre: 'Jeremías',         slug: 'jeremias',         testamento: 'Antiguo Testamento' },
  { id: 'LAM', nombre: 'Lamentaciones',    slug: 'lamentaciones',    testamento: 'Antiguo Testamento' },
  { id: 'EZK', nombre: 'Ezequiel',         slug: 'ezequiel',         testamento: 'Antiguo Testamento' },
  { id: 'DAN', nombre: 'Daniel',           slug: 'daniel',           testamento: 'Antiguo Testamento' },
  { id: 'HOS', nombre: 'Oseas',            slug: 'oseas',            testamento: 'Antiguo Testamento' },
  { id: 'JOL', nombre: 'Joel',             slug: 'joel',             testamento: 'Antiguo Testamento' },
  { id: 'AMO', nombre: 'Amós',             slug: 'amos',             testamento: 'Antiguo Testamento' },
  { id: 'OBA', nombre: 'Abdías',           slug: 'abdias',           testamento: 'Antiguo Testamento' },
  { id: 'JON', nombre: 'Jonás',            slug: 'jonas',            testamento: 'Antiguo Testamento' },
  { id: 'MIC', nombre: 'Miqueas',          slug: 'miqueas',          testamento: 'Antiguo Testamento' },
  { id: 'NAM', nombre: 'Nahúm',            slug: 'nahum',            testamento: 'Antiguo Testamento' },
  { id: 'HAB', nombre: 'Habacuc',          slug: 'habacuc',          testamento: 'Antiguo Testamento' },
  { id: 'ZEP', nombre: 'Sofonías',         slug: 'sofonias',         testamento: 'Antiguo Testamento' },
  { id: 'HAG', nombre: 'Hageo',            slug: 'hageo',            testamento: 'Antiguo Testamento' },
  { id: 'ZEC', nombre: 'Zacarías',         slug: 'zacarias',         testamento: 'Antiguo Testamento' },
  { id: 'MAL', nombre: 'Malaquías',        slug: 'malaquias',        testamento: 'Antiguo Testamento' },
  { id: 'MAT', nombre: 'Mateo',            slug: 'mateo',            testamento: 'Nuevo Testamento' },
  { id: 'MRK', nombre: 'Marcos',           slug: 'marcos',           testamento: 'Nuevo Testamento' },
  { id: 'LUK', nombre: 'Lucas',            slug: 'lucas',            testamento: 'Nuevo Testamento' },
  { id: 'JHN', nombre: 'Juan',             slug: 'juan',             testamento: 'Nuevo Testamento' },
  { id: 'ACT', nombre: 'Hechos',           slug: 'hechos',           testamento: 'Nuevo Testamento' },
  { id: 'ROM', nombre: 'Romanos',          slug: 'romanos',          testamento: 'Nuevo Testamento' },
  { id: '1CO', nombre: '1 Corintios',      slug: '1-corintios',      testamento: 'Nuevo Testamento' },
  { id: '2CO', nombre: '2 Corintios',      slug: '2-corintios',      testamento: 'Nuevo Testamento' },
  { id: 'GAL', nombre: 'Gálatas',          slug: 'galatas',          testamento: 'Nuevo Testamento' },
  { id: 'EPH', nombre: 'Efesios',          slug: 'efesios',          testamento: 'Nuevo Testamento' },
  { id: 'PHP', nombre: 'Filipenses',       slug: 'filipenses',       testamento: 'Nuevo Testamento' },
  { id: 'COL', nombre: 'Colosenses',       slug: 'colosenses',       testamento: 'Nuevo Testamento' },
  { id: '1TH', nombre: '1 Tesalonicenses', slug: '1-tesalonicenses', testamento: 'Nuevo Testamento' },
  { id: '2TH', nombre: '2 Tesalonicenses', slug: '2-tesalonicenses', testamento: 'Nuevo Testamento' },
  { id: '1TI', nombre: '1 Timoteo',        slug: '1-timoteo',        testamento: 'Nuevo Testamento' },
  { id: '2TI', nombre: '2 Timoteo',        slug: '2-timoteo',        testamento: 'Nuevo Testamento' },
  { id: 'TIT', nombre: 'Tito',             slug: 'tito',             testamento: 'Nuevo Testamento' },
  { id: 'PHM', nombre: 'Filemón',          slug: 'filemon',          testamento: 'Nuevo Testamento' },
  { id: 'HEB', nombre: 'Hebreos',          slug: 'hebreos',          testamento: 'Nuevo Testamento' },
  { id: 'JAS', nombre: 'Santiago',         slug: 'santiago',         testamento: 'Nuevo Testamento' },
  { id: '1PE', nombre: '1 Pedro',          slug: '1-pedro',          testamento: 'Nuevo Testamento' },
  { id: '2PE', nombre: '2 Pedro',          slug: '2-pedro',          testamento: 'Nuevo Testamento' },
  { id: '1JN', nombre: '1 Juan',           slug: '1-juan',           testamento: 'Nuevo Testamento' },
  { id: '2JN', nombre: '2 Juan',           slug: '2-juan',           testamento: 'Nuevo Testamento' },
  { id: '3JN', nombre: '3 Juan',           slug: '3-juan',           testamento: 'Nuevo Testamento' },
  { id: 'JUD', nombre: 'Judas',            slug: 'judas',            testamento: 'Nuevo Testamento' },
  { id: 'REV', nombre: 'Apocalipsis',      slug: 'apocalipsis',      testamento: 'Nuevo Testamento' }
];

let tamanoActual = 18;
let libroActual = null;
let menuAbierto = false;
// Token de carga para cancelar lecturas previas si el usuario cambia de libro
let cargaActual = 0;

function renderizarLista(filtro = '') {
  const lista = document.getElementById('lista-libros');
  const librosFiltrados = libros.filter(l =>
    l.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  let html = '';
  let testamentoActual = '';

  librosFiltrados.forEach(libro => {
    if (!filtro && libro.testamento !== testamentoActual) {
      testamentoActual = libro.testamento;
      html += `<div class="testamento-sep">${libro.testamento}</div>`;
    }
    const activo = libroActual === libro.id ? ' activo' : '';
    html += `<div class="libro-item${activo}" onclick="cargarLibro('${libro.id}')">${libro.nombre}</div>`;
  });

  if (!html) html = '<div style="padding:8px; color:rgba(200,169,110,0.5); font-size:12px; text-align:center;">Sin resultados</div>';
  lista.innerHTML = html;
}

function filtrarLibros(val) {
  renderizarLista(val);
}

// URL builders
function urlInfoLibro(slug) {
  return `${API_BASE}/book/${slug}`;
}
function urlCapitulo(slug, cap) {
  return `${API_BASE}/read/${versionActual}/${slug}/${cap}`;
}
function urlVersiones() {
  return `${API_BASE}/versions`;
}

async function cargarVersiones() {
  const select = document.getElementById('select-version');
  if (!select) return;
  try {
    const res = await fetch(urlVersiones());
    if (!res.ok) throw new Error('No se pudieron obtener las versiones');
    const versiones = await res.json();
    if (!Array.isArray(versiones) || !versiones.length) return;

    select.innerHTML = versiones
      .map(v => `<option value="${v.version}">${v.name}</option>`)
      .join('');
    select.value = versionActual;
  } catch (err) {
    // Si falla, dejamos la opción por defecto que ya está en el HTML
  }
}

function cambiarVersion(nuevaVersion) {
  if (!nuevaVersion || nuevaVersion === versionActual) return;
  versionActual = nuevaVersion;
  // Si hay un libro abierto, recargarlo con la nueva versión
  if (libroActual) {
    cargarLibro(libroActual);
  }
}

async function cargarLibro(id) {
  const libro = libros.find(l => l.id === id);
  if (!libro) return;

  libroActual = id;
  cerrarMenu();

  // Nuevo token: invalida cualquier carga previa en curso
  const token = ++cargaActual;

  document.getElementById('titulo-libro').textContent = libro.nombre;

  const contenedor = document.getElementById('texto-biblia');
  contenedor.innerHTML =
    `<div id="cargando" style="text-align:center; padding:40px; font-style:italic; color:#6b4422;">
      Cargando el texto sagrado<span class="puntos"></span>
    </div>`;

  try {
    // 1) Obtener cantidad de capítulos
    const infoRes = await fetch(urlInfoLibro(libro.slug));
    if (token !== cargaActual) return;
    if (!infoRes.ok) throw new Error('No se pudo obtener la información del libro');
    const info = await infoRes.json();
    const totalCaps = info.chapters || 1;

    // 2) Preparar contenedor para inserción continua de párrafos
    contenedor.innerHTML = `
      <div id="contenido-libro"></div>
      <div id="indicador-carga" style="text-align:center; padding:16px; font-style:italic; color:#6b4422; opacity:0.75;">
        Desplegando las escrituras<span class="puntos"></span>
        <br><span style="font-size:0.8em; opacity:0.8; display:block; margin-top:6px;">0 / ${totalCaps} capítulos</span>
      </div>
    `;

    const contenidoLibro = document.getElementById('contenido-libro');
    const indicador = document.getElementById('indicador-carga');

    // 3) Recorrer capítulos secuencialmente y agregar al DOM conforme llegan
    for (let cap = 1; cap <= totalCaps; cap++) {
      const res = await fetch(urlCapitulo(libro.slug, cap));
      if (token !== cargaActual) return; // se canceló (otro libro seleccionado)
      if (!res.ok) continue;

      const data = await res.json();
      if (token !== cargaActual) return;

      const versos = Array.isArray(data.vers) ? data.vers : [];
      if (versos.length) {
        contenidoLibro.insertAdjacentHTML('beforeend', construirParrafoCapitulo(cap, versos));
      }

      // Actualizar indicador de progreso
      if (indicador) {
        indicador.innerHTML =
          `Desplegando las escrituras<span class="puntos"></span>
           <br><span style="font-size:0.8em; opacity:0.8; display:block; margin-top:6px;">${cap} / ${totalCaps} capítulos</span>`;
      }
    }

    // 4) Quitar indicador al terminar
    if (token !== cargaActual) return;
    if (indicador && indicador.parentNode) indicador.parentNode.removeChild(indicador);

  } catch (err) {
    if (token !== cargaActual) return;
    contenedor.innerHTML =
      `<div style="text-align:center; padding:40px; font-style:italic; color:#6b4422;">
        No fue posible cargar el texto en este momento.<br>
        <span style="font-size:0.85em; opacity:0.7;">Verifica tu conexión a internet.</span>
      </div>`;
  }
}

function construirParrafoCapitulo(cap, versos) {
  // Construye un párrafo con el número de capítulo y todos los versos unidos.
  // Cada verso lleva un pequeño número de versículo (volado) como referencia.
  const cuerpo = versos.map(v => {
    const num = v.number != null ? v.number : '';
    const texto = (v.verse || '').replace(/\s+/g, ' ').trim();
    return `<sup style="font-family:'Cinzel',serif; font-size:0.65em; opacity:0.55; margin:0 3px 0 2px;">${num}</sup>${texto}`;
  }).join(' ');

  return `<p>
    <span style="font-family:'Cinzel',serif; font-size:0.75em; letter-spacing:1px; opacity:0.6; margin-right:6px;">${cap}</span>${cuerpo}
  </p>`;
}

function cambiarTamano(delta) {
  tamanoActual = Math.min(60, Math.max(12, tamanoActual + delta));
  document.documentElement.style.setProperty('--font-size', tamanoActual + 'px');
  document.getElementById('size-display').textContent = tamanoActual + ' pt';
}

function toggleMenu() {
  menuAbierto = !menuAbierto;
  document.getElementById('panel-menu').classList.toggle('abierto', menuAbierto);
  document.getElementById('overlay').classList.toggle('activo', menuAbierto);
  if (menuAbierto) {
    renderizarLista(document.getElementById('buscar-libro').value);
    document.getElementById('buscar-libro').focus();
  }
}

function cerrarMenu() {
  menuAbierto = false;
  document.getElementById('panel-menu').classList.remove('abierto');
  document.getElementById('overlay').classList.remove('activo');
}

// Inicializar
renderizarLista();
cargarVersiones();
