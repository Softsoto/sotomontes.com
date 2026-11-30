// Documentación del SDK de Sotos → sotos-web/sdk/*.html
// Uso: node build-sdk.mjs   ·   © 2026 Sebastian Sotomontes
import fs from "node:fs"; import path from "node:path";
const OUT = path.resolve("sotos-web/sdk");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// bloque de código: escapa y atenúa los comentarios (// … y # … en bash)
const code = (lang, src) => {
  const body = esc(src.replace(/^\n/, "").replace(/\s+$/, "")).split("\n").map((l) => {
    const m = lang === "bash" ? /^(.*?)(#\s.*)$/.exec(l) : /^(.*?)(\/\/.*)$/.exec(l);
    return m && !/https?:$/.test(m[1]) ? `${m[1]}<span class="c-com">${m[2]}</span>` : l;
  }).join("\n");
  return `<div class="codigo"><div class="codigo-head"><span>${lang}</span><button class="btn-copiar" type="button">Copiar</button></div><pre><code>${body}</code></pre></div>`;
};
const table = (head, rows) => `<div class="tabla-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const PAGES = [
  { file: "index.html", group: "Empezar", title: "Introducción", lede: "Crea apps para la Tienda de Sotos con HTML, CSS y JavaScript.", body: `
<p>Una app de Sotos es una página web que corre en su propia ventana del escritorio. Con el SDK abre y guarda archivos en Sotos Drive, guarda datos en la cuenta de cada persona, manda avisos, se conecta a internet de forma segura y sigue el tema claro u oscuro.</p>
<div class="tarjetas">
  <a href="inicio.html"><b>Inicio rápido</b><span>Tu primera app en tres pasos.</span></a>
  <a href="api.html"><b>La API</b><span>Archivos, datos, red, avisos y eventos.</span></a>
  <a href="permisos.html"><b>Permisos</b><span>Qué puede pedir una app y cómo se aísla.</span></a>
  <a href="ejemplo.html"><b>Ejemplo completo</b><span>Notas Markdown con vista previa.</span></a>
</div>
<h2 id="que-trae">Qué trae</h2>
${table(["Archivo", "Para qué"], [
  ["<code>sotos-sdk.js</code>", "El SDK. Las apps lo cargan desde <code>/sdk/sotos-sdk.js</code>, que sirve cada instalación de Sotos."],
  ["<code>sotos-sdk.d.ts</code>", "Tipos para el autocompletado del editor."],
  ["<code>manifest.mjs</code>", "Las reglas de <code>sotos-app.json</code>; el servidor usa las mismas al instalar."],
  ["<code>crear-app.mjs</code>", "Crea el esqueleto de una app nueva."],
  ["<code>empaquetar-app.mjs</code>", "Revisa la app y la empaqueta en <code>.zip</code>."],
  ["<code>ejemplos/notas-md/</code>", "Una app completa de ejemplo."],
])}
<h2 id="requisitos">Requisitos</h2>
<p>Node.js 18 o más nuevo para las herramientas, y una instalación de Sotos 3.10 o posterior donde probar tu app. No hace falta ningún framework ni paso de compilación.</p>
<p><a class="btn btn-accent" href="sotos-sdk-1.zip" download>Descargar el SDK (.zip)</a></p>
<p class="nota">El SDK, las herramientas y el ejemplo son MIT. Tus apps son tuyas: elige la licencia que quieras.</p>` },

  { file: "inicio.html", group: "Empezar", title: "Inicio rápido", lede: "De cero a una app instalada en tres pasos.", body: `
<h2 id="crear">1. Crea la app</h2>
${code("bash", `
node sdk/crear-app.mjs lista-compras "Lista de compras"   # crea la carpeta lista-compras/`)}
<p>Quedan listos <code>sotos-app.json</code>, <code>index.html</code>, <code>estilo.css</code> y <code>app.js</code>.</p>
<h2 id="editar">2. Escribe tu código</h2>
<p>Carga el SDK en tu HTML y espera a que esté listo:</p>
${code("html", `
<script src="/sdk/sotos-sdk.js"></script>
<script src="app.js"></script>`)}
${code("js", `
const info = await sotos.ready;   // { app, lang, theme: { dark, accent }, user? }
document.querySelector("h1").textContent = "Hola, " + (info.user?.name || "mundo");`)}
<h2 id="empaquetar">3. Empaqueta e instala</h2>
${code("bash", `
node sdk/empaquetar-app.mjs lista-compras   # → lista-compras-1.0.0.zip`)}
<p>Sube el <code>.zip</code> en <b>Administración → Apps → Instalar una app (.zip)</b>. La app aparece en la Tienda y cada persona la agrega a su cuenta.</p>
<p>Para actualizarla, sube la versión nueva: reemplaza a la anterior y conserva los datos de cada persona.</p>
<h2 id="probar">Probar mientras desarrollas</h2>
<ol>
  <li>Arranca Sotos en tu equipo.</li>
  <li>Para cada cambio, vuelve a empaquetar y subir el <code>.zip</code>.</li>
  <li>Los errores de tu app aparecen en la consola del navegador, en el marco de la app.</li>
</ol>` },

  { file: "manifiesto.html", group: "Guía", title: "sotos-app.json", lede: "El manifiesto dice quién es tu app y qué puede hacer.", body: `
${code("json", `
{
  "id": "lista-compras",
  "name": "Lista de compras",
  "version": "1.0.0",
  "description": "Una frase que diga qué hace.",
  "author": "Tu nombre",
  "icon": "shopping_cart",
  "color": "#4f7a3a",
  "category": "Productividad",
  "entry": "index.html",
  "width": 900,
  "height": 620,
  "permissions": ["storage", "notify"],
  "opens": [],
  "hosts": [],
  "homepage": "https://…"
}`)}
<h2 id="campos">Campos</h2>
${table(["Campo", "Qué es"], [
  ["<code>id</code>", "2 a 30 letras minúsculas, números o guiones. Único en el servidor; no puede ser el de una app de Sotos."],
  ["<code>name</code>", "El nombre que se ve en la Tienda y en la ventana (hasta 40 caracteres)."],
  ["<code>version</code>", "<code>mayor.menor.parche</code>, por ejemplo <code>1.0.0</code>."],
  ["<code>icon</code>", "Un ícono de Material Symbols, por ejemplo <code>edit_note</code>."],
  ["<code>color</code>", "Color de la ficha del ícono, en hexadecimal."],
  ["<code>entry</code>", "La página que se abre. Por defecto <code>index.html</code>; rutas relativas dentro de la app."],
  ["<code>width</code>, <code>height</code>", "Tamaño inicial de la ventana."],
  ["<code>permissions</code>", "Lo que la app puede pedir. Se muestran en la Tienda antes de instalarla."],
  ["<code>opens</code>", "Extensiones que sabe abrir (<code>[\"md\",\"txt\"]</code>). Aparece «Abrir con» en Archivos. Requiere <code>files.read</code>."],
  ["<code>hosts</code>", "Sitios de internet a los que se conecta, con el permiso <code>net</code>."],
])}` },

  { file: "permisos.html", group: "Guía", title: "Permisos", lede: "Una app solo puede hacer lo que declara, y la persona lo ve antes de instalarla.", body: `
${table(["Permiso", "Para qué"], [
  ["<code>files.read</code>", "Abrir los archivos <b>que la persona elija</b> en el selector o con «Abrir con». La app nunca ve el resto del Drive."],
  ["<code>files.write</code>", "Guardar con «Guardar como» donde la persona elija, y reescribir archivos que ya le dio."],
  ["<code>storage</code>", "Guardar datos propios de la app en la cuenta de cada persona, hasta 8 MB."],
  ["<code>notify</code>", "Mandar avisos a la campana de notificaciones."],
  ["<code>user</code>", "Ver el nombre y el idioma de quien usa la app."],
  ["<code>net</code>", "Conectarse a internet, <b>solo</b> a los sitios declarados en <code>hosts</code>. Solo HTTPS, nunca a la red privada, sin problemas de CORS."],
  ["<code>microphone</code>", "Usar el micrófono; el navegador además se lo pregunta a la persona."],
  ["<code>camera</code>", "Usar la cámara, igual que el micrófono."],
])}
<p>Si falta un permiso, la promesa se rechaza con <code>error.code === "permission"</code>.</p>
${code("js", `
try { await sotos.notify("Listo"); }
catch (e) { if (e.code === "permission") console.warn("Falta «notify» en sotos-app.json"); }`)}` },

  { file: "api.html", group: "Referencia", title: "La API", lede: "Todo está en el objeto global sotos y devuelve promesas.", body: `
<h2 id="ready">sotos.ready</h2>
${code("js", `
const info = await sotos.ready;   // { app: { id, name, version }, lang, theme: { dark, accent }, user? }`)}
<h2 id="files">sotos.files</h2>
<p>La persona elige; tu app solo recibe lo que eligió. Un archivo es <code>{ id, name, size, type, ext, mtime }</code>.</p>
${code("js", `
const [f] = await sotos.files.pick({ exts: ["md", "txt"] });       // [] si cancela
const texto = await (await sotos.files.read(f)).text();            // Blob
const nuevo = await sotos.files.save({ name: "nota.md", data: texto }); // «Guardar como» → archivo o null
await sotos.files.write(nuevo, "contenido nuevo");                // reescribe uno que ya te dieron
const carpeta = await sotos.files.pickFolder();                   // la persona elige una carpeta
await sotos.files.saveIn(carpeta, { name: "foto.webp", data: blob });
const recientes = await sotos.files.recent();                     // los que ya le dieron a tu app
await sotos.files.forget(recientes[0]);`)}
<p>Los archivos que vienen de «Desde este equipo» traen <code>local: true</code>: se leen, pero para guardarlos en Sotos usa <code>files.save</code>.</p>
<h2 id="storage">sotos.storage</h2>
${code("js", `
await sotos.storage.set("ajustes", { fuente: 16 });
const ajustes = await sotos.storage.get("ajustes");   // null si no existe
await sotos.storage.remove("ajustes");
const claves = await sotos.storage.keys();`)}
<h2 id="net">sotos.net.fetch</h2>
<p>Como <code>fetch</code>, pero solo a los sitios de <code>hosts</code>. Las consultas GET iguales se reusan durante un minuto; pasa <code>fresh: true</code> para datos en vivo.</p>
${code("js", `
const r = await sotos.net.fetch("https://api.open-meteo.com/v1/forecast?latitude=4.6&longitude=-74.1&current=temperature_2m");
const clima = await r.json();   // también r.text() y r.blob()`)}
<h2 id="notify">Avisos y ventana</h2>
${code("js", `
sotos.notify({ title: "Listo", body: "Se exportó tu lista" });
sotos.window.setTitle("Compras de diciembre");
sotos.window.close();`)}
<h2 id="eventos">Eventos</h2>
${code("js", `
sotos.on("theme", (t) => console.log(t.dark, t.accent));   // cambia en vivo
sotos.on("open", (archivo) => abrir(archivo));             // «Abrir con» desde Archivos`)}
<p><code>sotos.on</code> devuelve una función para dejar de escuchar.</p>` },

  { file: "tema.html", group: "Referencia", title: "Tema y color", lede: "Tu app se ve como el resto del escritorio sin esfuerzo.", body: `
<p>El SDK pone <code>data-sotos-theme="dark"</code> o <code>"light"</code> en <code>&lt;html&gt;</code>, y la variable <code>--sotos-accent</code> con el color de acento de la persona. Ambos cambian en vivo.</p>
${code("css", `
:root { --fondo: #ffffff; --texto: #1f2328; }
:root[data-sotos-theme="dark"] { --fondo: #1b1e23; --texto: #eceef1; }
body { background: var(--fondo); color: var(--texto); }
button.principal { background: var(--sotos-accent); }`)}` },

  { file: "seguridad.html", group: "Referencia", title: "Seguridad", lede: "Cada app corre aislada del resto de Sotos.", body: `
<ul class="lista">
  <li>Se sirve con <code>Content-Security-Policy: sandbox</code> dentro de un <code>&lt;iframe sandbox&gt;</code> <b>sin</b> <code>allow-same-origin</code>: tiene un origen propio y opaco.</li>
  <li>No puede leer la sesión ni las cookies, ni llamar a la API de Sotos. Todo pasa por el SDK y el escritorio revisa los permisos en cada llamada.</li>
  <li>Solo carga sus propios archivos y los de Sotos: las librerías van dentro del <code>.zip</code>, sin CDN.</li>
  <li>No hay salida directa a internet: la red va por <code>sotos.net.fetch</code>.</li>
  <li>No hay <code>localStorage</code>, <code>sessionStorage</code>, <code>indexedDB</code> ni cookies: usa <code>sotos.storage</code>. <code>empaquetar-app.mjs</code> te avisa si tu código los usa.</li>
  <li>Sí puedes usar módulos JS, WebAssembly, <code>&lt;canvas&gt;</code>, audio y video.</li>
</ul>` },

  { file: "ejemplo.html", group: "Ejemplos", title: "Notas Markdown", lede: "Una app completa: escribe en Markdown con vista previa al lado.", body: `
<p>Viene en <code>ejemplos/notas-md/</code> dentro del SDK. Abre y guarda archivos <code>.md</code>, recuerda el último que abriste y aparece en «Abrir con» de Archivos.</p>
${code("json", `
{
  "id": "notas-md",
  "name": "Notas Markdown",
  "version": "1.0.0",
  "icon": "edit_note",
  "permissions": ["files.read", "files.write", "storage", "notify", "user"],
  "opens": ["md", "markdown"]
}`)}
${code("js", `
async function abrir(archivo) {
  texto.value = await (await sotos.files.read(archivo)).text();
  actual = archivo; nombre(archivo.name); pintar();
}
document.querySelector("#abrir").onclick = async () => {
  const [f] = await sotos.files.pick({ exts: ["md", "markdown", "txt"] });
  if (f) abrir(f);
};
sotos.on("open", abrir);   // «Abrir con» desde Archivos`)}
${code("bash", `
node sdk/empaquetar-app.mjs sdk/ejemplos/notas-md   # → notas-md-1.0.0.zip`)}` },
];

const groups = [...new Set(PAGES.map((p) => p.group))];
const nav = (cur) => groups.map((g) => `<div class="side-grupo"><h2>${g}</h2><ul>${PAGES.filter((p) => p.group === g).map((p) => `<li><a href="${p.file}"${p.file === cur ? ' aria-current="page"' : ""}>${p.title}</a></li>`).join("")}</ul></div>`).join("");

fs.mkdirSync(OUT, { recursive: true });
PAGES.forEach((p, i) => {
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title === "Introducción" ? "SDK de Sotos" : p.title + " · SDK de Sotos"}</title>
<meta name="description" content="${esc(p.lede)}">
<link rel="icon" href="../img/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;600;800&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="sdk.css?v=20261129b">
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="top">
  <a class="brand" href="index.html"><img src="../img/logo.svg" alt="" width="28" height="28"><span>sotos</span><span class="brand-sdk">sdk</span></a>
  <nav class="top-links" aria-label="Sitio"><a href="../">Sotos Web</a><a href="../demo/">Demo</a><a href="sotos-sdk-1.zip" download>Descargar</a></nav>
</header>
<div class="layout">
  <details class="side" open>
    <summary>Contenido</summary>
    <nav aria-label="Documentación">${nav(p.file)}</nav>
  </details>
  <main id="contenido" class="doc">
    <p class="grupo">${p.group}</p>
    <h1>${p.title}</h1>
    <p class="lede">${esc(p.lede)}</p>
    ${p.body}
    <nav class="pasos" aria-label="Páginas">${prev ? `<a class="paso" href="${prev.file}"><span>Anterior</span><b>${prev.title}</b></a>` : "<span></span>"}${next ? `<a class="paso sig" href="${next.file}"><span>Siguiente</span><b>${next.title}</b></a>` : ""}</nav>
    <footer class="pie">© 2026 Sebastian Sotomontes. SDK con licencia MIT.</footer>
  </main>
  ${toc.length > 1 ? `<aside class="toc" aria-label="En esta página"><h2>En esta página</h2><ul>${toc.map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join("")}</ul></aside>` : ""}
</div>
<script>
  document.querySelectorAll(".btn-copiar").forEach((b) => b.addEventListener("click", async () => {
    const t = b.closest(".codigo").querySelector("code").textContent;
    try { await navigator.clipboard.writeText(t); b.textContent = "Copiado"; } catch { b.textContent = "Selecciónalo"; }
    setTimeout(() => { b.textContent = "Copiar"; }, 2000);
  }));
  if (matchMedia("(max-width: 900px)").matches) document.querySelector(".side").removeAttribute("open");
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, p.file), html);
  console.log("ok", p.file);
});
