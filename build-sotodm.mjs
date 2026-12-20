// Genera sotodm/manual/*.html y su índice de búsqueda a partir de sotodm-manual.mjs. Sin dependencias: `node build-sotodm.mjs`.
import { readFileSync, writeFileSync } from 'node:fs';
import { paginas } from './sotodm-manual.mjs';

const V = '20261220', OUT = 'sotodm/manual/', SITE = 'https://sotomontes.com/sotodm/manual/';
const url = (p) => (p.id === 'index' ? './' : `${p.id}.html`);
const texto = (h) => h.replace(/\{\{foto\|[^}]*\}\}/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// ancho y alto de cada captura, para que la página no salte al cargar
function medida(archivo) {
  const b = readFileSync(`sotodm/img/${archivo}.webp`), tipo = b.toString('latin1', 12, 16);
  if (tipo === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (tipo === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw new Error(`webp no reconocido: ${archivo}`);
}
const CHICAS = { popup: 400, progreso: 530, video: 620 };
let primera = true;
const fotos = (h) => h.replace(/\{\{foto\|([^|]+)\|([^|]+)\|([^}]*)\}\}/g, (_, img, alt, pie) => {
  const [w, hh] = medida(img), tope = CHICAS[img] ? ` style="max-width:${CHICAS[img]}px"` : '', lazy = primera ? '' : ' loading="lazy"'; primera = false;
  return `<figure${tope}><a href="../img/${img}.webp"><img src="../img/${img}.webp" alt="${alt}" width="${w}" height="${hh}"${lazy}></a>${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;
});

const grupos = [...new Set(paginas.map((p) => p.grupo))];
const menu = (actual) => grupos.map((g) => `<div class="side-grupo"><h2>${g}</h2><ul>${paginas.filter((p) => p.grupo === g).map((p) => `<li><a href="${url(p)}"${p === actual ? ' aria-current="page"' : ''}>${p.menu}</a></li>`).join('')}</ul></div>`).join('');

const indice = [];
paginas.forEach((p, i) => {
  primera = true;
  const partes = p.html.split(/(?=<h2 id=)/);
  for (const t of partes) {
    const m = /^<h2 id="([^"]+)">(.*?)<\/h2>/.exec(t);
    const cuerpo = texto(m ? t.slice(m[0].length) : `${p.lede} ${t}`);
    indice.push({ p: p.titulo, s: m ? texto(m[2]) : '', u: url(p) + (m ? `#${m[1]}` : ''), t: cuerpo });
  }
  const toc = [...p.html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)];
  const ant = paginas[i - 1], sig = paginas[i + 1];
  writeFileSync(`${OUT}${p.id}.html`, `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.id === 'index' ? 'Manual de SotoDM' : `${p.titulo} · Manual de SotoDM`}</title>
<meta name="description" content="${texto(p.lede)}">
<link rel="icon" href="../img/logo.png" type="image/png">
<link rel="canonical" href="${SITE}${p.id === 'index' ? '' : `${p.id}.html`}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="manual.css?v=${V}">
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="top">
  <a class="brand" href="../"><img src="../img/logo.png" alt="" width="28" height="28"><span>SotoDM</span></a>
  <nav class="top-links" aria-label="Sitio"><a href="../">Inicio</a><a href="./"${p.id === 'index' ? ' aria-current="page"' : ''}>Manual</a><a href="problemas.html">Ayuda</a></nav>
</header>
<div class="layout">
  <details class="side" open>
    <summary>Contenido y búsqueda</summary>
    <div class="buscar" role="search"><label for="q">Buscar en el manual</label><input id="q" type="search" autocomplete="off" spellcheck="false"><div id="hallazgos" class="hallazgos" aria-live="polite" hidden></div></div>
    <nav id="menu" aria-label="Manual">${menu(p)}</nav>
  </details>
  <main id="contenido" class="doc">
    <p class="grupo">${p.grupo}</p>
    <h1>${p.titulo}</h1>
    <p class="lede">${p.lede}</p>
${fotos(p.html).trim()}
    <nav class="pasos" aria-label="Páginas">${ant ? `<a class="paso" href="${url(ant)}"><span>Anterior</span><b>${ant.menu}</b></a>` : '<span></span>'}${sig ? `<a class="paso sig" href="${url(sig)}"><span>Siguiente</span><b>${sig.menu}</b></a>` : ''}</nav>
    <footer class="pie">Manual de SotoDM 0.9.0. © 2026 Sebastian Sotomontes.</footer>
  </main>
  <aside class="toc" aria-label="En esta página">${toc.length > 1 ? `<h2>En esta página</h2><ul>${toc.map(([, id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul>` : ''}</aside>
</div>
<script src="manual.js?v=${V}" defer></script>
</body>
</html>
`);
});
writeFileSync(`${OUT}indice.json`, JSON.stringify(indice));
console.log(`${paginas.length} páginas, ${indice.length} secciones en el buscador`);
