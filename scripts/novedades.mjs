// Genera sotos-web/novedades/index.html desde el CHANGELOG.md de Sotos.
// Uso: node scripts/novedades.mjs [ruta al CHANGELOG.md]
// © 2026 Sebastian Sotomontes
import fs from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(import.meta.dirname, "..");
const ORIGEN = process.argv[2] || path.resolve(RAIZ, "../SotosOS/CHANGELOG.md");
const DESTINO = path.join(RAIZ, "sotos-web/novedades/index.html");
const REPO = "https://github.com/Softsoto/SotosWeb/blob/main/";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// texto en línea: `código`, **negrita**, [enlace](url)
function enLinea(txt) {
  // el código se aparta primero para que la negrita pueda envolverlo («**proxy (`px.mjs`)**»)
  const codigos = [];
  let h = esc(txt.replace(/`([^`]+)`/g, (_, c) => `\u0000${codigos.push(c) - 1}\u0000`));
  h = h.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const url = /^https?:/.test(u) ? u : REPO + u.replace(/^\.\//, "");
    return `<a href="${url}">${t}</a>`;
  });
  return h.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codigos[+i])}</code>`);
}
const slug = (t) => "v-" + t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const lineas = fs.readFileSync(ORIGEN, "utf8").replace(/\r/g, "").split("\n");
const versiones = []; // { titulo, fecha, id, html }
let actual = null, html = [], pila = []; // pila de niveles de lista abiertos
const cerrarListas = (hasta = -1) => { while (pila.length && pila[pila.length - 1] > hasta) { html.push("</li></ul>"); pila.pop(); } };
const cerrarVersion = () => { if (!actual) return; cerrarListas(); actual.html = html.join("\n"); versiones.push(actual); html = []; };

for (const l of lineas) {
  if (/^## /.test(l)) {
    cerrarVersion();
    const t = l.slice(3).trim();
    const m = /^(.+?)\s+—\s+(.+)$/.exec(t);
    let titulo = m ? m[1] : t, fecha = m ? m[2] : "";
    const lanz = /^(.+?)\s+\((.+)\)$/.exec(fecha || titulo);
    if (!m && lanz) { titulo = t; fecha = ""; }
    actual = { titulo, fecha, id: slug(titulo) };
    continue;
  }
  if (!actual) continue; // encabezado del archivo
  const li = /^(\s*)- (.*)$/.exec(l);
  if (li) {
    const nivel = Math.floor(li[1].length / 2);
    if (pila.length && pila[pila.length - 1] >= nivel) { cerrarListas(nivel); if (pila[pila.length - 1] === nivel) html.push("</li><li>" + enLinea(li[2])); else { html.push("<ul><li>" + enLinea(li[2])); pila.push(nivel); } }
    else { html.push("<ul><li>" + enLinea(li[2])); pila.push(nivel); }
    continue;
  }
  if (!l.trim()) continue;
  cerrarListas();
  if (/^### /.test(l)) html.push(`<h3>${enLinea(l.slice(4).trim())}</h3>`);
  else if (/^> /.test(l)) html.push(`<p class="aviso">${enLinea(l.slice(2).trim())}</p>`);
  else html.push(`<p>${enLinea(l.trim())}</p>`);
}
cerrarVersion();

// índice lateral: en desarrollo, 3.x y 2.x
const grupos = [["Ahora", (v) => !/^\d/.test(v.titulo)], ["Sotos 3", (v) => /^3/.test(v.titulo)], ["Sotos 2", (v) => /^2/.test(v.titulo)]];
const indice = grupos.map(([nombre, f]) => { const vs = versiones.filter(f); if (!vs.length) return ""; return `<div class="side-grupo"><h2>${nombre}</h2><ul>${vs.map((v) => `<li><a href="#${v.id}">${esc(v.titulo)}</a></li>`).join("")}</ul></div>`; }).join("");
const cuerpo = versiones.map((v) => `<section class="version" id="${v.id}" aria-labelledby="${v.id}-t">
<h2 id="${v.id}-t">${esc(v.titulo)}${v.fecha ? ` <span class="fecha">${esc(v.fecha)}</span>` : ""}</h2>
${v.html}
</section>`).join("\n");

const pagina = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Novedades de Sotos Web</title>
<meta name="description" content="Todo lo nuevo en cada versión de Sotos, de la más reciente a la primera.">
<link rel="icon" href="../img/logo.svg" type="image/svg+xml">
<link rel="canonical" href="https://sotomontes.com/sotos-web/novedades/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../sdk/sdk.css?v=20261212">
<link rel="stylesheet" href="novedades.css?v=20261212">
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="top">
  <a class="brand" href="../"><img src="../img/logo.svg" alt="" width="28" height="28"><span>sotos</span></a>
  <nav class="top-links" aria-label="Sitio"><a href="../">Sotos Web</a><a href="../demo/">Demo</a><a href="https://github.com/Softsoto/SotosWeb/releases/latest">Descargar</a></nav>
</header>
<div class="layout layout-novedades">
  <details class="side" open>
    <summary>Versiones</summary>
    <nav aria-label="Versiones">${indice}</nav>
  </details>
  <main id="contenido" class="doc">
    <p class="grupo">Historial</p>
    <h1>Novedades</h1>
    <p class="lede">Todo lo nuevo en cada versión de Sotos, de la más reciente a la primera.</p>
${cuerpo}
    <footer class="pie">© 2026 Sebastian Sotomontes. Sotos es software libre con licencia MIT. <a href="${REPO}CHANGELOG.md">Ver en GitHub</a>.</footer>
  </main>
</div>
<script>
  if (matchMedia("(max-width: 900px)").matches) document.querySelector(".side").removeAttribute("open");
  // marca en el índice la versión que se está leyendo
  const links = new Map([...document.querySelectorAll('.side a')].map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { links.forEach((a) => a.removeAttribute("aria-current")); links.get(e.target.id)?.setAttribute("aria-current", "true"); } }), { rootMargin: "-20% 0px -70% 0px" });
  document.querySelectorAll(".version").forEach((s) => io.observe(s));
</script>
</body>
</html>
`;
fs.mkdirSync(path.dirname(DESTINO), { recursive: true });
fs.writeFileSync(DESTINO, pagina);
console.log(`novedades: ${versiones.length} versiones → ${path.relative(RAIZ, DESTINO)}`);
