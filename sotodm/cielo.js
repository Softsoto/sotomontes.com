// Portada de SotoDM: atardecer en el páramo en pixel art, con frailejones y la avioneta que lleva la pancarta.
// Se pinta pequeño y el navegador lo agranda sin suavizar, igual que las escenas del programa.
// © 2026 Sebastian Sotomontes
(() => {
  const cv = document.getElementById("cielo"); if (!cv) return;
  const g = cv.getContext("2d"), quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const BANDAS = [["#17143f", 0], ["#1c184c", .12], ["#231e5c", .24], ["#2d266e", .36], ["#3a3080", .47], ["#4f3d8c", .56], ["#70508f", .63], ["#9a6788", .69], ["#c98674", .74], ["#e9b061", .78]];
  const LETRAS = { S: "111100111001111", O: "111101101101111", T: "111010010010010", D: "110101101101110", M: "101111111101101" };
  let W = 0, H = 0, fondo, nubes = [], avion = 0, raf = 0, antes = 0;
  // azar con semilla: el paisaje es el mismo en cada visita
  let s = 7; const azar = (a, b) => { s = (s * 16807) % 2147483647; return a + (s / 2147483647) * (b - a); };
  const r = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const cerro = (c, base, amp, largo, fase, col) => { for (let x = 0; x < W; x++) { const y = base + Math.sin(x / largo + fase) * amp + Math.sin(x / largo * 2.7 + fase) * amp * .4 + Math.sin(x / largo * 7) * amp * .12; r(c, x, y, 1, H - y, col); } };

  function frailejon(c, x, y, k, col) {
    r(c, x - k * .6, y - k * 4, k * 1.2, k * 4.4, col);                                 // tronco con su abrigo de hojas secas
    for (let i = 0; i < 5; i++) r(c, x - k * .9, y - k * (.4 + i * .75), k * 1.8, 1, i % 2 ? "#2c2555" : col);
    for (let i = 0; i <= 12; i++) {                                                      // roseta de hojas plateadas
      const a = Math.PI * (-.08 + 1.16 * i / 12), l = k * (i % 2 ? 2.5 : 3);
      for (let t = k * .3; t < l; t += .7) r(c, x + Math.cos(a) * t, y - k * 4.1 - Math.sin(a) * t * .85, 1, 1, t > l * .62 ? "#a8a3d6" : i % 2 ? "#5f589b" : "#7f79ba");
    }
    for (const [d, h] of [[-1.1, 7.2], [.1, 8.3], [1.2, 7.5]]) { r(c, x + d * k, y - k * h, 1, k * (h - 5.6), "#5f589b"); r(c, x + d * k - .5, y - k * h - 1, 2, 2, "#f2b632"); } // flores
  }
  function preparar() {
    W = Math.max(80, Math.ceil(cv.clientWidth / 4)); H = Math.max(80, Math.ceil(cv.clientHeight / 4));
    cv.width = W; cv.height = H; s = 7;
    fondo = document.createElement("canvas"); fondo.width = W; fondo.height = H;
    const c = fondo.getContext("2d");
    BANDAS.forEach(([col, y]) => r(c, 0, y * H, W, H, col));
    for (let i = 0; i < W * .22; i++) r(c, azar(0, W), azar(0, H * .34), 1, 1, i % 4 ? "#8f88c9" : "#f4f1ff");
    cerro(c, H * .74, H * .035, 46, 1.2, "#43356f");
    cerro(c, H * .80, H * .03, 30, 3.4, "#2b2455");
    cerro(c, H * .87, H * .02, 38, .4, "#171336");
    const k = Math.max(2, H / 70);
    for (let x = k * 4; x < W; x += azar(k * 10, k * 26)) frailejon(c, x, H * .885 + azar(0, k * 2), k * azar(.8, 1.35), "#171336");
    nubes = Array.from({ length: Math.ceil(W / 60) }, () => ({ x: azar(0, W), y: azar(H * .1, H * .58), w: azar(12, 30), v: azar(.4, 1.3) }));
    avion = W * .78;
  }

  function pintar(t) {
    g.drawImage(fondo, 0, 0);
    for (const n of nubes) { const col = n.y > H * .4 ? "#8a68a0" : "#39327a"; r(g, n.x, n.y + 2, n.w, 2, col); r(g, n.x + 3, n.y, n.w * .55, 2, col); r(g, n.x + 5, n.y + 4, n.w * .6, 1, col); }
    const x = avion, y = H * .17 + Math.sin(t / 900) * 1.5;
    r(g, x - 46, y, 29, 9, "#f4f1ff"); r(g, x - 46, y + 8, 29, 1, "#b9b2e6"); r(g, x - 17, y + 4, 9, 1, "#b9b2e6");
    let cx = x - 44; for (const l of "SOTODM") { [...LETRAS[l]].forEach((b, i) => { if (b === "1") r(g, cx + i % 3, y + 2 + (i / 3 | 0), 1, 1, "#2b2468"); }); cx += 4.4; }
    r(g, x - 8, y + 2, 13, 4, "#f2b632"); r(g, x - 9, y - 1, 2, 5, "#d98f1f"); r(g, x - 3, y + 4, 7, 1, "#8a5a12"); r(g, x, y, 4, 2, "#e8f0ff"); r(g, x + 5, y + 3, 2, 2, "#b9b2e6");
    if ((t / 70 | 0) % 2 || quieto.matches) r(g, x + 7, y + 1, 1, 6, "#b9b2e6");
  }

  function cuadro(t) {
    raf = requestAnimationFrame(cuadro);
    if (t - antes < 33) return;
    const d = Math.min(.1, (t - antes) / 1000); antes = t;
    avion += d * 9; if (avion > W + 60) avion = -10;
    for (const n of nubes) { n.x += n.v * d; if (n.x > W + 4) n.x = -n.w - 4; }
    pintar(t);
  }
  const andar = () => { cancelAnimationFrame(raf); raf = 0; if (quieto.matches) pintar(0); else raf = requestAnimationFrame(cuadro); };
  new ResizeObserver(() => { const w = Math.max(80, Math.ceil(cv.clientWidth / 4)), h = Math.max(80, Math.ceil(cv.clientHeight / 4)); if (w !== W || h !== H) { preparar(); pintar(0); } }).observe(cv);
  // fuera de la pantalla no gasta nada
  new IntersectionObserver(([e]) => { if (e.isIntersecting) andar(); else { cancelAnimationFrame(raf); raf = 0; } }).observe(cv);
  quieto.addEventListener("change", andar);
  preparar(); pintar(0);
})();
