// Contenido del manual de SotoDM. Lo convierte en páginas `node build-sotodm.mjs`. © 2026 Sebastian Sotomontes
// Cada texto se revisó contra SotoDM 0.9.0: nombres de botones, menús, atajos y valores de fábrica.
const foto = (img, alt, pie) => `{{foto|${img}|${alt}|${pie || ""}}}`;
const tabla = (cab, filas) => `<div class="tabla-wrap"><table><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const codigo = (nombre, t) => `<div class="codigo"><div class="codigo-head"><span>${nombre}</span><button class="btn-copiar" type="button">Copiar</button></div><pre><code>${t}</code></pre></div>`;
const ojo = (t) => `<div class="ojo"><p>${t}</p></div>`;

export const paginas = [
  { id: "index", grupo: "Primeros pasos", menu: "Empieza aquí", titulo: "Empieza aquí", lede: "De cero a tu primera descarga en unos cinco minutos.", html: `
<ol>
<li><a href="instalar.html"><b>Instala SotoDM</b></a> en tu equipo.</li>
<li><a href="extension.html"><b>Activa la extensión</b></a> en Edge, Chrome o Brave, con el modo desarrollador.</li>
<li><a href="primera-descarga.html"><b>Haz tu primera descarga</b></a> con un clic normal.</li>
</ol>
<p>Con eso ya funciona todo lo demás. Elige lo que quieres hacer:</p>
<div class="tarjetas">
<a href="videos.html"><b>Descargar un vídeo</b><span>Con el botón verde que aparece encima.</span></a>
<a href="imagenes.html"><b>Descargar las imágenes de una página</b><span>Todas a la vez, eligiéndolas en miniatura.</span></a>
<a href="enlaces.html"><b>Bajar muchos enlaces</b><span>Pega un texto y SotoDM los separa.</span></a>
<a href="colas.html"><b>Descargar de noche</b><span>Colas con hora de inicio y de parada.</span></a>
</div>
<h2 id="ventana">La ventana principal</h2>
${foto("principal", "La ventana principal de SotoDM: botones arriba, categorías a la izquierda y la lista de descargas", "Arriba los botones, a la izquierda las categorías y las colas, en el centro tus descargas.")}
${tabla(["Botón", "Para qué sirve"], [
  ["Añadir URL", "Pegar la dirección de un archivo, vídeo o torrent."],
  ["Enlaces", "El capturador de enlaces, para pegar muchos de una vez."],
  ["Reanudar y Detener", "Seguir o pausar lo que tengas seleccionado."],
  ["Planificador", "Colas y horarios."],
  ["Capturador", "Buscar archivos dentro de un sitio, siguiendo sus enlaces."],
  ["Navegador", "La guía para instalar la extensión."],
])}` },

  { id: "instalar", grupo: "Primeros pasos", menu: "Instalar SotoDM", titulo: "Instalar SotoDM", lede: "Sirve en Windows 10 (versión 1809 o posterior) y Windows 11, de 64 bits.", html: `
<ol>
<li>Abre <code>SotoDM-0.9.0-Setup.exe</code>.</li>
<li>Si Windows muestra «Windows protegió su PC», pulsa <b>Más información</b> y después <b>Ejecutar de todas formas</b>. Sale porque el instalador no tiene una firma comercial.</li>
<li>Sigue el asistente. Se instala solo para tu usuario, así que no pide la contraseña de administrador.</li>
<li>En la última pantalla deja marcado <b>Abrir SotoDM y activar la extensión del navegador</b>. Se abre la guía del paso siguiente.</li>
</ol>
${ojo("<b>Solo para quien ya lo tiene.</b> Todavía no hay descarga pública de SotoDM. Si alguien te pasó el instalador, comprueba que venga de una persona de confianza.")}
<h2 id="actualizar">Actualizar</h2>
<p>Abre el instalador nuevo encima del anterior. Tus descargas, ajustes y temas se conservan. Después <a href="extension.html#actualizar">recarga la extensión</a> en el navegador.</p>
<h2 id="quitar">Desinstalar</h2>
<p>Ve a <b>Configuración de Windows, Aplicaciones</b>, busca SotoDM y pulsa <b>Desinstalar</b>. Los archivos que descargaste no se tocan. Quita también la extensión desde la página de extensiones del navegador.</p>` },

  { id: "extension", grupo: "Primeros pasos", menu: "Instalar la extensión", titulo: "Instalar la extensión", lede: "La extensión avisa a SotoDM de las descargas, vídeos e imágenes del navegador. Se instala una sola vez en cada navegador.", html: `
<p>Antes de empezar, abre SotoDM y pulsa el botón <b>Navegador</b>. La guía que aparece tiene un botón para abrir tu navegador y otro, <b>Mostrar carpeta</b>, que te enseña la carpeta <code>extension</code>. La necesitarás enseguida.</p>
${foto("extension", "La guía de SotoDM con los pasos para activar la extensión", "La guía dentro de SotoDM. El paso 4 se pone en verde cuando todo está conectado.")}
<h2 id="edge">En Microsoft Edge</h2>
<h3>1. Activa el modo para desarrolladores</h3>
<ol>
<li>Escribe <code>edge://extensions</code> en la barra de direcciones y pulsa <kbd>Enter</kbd>.</li>
<li>Abajo a la izquierda, enciende <b>Modo para desarrolladores</b>. Si no ves la columna izquierda, agranda la ventana.</li>
</ol>
${foto("edge-1", "Página de extensiones de Edge con el interruptor Modo para desarrolladores marcado con el número 1", "Marca 1: el interruptor está abajo a la izquierda.")}
<h3>2. Carga la extensión</h3>
<ol>
<li>Pulsa <b>Cargar desempaquetado</b>, que aparece arriba a la derecha.</li>
<li>Elige la carpeta <code>extension</code> y pulsa <b>Seleccionar carpeta</b>.</li>
<li>Comprueba que aparece <b>SotoDM</b> en la lista, encendida.</li>
</ol>
${foto("edge-2", "Edge con el botón Cargar desempaquetado marcado con el 2 y la tarjeta de SotoDM marcada con el 3", "Marca 2: el botón para cargarla. Marca 3: SotoDM ya instalada.")}
<h2 id="chrome">En Google Chrome</h2>
<h3>1. Activa el modo desarrollador</h3>
<ol>
<li>Escribe <code>chrome://extensions</code> en la barra de direcciones y pulsa <kbd>Enter</kbd>.</li>
<li>Arriba a la derecha, enciende <b>Modo Desarrollador</b>.</li>
</ol>
${foto("chrome-1", "Página de extensiones de Chrome con el interruptor Modo Desarrollador marcado con el número 1", "Marca 1: en Chrome el interruptor está arriba a la derecha.")}
<h3>2. Carga la extensión</h3>
<ol>
<li>Pulsa <b>Cargar descomprimida</b>, arriba a la izquierda.</li>
<li>Elige la carpeta <code>extension</code> y pulsa <b>Seleccionar carpeta</b>.</li>
</ol>
${foto("chrome-2", "Chrome con el botón Cargar descomprimida marcado con el 2 y la tarjeta de SotoDM marcada con el 3", "Marca 2: el botón para cargarla. Marca 3: SotoDM ya instalada.")}
<h2 id="brave">En Brave</h2>
<p>Es igual que en Chrome, pero la dirección es <code>brave://extensions</code>.</p>
${foto("brave-2", "Brave con el botón Cargar descomprimida marcado con el 2 y la tarjeta de SotoDM marcada con el 3", "Brave con el modo desarrollador encendido y SotoDM instalada.")}
<h2 id="otros">En Vivaldi y Opera</h2>
<p>Abre <code>vivaldi://extensions</code> u <code>opera://extensions</code>, enciende el modo de desarrollador y carga la misma carpeta.</p>
<h2 id="carpeta">Si no encuentras la carpeta</h2>
<p>Pulsa <b>Mostrar carpeta</b> en la guía de SotoDM. También puedes pegar esta ruta en la ventana donde el navegador pide la carpeta:</p>
${codigo("ruta", "%LOCALAPPDATA%\\SotoDM\\extension")}
${ojo("<b>No muevas ni borres esa carpeta.</b> El navegador la lee cada vez que se abre. Si desaparece, la extensión deja de funcionar.")}
<h2 id="comprobar">Comprueba que quedó conectada</h2>
<ol>
<li>Pulsa el icono de piezas de rompecabezas del navegador y fija <b>SotoDM</b> para tenerlo a la vista.</li>
<li>Pulsa el icono de SotoDM. Arriba debe decir <b>Conectado</b>, con un punto verde.</li>
</ol>
${foto("popup", "La ventanita de la extensión con el estado Conectado, dos interruptores y dos vídeos listos para descargar", "La ventanita de la extensión: capturar descargas, botón de vídeo y lo que encontró en la página.")}
<p>Si dice <b>Sin conexión</b>, mira <a href="problemas.html#sin-conexion">cómo arreglarlo</a>.</p>
<h2 id="actualizar">Cuando actualices SotoDM</h2>
<p>Vuelve a la página de extensiones y recarga SotoDM: en Edge con <b>Volver a cargar</b>; en Chrome y Brave con la flecha circular de su tarjeta. Luego recarga las pestañas que ya tenías abiertas.</p>
<h2 id="aviso">El aviso del navegador</h2>
<p>Al abrirse, el navegador puede recordarte que tienes extensiones en modo desarrollador. Es normal con las que no vienen de su tienda. Ciérralo y deja el modo encendido.</p>` },

  { id: "primera-descarga", grupo: "Primeros pasos", menu: "Tu primera descarga", titulo: "Tu primera descarga", lede: "Con la extensión conectada, descarga como lo has hecho siempre.", html: `
<h2 id="navegador">Desde el navegador</h2>
<ol>
<li>Haz clic en el enlace o botón de descarga de una página.</li>
<li>Se abre una ventana de SotoDM con el nombre, el tamaño y la carpeta. Cámbialos si quieres.</li>
<li>Pulsa <b>Iniciar descarga</b>, o <b>Descargar más tarde</b> para dejarla en la cola.</li>
</ol>
${foto("ext-archivo-2", "Ventana de SotoDM sobre la página, con el botón Iniciar descarga marcado", "La ventana que aparece al hacer clic en una descarga.")}
<p>SotoDM recoge los tipos de archivo de una lista: comprimidos, programas, vídeo, música y otros. La cambias en <b>Opciones, Tipos de archivo</b>.</p>
<h2 id="pegar">Pegando la dirección</h2>
<ol>
<li>Copia la dirección del archivo.</li>
<li>En SotoDM pulsa <b>Añadir URL</b> o <kbd>Ctrl</kbd> + <kbd>N</kbd>.</li>
<li>Pega y acepta.</li>
</ol>
<p>También puedes arrastrar un enlace a la ventana de SotoDM.</p>
<h2 id="clic-derecho">Con el clic derecho</h2>
${tabla(["Haz clic derecho en", "Y elige"], [
  ["Un enlace", "Descargar con SotoDM"],
  ["Una imagen, vídeo o audio", "Descargar con SotoDM"],
  ["Texto seleccionado", "Descargar con SotoDM los enlaces seleccionados"],
  ["Un lugar vacío de la página", "Descargar con SotoDM todos los enlaces, las imágenes o el vídeo de la página"],
])}
<p>Si el menú muestra una sola entrada llamada <b>SotoDM</b>, pasa el ratón por ella: dentro están las demás.</p>
<h2 id="progreso">Ver cómo va</h2>
${foto("progreso", "Ventana de progreso con ocho conexiones bajando partes del mismo archivo", "Cada raya rosada es una parte del archivo que baja por su cuenta.")}
<p>Puedes pausar y seguir cuando quieras, incluso después de apagar el equipo. Si <b>Capacidad de reanudar</b> dice «No», ese sitio obliga a empezar de cero al pausar.</p>
<h2 id="donde">Dónde quedan los archivos</h2>
<p>En tu carpeta Descargas, separados por tipo. Cámbialo en <b>Opciones, Guardar en</b>. Haz clic derecho en una descarga y elige <b>Abrir carpeta</b> para verla.</p>
<h2 id="pausar">Que el navegador descargue por su cuenta</h2>
<p>Pulsa el icono de SotoDM en el navegador y apaga <b>Capturar descargas del navegador</b>. Enciéndelo cuando quieras que vuelva.</p>` },

  { id: "videos", grupo: "Descargar de páginas", menu: "Vídeos", titulo: "Descargar vídeos", lede: "Pon el vídeo a reproducir, pasa el ratón por encima y pulsa el botón verde.", html: `
<h2 id="preparar">Antes de empezar, una sola vez</h2>
<p>Ve a <b>Opciones, Vídeo</b> y pulsa estos dos botones:</p>
<ul class="lista">
<li><b>Instalar / actualizar yt-dlp</b>, para YouTube, Vimeo, X, TikTok, Instagram y más de mil sitios.</li>
<li><b>Instalar ffmpeg (79 MB)</b>, que une la imagen con el sonido y crea los MP4.</li>
</ul>
${foto("op-video", "Opciones de vídeo con yt-dlp instalado y ffmpeg encontrado", "Los dos deben aparecer en verde.")}
<h2 id="boton">Con el botón sobre el vídeo</h2>
<ol>
<li>Abre la página y reproduce el vídeo unos segundos.</li>
<li>Pasa el ratón por encima. Aparece <b>Descargar este vídeo</b> en la esquina.</li>
<li>Púlsalo, elige la calidad y pulsa <b>Iniciar descarga</b>.</li>
</ol>
${foto("boton-video", "Un vídeo en una página web con el botón verde Descargar este vídeo en la esquina superior derecha", "El botón sale al pasar el ratón. La × lo oculta en ese sitio.")}
${foto("video", "Ventana con la calidad 1920 por 1080 y el audio en español elegidos", "Si el vídeo tiene varios idiomas, eliges el audio aquí.")}
<h2 id="icono">Con el icono de la extensión</h2>
<ol>
<li>Reproduce el vídeo unos segundos.</li>
<li>Pulsa el icono de SotoDM, arriba a la derecha del navegador. Aparecen los vídeos y audios de la página.</li>
<li>Pulsa <b>Descargar</b> en el que quieras.</li>
</ol>
${foto("ext-menu", "La ventanita de SotoDM sobre una página con vídeo: icono marcado con 1, Descargar con 2 e Imágenes de la página con 3", "1: el icono. 2: descargar ese vídeo. 3: ver las imágenes de la página.")}
<h2 id="otras">Otras dos formas</h2>
<ul class="lista">
<li><b>El teclado</b>: <kbd>Alt</kbd> + <kbd>↓</kbd> descarga el vídeo de la página.</li>
<li><b>La dirección</b>: copia la de la página del vídeo y pégala en <b>Añadir URL</b>.</li>
</ul>
<h2 id="sonido">Solo el sonido</h2>
<p>En los sitios que usan yt-dlp, abre la lista <b>Calidad</b> y elige <b>Solo audio (MP3)</b> o <b>Solo audio (M4A)</b>. Para MP3 hace falta ffmpeg.</p>
<h2 id="subtitulos">Subtítulos</h2>
<p>En vídeos HLS, SotoDM guarda los subtítulos como archivos <code>.srt</code> junto al vídeo. En <b>Opciones, Vídeo</b> puedes meterlos dentro del vídeo, elegir idiomas o no bajarlos.</p>
<h2 id="formato">MP4 o TS</h2>
<p>De fábrica guarda MP4. En <b>Guardar como</b> puedes dejar el TS original, o pedir que el botón del navegador ofrezca los dos.</p>
<h2 id="ocultar">Mostrar otra vez el botón</h2>
<p>Si lo ocultaste con la ×, entra al sitio, pulsa el icono de SotoDM y enciende <b>Botón sobre los vídeos en este sitio</b>.</p>
<h2 id="no-se-puede">Lo que no se puede descargar</h2>
<ul class="lista">
<li>Vídeos con protección anticopia (DRM), como los de las plataformas de pago.</li>
<li>Emisiones en directo, mientras siguen al aire.</li>
</ul>
<p>Descarga solo lo que tengas derecho a guardar.</p>` },

  { id: "imagenes", grupo: "Descargar de páginas", menu: "Imágenes", titulo: "Descargar imágenes", lede: "Una sola, o todas las de la página a la vez.", html: `
<h2 id="todas">Todas las imágenes de una página</h2>
<ol>
<li>Abre la página y baja hasta el final. Muchas páginas cargan las imágenes a medida que bajas.</li>
<li>Pulsa el icono de SotoDM en el navegador y después <b>Imágenes de la página</b>.</li>
<li>Se abre una ventana con las miniaturas, todas marcadas. Haz clic en las que no quieras.</li>
<li>Elige la carpeta en <b>Guardar en</b> y pulsa <b>Descargar ahora</b>.</li>
</ol>
${foto("ext-imagenes-1", "Una galería con la ventanita de SotoDM: icono marcado con 1 e Imágenes de la página con 2", "1: el icono. 2: Imágenes de la página.")}
${foto("imagenes", "Ventana con ocho imágenes en miniatura, seis marcadas para descargar", "Las que tienen borde azul se descargan. Aquí quedan fuera dos.")}
<p>El mismo resultado con el ratón: clic derecho en un lugar vacío de la página y <b>Descargar las imágenes de esta página con SotoDM</b>.</p>
<h2 id="elegir">Elegir más rápido</h2>
<ul class="lista">
<li><b>Todas</b> marca o desmarca todo de una vez.</li>
<li>Las casillas de tipo (JPG, PNG, WEBP) muestran u ocultan cada formato.</li>
<li><b>Filtrar</b> deja solo las que tengan esa palabra en la dirección.</li>
<li>El tamaño en píxeles sale junto al nombre. Sirve para descartar iconos y miniaturas.</li>
</ul>
<h2 id="una">Una sola imagen</h2>
<p>Clic derecho sobre ella y <b>Descargar con SotoDM</b>.</p>
<h2 id="numeradas">Imágenes numeradas</h2>
<p>Si las direcciones solo cambian en un número, usa <b>Tareas, Añadir descarga por lotes</b>. Pon un asterisco donde va el número:</p>
${codigo("dirección", "https://ejemplo.com/fotos/img*.jpg")}
<p>Después indica desde qué número, hasta cuál y con cuántas cifras.</p>
<h2 id="sitio">Las imágenes de todo un sitio</h2>
<ol>
<li>Pulsa <b>Capturador</b> en la barra de SotoDM.</li>
<li>Escribe la página inicial y elige <b>Imágenes</b>.</li>
<li>Elige la profundidad. <b>Solo esta página</b> es lo más rápido; un nivel sigue también los enlaces que encuentre.</li>
<li>Pulsa <b>Buscar</b>, marca lo que quieras y <b>Descargar seleccionados</b>.</li>
</ol>
<h2 id="pequenas">Si salen pequeñas</h2>
<p>La página está mostrando miniaturas. Abre la imagen en grande y descárgala desde ahí con el clic derecho.</p>` },

  { id: "enlaces", grupo: "Descargar de páginas", menu: "Muchos enlaces", titulo: "Muchos enlaces a la vez", lede: "Pega un mensaje, una lista o una página entera: el capturador saca los enlaces y revisa cuáles siguen vivos.", html: `
<ol>
<li>Pulsa <b>Enlaces</b> en la barra de SotoDM.</li>
<li>Pega el texto y pulsa <b>Analizar enlaces</b>.</li>
<li>Espera a que diga <b>En línea</b> junto a cada uno.</li>
<li>Pulsa <b>Descargar</b>, o <b>Añadir a descargas</b> para después.</li>
</ol>
${foto("capturador", "Capturador con dos paquetes; siete enlaces en línea y uno que ya no existe", "Las partes de un mismo archivo quedan juntas en un paquete.")}
<h2 id="paquetes">Paquetes</h2>
<p>Haz clic en el título de un paquete para cambiar su nombre, carpeta y contraseña. Cuando baja la última parte, SotoDM lo descomprime probando esa contraseña y las de tu lista en <b>Opciones, Capturador de enlaces</b>.</p>
<h2 id="sitios">Sitios que reconoce</h2>
<p>MEGA, MediaFire, megaup.net, Google Drive, Dropbox, GoFile, pixeldrain y SendSpace, entre otros. Las carpetas de MEGA, MediaFire y megaup.net se abren con sus subcarpetas.</p>
<h2 id="verificacion">Cuando dice «Necesita el navegador»</h2>
<p>El sitio pide comprobar que eres una persona. Pulsa <b>Abrir</b>, resuelve la verificación y descarga desde ahí. SotoDM no se salta esas pruebas.</p>
<h2 id="torrent">Torrents</h2>
<p>Pega un enlace magnet en <b>Añadir URL</b>, o arrastra un archivo <code>.torrent</code> a la ventana. Antes de empezar puedes marcar qué archivos quieres.</p>
<h2 id="debrid">Servicios debrid</h2>
<p>Si pagas Real-Debrid o AllDebrid, pon tu clave en <b>Opciones, Debrid</b> y pulsa <b>Comprobar</b>. Los enlaces que tu cuenta soporte se desbloquean solos.</p>
<h2 id="cnl">Botones Click'n'Load</h2>
<p>Actívalos en <b>Opciones, Capturador de enlaces</b>. Los enlaces llegan al capturador y nada baja hasta que lo confirmes.</p>` },

  { id: "colas", grupo: "Organizar", menu: "Colas y horarios", titulo: "Colas y horarios", lede: "Deja las descargas para la noche o reparte la velocidad durante el día.", html: `
<h2 id="cola">Programar una cola</h2>
<ol>
<li>Haz clic derecho en tus descargas y elige <b>Añadir a la cola</b>.</li>
<li>Pulsa <b>Planificador</b>.</li>
<li>Marca <b>Iniciar la descarga a las</b>, pon la hora y los días.</li>
<li>Si quieres, marca también la hora de parada y qué hacer al terminar.</li>
<li>Pulsa <b>Aplicar</b>.</li>
</ol>
${foto("planificador", "Planificador con inicio a las 11 de la noche de lunes a viernes, parada a las 7:30 y apagado al terminar", "Esta cola corre de lunes a viernes por la noche y apaga el equipo al terminar.")}
${ojo("<b>SotoDM tiene que estar abierto</b> a esa hora, aunque sea en la bandeja junto al reloj. El equipo debe estar encendido.")}
<h2 id="cuantas">Cuántas a la vez</h2>
<p>En la pestaña <b>Archivos en la cola</b> eliges de 1 a 10 descargas simultáneas y cambias el orden con las flechas. De fábrica va una por una.</p>
<h2 id="velocidad">Limitar la velocidad</h2>
<ul class="lista">
<li><b>A todo:</b> menú <b>Descargas, Límite de velocidad</b>.</li>
<li><b>A una descarga:</b> pestaña <b>Limitador de velocidad</b> de su ventana de progreso.</li>
<li><b>Por horas:</b> <b>Opciones, Límites y horarios</b>, botón <b>Añadir regla</b>.</li>
<li><b>Mientras juegas:</b> <b>Opciones, Conexión</b>, casilla <b>Modo considerado / gamer</b>.</li>
</ul>
${foto("op-limites", "Límites y horarios con una cuota de 500 MB por hora y una regla de 300 KB por segundo en horario laboral", "Una cuota de datos y una regla para el horario de trabajo.")}
<h2 id="cuota">Internet con datos limitados</h2>
<p>En la misma pestaña, marca <b>No descargar más de</b> y pon los MB y las horas. Al llegar al tope, SotoDM espera y sigue solo.</p>` },

  { id: "al-terminar", grupo: "Organizar", menu: "Al terminar", titulo: "Al terminar una descarga", lede: "SotoDM puede ordenar, descomprimir y revisar cada archivo por ti.", html: `
<h2 id="categorias">Categorías</h2>
<p>Cada tipo de archivo va a su carpeta. Cambia carpetas y extensiones en <b>Opciones, Guardar en</b>.</p>
<h2 id="reglas">Reglas</h2>
<p>Ve a <b>Opciones, Descargas</b> y pulsa <b>Editar reglas</b>. Una regla tiene condiciones (sitio, extensión, nombre, categoría o tamaño) y acciones (renombrar, mover, cambiar de categoría, descomprimir, abrir un programa o avisar).</p>
${foto("reglas", "Regla que mueve a la carpeta Series los vídeos con S01 en el nombre", "Los vídeos de más de 100 MB con «S01» en el nombre van a D:\\Series.")}
${tabla(["Escribe", "Y se cambia por"], [["<code>%name</code>", "Nombre del archivo, sin extensión"], ["<code>%ext</code>", "Extensión"], ["<code>%site</code>", "Sitio de donde vino"], ["<code>%cat</code>", "Categoría"], ["<code>%date</code> y <code>%time</code>", "Fecha y hora"], ["<code>%file</code>", "El archivo terminado, en «Ejecutar programa»"]])}
<h2 id="descomprimir">Descomprimir</h2>
<p>Marca la casilla en <b>Opciones, Descargas</b>. Puedes mandar el comprimido a la papelera después.</p>
<h2 id="suma">Comprobar que no llegó dañado</h2>
<p>Si el sitio publica una suma MD5, SHA-1 o SHA-256, pégala en <b>Suma (opcional)</b> al añadir la descarga. Para una que ya bajaste: clic derecho, <b>Suma de verificación</b>.</p>
<h2 id="antivirus">Antivirus</h2>
<p>En <b>Opciones, Descargas</b> indica el programa y SotoDM le pasará cada archivo terminado.</p>
<h2 id="estadisticas">Estadísticas</h2>
<p>En <b>Descargas, Estadísticas</b> ves lo descargado hoy, en el mes, por sitio y por categoría.</p>` },

  { id: "temas", grupo: "A tu gusto", menu: "Temas", titulo: "Temas", lede: "Diez estilos con colores, iconos y una escena animada propios.", html: `
<h2 id="cambiar">Cambiar de tema</h2>
<ol>
<li>Pulsa <b>Opciones</b>. Se abre en la pestaña <b>General</b>.</li>
<li>En <b>Estilo</b>, elige uno.</li>
<li>Pulsa <b>Aceptar</b>.</li>
</ol>
${foto("op-general", "Opciones generales con el selector Estilo y el botón Crear o editar temas", "El selector de estilo está en la pestaña General.")}
<p>Hay Clásico, Rock, Años 90, Retro, Synthwave, Sakura, Cyberpunk y Rejilla en azul, ámbar y violeta. <a href="../#temas">Míralos todos</a>.</p>
<h2 id="crear">Crear el tuyo</h2>
<ol>
<li>En la misma pestaña pulsa <b>Crear o editar temas</b>.</li>
<li>En <b>Empezar desde</b> elige uno como base.</li>
<li>Cambia colores, letra, iconos y fondo. La vista previa se actualiza al momento.</li>
<li>Ponle nombre y pulsa <b>Guardar y usar</b>.</li>
</ol>
${foto("creador", "Creador de temas con la paleta Sakura y su vista previa arriba", "El creador, con Sakura como punto de partida.")}
<p>El fondo admite PNG, JPG o GIF animado y se recorta para llenar la franja. La medida recomendada es 1920 × 240.</p>
<h2 id="compartir">Compartirlo</h2>
<p><b>Exportar</b> guarda un archivo <code>.sotodmtheme</code>. Quien lo reciba lo abre con <b>Importar</b>.</p>` },

  { id: "opciones", grupo: "A tu gusto", menu: "Opciones, una por una", titulo: "Opciones, una por una", lede: "Qué hay en cada pestaña de la ventana Opciones.", html: `
${tabla(["Pestaña", "Qué ajustas"], [
  ["General", "Inicio con Windows, captura del navegador, portapapeles, ventana flotante «Soltar aquí» y temas."],
  ["Tipos de archivo", "Qué extensiones recoge del navegador y qué sitios ignora."],
  ["Conexión", "Conexiones por archivo (de fábrica 8, hasta 32), reintentos, velocidad máxima, modo gamer y límites por servidor."],
  ["Guardar en", "Carpeta y extensiones de cada categoría, y la carpeta temporal."],
  ["Descargas", "Qué ventanas se muestran, archivos repetidos, descompresión, antivirus y reglas."],
  ["Límites y horarios", "Cuota de datos y velocidad por horas."],
  ["Vídeo", "yt-dlp, ffmpeg, formato, subtítulos, botón del navegador y nombre de los vídeos."],
  ["Debrid", "Tu cuenta de Real-Debrid o AllDebrid."],
  ["Torrent", "Puerto, límite de subida, tiempo compartiendo y enlaces magnet."],
  ["Proxy y FTP", "Proxy de Windows, manual o ninguno, y modo pasivo de FTP."],
  ["Inicios de sesión", "Usuario y contraseña de sitios que los piden. Se guardan cifrados."],
  ["Sonidos", "Un sonido para descarga completa, fallida y cola terminada."],
  ["Control remoto", "Manejarlo desde el teléfono."],
  ["Capturador de enlaces", "Avisos, subcarpetas, contraseñas de comprimidos y Click'n'Load."],
])}
<h2 id="conexiones">¿Más conexiones es mejor?</h2>
<p>No siempre. Con 8 suele bastar. Algunos sitios bloquean a quien abre muchas; si una descarga falla al empezar, baja el número para ese servidor en <b>Excepciones</b>.</p>
<h2 id="movil">Usarlo desde el teléfono</h2>
<ol>
<li>En <b>Opciones, Control remoto</b> marca <b>Activar el control remoto</b>.</li>
<li>Con el teléfono en la misma red Wi-Fi, abre en su navegador la dirección que aparece ahí.</li>
<li>Escribe el PIN. Verás el avance y podrás añadir enlaces.</li>
</ol>
<p>Si Windows pregunta por el firewall, permite el acceso en redes privadas.</p>` },

  { id: "portable", grupo: "A tu gusto", menu: "Versión portable", titulo: "Versión portable", lede: "Para llevar SotoDM en una USB o usarlo sin instalar.", html: `
<ol>
<li>Descomprime <code>SotoDM-0.9.0-portable.zip</code> en una carpeta.</li>
<li>Abre <code>SotoDM.exe</code>.</li>
</ol>
<p>La lista, los ajustes y los temas quedan en la carpeta <code>Data</code>, junto al programa. No escribe en el registro ni se abre con Windows.</p>
${ojo("<b>No borres <code>portable.txt</code>.</b> Ese archivo es el que activa el modo portable.")}
<p>La versión portable no se registra en los navegadores, así que la extensión necesita la versión instalada. Con la portable, pega las direcciones en <b>Añadir URL</b> o usa el capturador de enlaces.</p>` },

  { id: "atajos", grupo: "Ayuda", menu: "Atajos y comandos", titulo: "Atajos y comandos", lede: "Para ir más rápido, o para usar SotoDM desde un script.", html: `
<h2 id="teclado">Teclado</h2>
${tabla(["Tecla", "Qué hace"], [
  ["<kbd>Ctrl</kbd> + <kbd>N</kbd>", "Añadir una dirección"],
  ["<kbd>Ctrl</kbd> + <kbd>A</kbd>", "Seleccionar todo"],
  ["<kbd>Enter</kbd>", "Abrir la descarga seleccionada"],
  ["<kbd>Supr</kbd>", "Eliminar de la lista"],
  ["<kbd>↑</kbd> <kbd>↓</kbd>", "Moverse por la lista; con <kbd>Mayús</kbd>, seleccionar varias"],
  ["<kbd>Alt</kbd> + <kbd>↓</kbd>", "En el navegador: descargar el vídeo de la página"],
])}
<h2 id="comandos">Línea de comandos</h2>
${codigo("cmd", 'SotoDM.exe /d "https://ejemplo.com/archivo.zip" /p "D:\\Descargas" /f "archivo.zip" /n')}
${tabla(["Opción", "Qué hace"], [
  ["<code>/d dirección</code>", "Descarga esa dirección"],
  ["<code>/p carpeta</code>", "Carpeta donde guardar"],
  ["<code>/f nombre</code>", "Nombre del archivo"],
  ["<code>/n</code>", "Sin preguntar nada"],
  ["<code>/a</code>", "Solo la añade a la cola"],
  ["<code>/q</code>", "Cierra SotoDM al terminar"],
  ["<code>/s</code>", "Inicia la cola principal"],
])}` },

  { id: "problemas", grupo: "Ayuda", menu: "Problemas comunes", titulo: "Problemas comunes", lede: "Busca lo que te pasa y prueba en orden.", html: `
<h2 id="sin-conexion">La extensión dice «Sin conexión»</h2>
<ol>
<li>Abre SotoDM y déjalo abierto.</li>
<li>Pulsa el icono de la extensión y <b>Reintentar conexión</b>.</li>
<li>Si sigue igual, recárgala en la página de extensiones y reinicia el navegador.</li>
</ol>
<p>Con la versión portable no se conecta: hace falta la instalada.</p>
<h2 id="no-captura">El navegador sigue descargando por su cuenta</h2>
<ul class="lista">
<li>Pulsa el icono y revisa que <b>Capturar descargas del navegador</b> esté encendido.</li>
<li>Mira que la extensión del archivo esté en <b>Opciones, Tipos de archivo</b>.</li>
<li>Desactiva las extensiones de otros gestores de descargas: se quitan los archivos entre sí.</li>
</ul>
<h2 id="sin-modo">No aparece «Cargar descomprimida»</h2>
<p>El modo desarrollador está apagado. Enciéndelo como se ve en <a href="extension.html">Instalar la extensión</a>. Si el interruptor está bloqueado, el equipo lo administra una empresa o colegio y debe permitirlo su responsable.</p>
<h2 id="manifiesto">«Falta el archivo de manifiesto»</h2>
<p>Elegiste otra carpeta. Tiene que ser la que se llama <code>extension</code>, la que contiene <code>manifest.json</code>.</p>
<h2 id="sin-boton">No sale el botón sobre el vídeo</h2>
<ul class="lista">
<li>Reproduce el vídeo unos segundos y vuelve a pasar el ratón.</li>
<li>Recarga la página si estaba abierta antes de instalar la extensión.</li>
<li>Pulsa el icono: puede que el botón esté oculto en ese sitio, o que el vídeo salga en la lista.</li>
</ul>
<h2 id="sin-sonido">El vídeo no tiene sonido, o quedaron dos archivos</h2>
<p>Falta ffmpeg. Instálalo en <b>Opciones, Vídeo</b> y descarga de nuevo.</p>
<h2 id="youtube">YouTube u otro sitio dejó de funcionar</h2>
<p>Los sitios cambian a menudo. Pulsa <b>Instalar / actualizar yt-dlp</b> en <b>Opciones, Vídeo</b> y prueba otra vez.</p>
<h2 id="pagina">Bajó una página en vez del archivo</h2>
<p>El enlace venció o pide iniciar sesión. Entra al sitio en el navegador y descarga desde ahí, para que SotoDM reciba tu sesión.</p>
<h2 id="lento">Va lento</h2>
<ul class="lista">
<li>Revisa que no esté puesto un límite en <b>Descargas, Límite de velocidad</b>, ni una regla por horas.</li>
<li>Muchos sitios gratuitos limitan la velocidad en su servidor. Ahí ningún gestor puede ir más rápido.</li>
</ul>
<h2 id="registro">Nada de esto funcionó</h2>
<p>SotoDM anota cada fallo en el archivo <code>%APPDATA%\\SotoDM\\soto.log</code>. Las últimas líneas suelen decir la causa. Si lo compartes, revísalo antes: puede contener direcciones de tus descargas.</p>` },

  { id: "condiciones", grupo: "Ayuda", menu: "Condiciones de uso", titulo: "Condiciones de uso", lede: "Lo que puedes hacer con SotoDM, en pocas palabras.", html: `
<ul class="lista">
<li>Es gratis para uso personal y de trabajo.</li>
<li>Puedes compartir el instalador sin modificarlo. No puedes venderlo.</li>
<li>Se entrega tal como está, sin garantía.</li>
<li>Descarga solo contenido que tengas derecho a guardar.</li>
<li>No quita protecciones anticopia ni resuelve verificaciones de los sitios.</li>
</ul>
<h2 id="privacidad">Privacidad</h2>
<p>No tiene publicidad ni envía estadísticas de uso. Tu lista, ajustes e historial se guardan en <code>%APPDATA%\\SotoDM</code>. Las contraseñas y claves se cifran con la protección de Windows, salvo las de los comprimidos, que se guardan como texto.</p>
<h2 id="permisos">Por qué la extensión pide tantos permisos</h2>
<p>Necesita ver las descargas y los vídeos de cualquier página, y leer las cookies del sitio para descargar con tu sesión. Esos datos van solo a SotoDM, en tu propio equipo.</p>
<h2 id="creditos">Créditos</h2>
<p>Creado por Sebastian Sotomontes. Usa yt-dlp, MonoTorrent y ffmpeg, cada uno con su licencia.</p>` },
];
