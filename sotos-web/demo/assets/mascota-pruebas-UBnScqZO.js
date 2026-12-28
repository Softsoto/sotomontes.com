import{c as z,j as e,r as t,v as I}from"./client-BneToGDv.js";import w from"./SotoMascotPortrait-B1beedog.js";const l=new URLSearchParams(location.search),o=(n,s=0)=>l.has(n)?Number(l.get(n)):s,d=l.get("congelar")==="1";function P(){const n=t.useRef(null),[s,b]=t.useState(!d),[m,j]=t.useState(!0),[p,c]=t.useState(o("inclinar")),[u,v]=t.useState("idle"),[y,C]=t.useState({}),k=o("tam",420);t.useEffect(()=>{if(window.__mascota={parpadear:r=>{var i;return(i=n.current)==null?void 0:i.parpadear(r)},empujar:(r,i)=>{var f;return(f=n.current)==null?void 0:f.empujar(r,i)},saludar:()=>{var r;return(r=n.current)==null?void 0:r.saludar()},estado:()=>{var r;return((r=n.current)==null?void 0:r.estado())??{}}},d)return;const a=setInterval(()=>n.current&&C(n.current.estado()),250);return()=>clearInterval(a)},[]);const N=d?{coletaIzq:o("izq"),coletaDer:o("der"),flequillo:o("fle")}:null,E=l.get("ojos")||null,x=l.get("fondo")||"claro",h=e.jsx(w,{ref:n,tamano:k,parpadeo:s,cabello:m,headTilt:p,interaccion:u,congelarCabello:N,forzarOjos:E});if(d)return e.jsx("div",{className:"mp-solo mp-"+x,children:h});const S=a=>typeof a=="number"?a.toFixed(2):JSON.stringify(a);return e.jsxs("main",{className:"mp",children:[e.jsx("section",{className:"mp-escena mp-"+x,children:h}),e.jsxs("section",{className:"mp-panel",children:[e.jsx("h1",{children:"Mascota de Sotos"}),e.jsx("p",{children:"Animación 1 (parpadeo) y 2 (cabello)."}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:s,onChange:a=>b(a.target.checked)})," Parpadeo"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:m,onChange:a=>j(a.target.checked)})," Cabello"]}),e.jsxs("label",{children:["Inclinar cabeza: ",p,"°",e.jsx("input",{type:"range",min:-6,max:6,step:.5,value:p,onChange:a=>c(Number(a.target.value))})]}),e.jsxs("div",{className:"mp-fila",children:[e.jsx("button",{onClick:()=>c(-6),children:"Inclinar a la izquierda"}),e.jsx("button",{onClick:()=>c(0),children:"Centro"}),e.jsx("button",{onClick:()=>c(6),children:"Inclinar a la derecha"})]}),e.jsxs("div",{className:"mp-fila",children:[e.jsx("button",{onClick:()=>{var a;return(a=n.current)==null?void 0:a.parpadear(!1)},children:"Parpadear"}),e.jsx("button",{onClick:()=>{var a;return(a=n.current)==null?void 0:a.parpadear(!0)},children:"Parpadeo doble"}),e.jsx("button",{onClick:()=>{var a;return(a=n.current)==null?void 0:a.saludar()},children:"Saludar"})]}),e.jsxs("div",{className:"mp-fila",children:[e.jsx("button",{onClick:()=>{var a;return(a=n.current)==null?void 0:a.empujar("izq",40)},children:"Empujar coleta izquierda"}),e.jsx("button",{onClick:()=>{var a;return(a=n.current)==null?void 0:a.empujar("der",40)},children:"Empujar coleta derecha"})]}),e.jsxs("label",{children:["Estado",e.jsxs("select",{value:u,onChange:a=>v(a.target.value),children:[e.jsx("option",{value:"idle",children:"Normal"}),e.jsx("option",{value:"attentive",children:"Atenta"}),e.jsx("option",{value:"sleepy",children:"Somnolienta"})]})]}),e.jsx("dl",{className:"mp-estado",children:Object.entries(y).map(([a,r])=>e.jsxs(I.Fragment,{children:[e.jsx("dt",{children:a}),e.jsx("dd",{children:S(r)})]},a))}),e.jsx("p",{className:"mp-nota",children:"Para probar el movimiento reducido, actívalo en el sistema (Windows: Configuración → Accesibilidad → Efectos visuales → Efectos de animación)."})]})]})}const g=document.createElement("style");g.textContent=`
:root { --fondo: #eef2f9; --tinta: #152036; --suave: #5b6880; --raya: #d6dce8; --acento: #4c8dff; }
* { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; }
body { background: var(--fondo); color: var(--tinta); font: 15px/1.45 "Segoe UI", Inter, sans-serif; }
.mp { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 24px; padding: 24px; min-height: 100vh; }
.mp-escena { display: grid; place-items: center; border-radius: 16px; border: 1px solid var(--raya); }
.mp-claro { background: #fff; }
.mp-oscuro { background: #0f1626; }
.mp-cuadros { background: repeating-conic-gradient(#d9dee7 0 25%, #fff 0 50%) 0 0 / 32px 32px; }
.mp-panel { display: grid; align-content: start; gap: 12px; }
.mp-panel h1 { margin: 0; font-size: 22px; }
.mp-panel p { margin: 0; color: var(--suave); }
.mp-panel label { display: grid; gap: 4px; }
.mp-panel label:has(input[type=checkbox]) { display: flex; align-items: center; gap: 8px; }
.mp-fila { display: flex; flex-wrap: wrap; gap: 8px; }
.mp-panel button, .mp-panel select { font: inherit; padding: 7px 12px; border-radius: 8px; border: 1px solid var(--raya); background: #fff; color: var(--tinta); cursor: pointer; }
.mp-panel button:hover { border-color: var(--acento); }
.mp-panel :focus-visible { outline: 2px solid var(--acento); outline-offset: 2px; }
.mp-estado { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 0; font: 13px Consolas, monospace; }
.mp-estado dt { color: var(--suave); }
.mp-estado dd { margin: 0; }
.mp-nota { font-size: 13px; }
.mp-solo { display: inline-block; line-height: 0; }
@media (max-width: 800px) { .mp { grid-template-columns: minmax(0, 1fr); } }
`;document.head.appendChild(g);z.createRoot(document.getElementById("raiz")).render(e.jsx(P,{}));
