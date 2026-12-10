/* ==========================================================================
   Lógica del sitio — Jasidut Sin Límites
   No hace falta tocar este archivo para cambiar textos, libros o precios:
   eso está en js/datos.js y en cada página .html.
   ========================================================================== */

const $ = (sel, raiz = document) => raiz.querySelector(sel);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dinero = (n) => "$" + Number(n).toLocaleString("en-US");
const correoValido = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);

/* ---------------- Encabezado y pie (iguales en todas las páginas) ---------------- */

function pintarEncabezado() {
  const lugar = $("#encabezado");
  if (!lugar) return;
  const tipo = lugar.dataset.tipo; // "principal" | "apoyo"
  const enDedicar = location.pathname.startsWith("/dedicar");
  const pre = location.pathname === "/" || location.pathname === "/index.html" ? "" : "/";

  if (tipo === "apoyo") {
    lugar.outerHTML = `
    <header class="encabezado"><div class="barra">
      <a href="/" class="logo" aria-label="Jasidut Sin Límites"><img src="/img/logo.png" alt="Jasidut Sin Límites"></a>
      <a href="/" class="btn btn-borde" style="padding:.5rem 1.25rem">Volver al sitio</a>
    </div></header>`;
    return;
  }

  const enlaces = [
    [pre + "#sobre", "Sobre el proyecto"],
    [pre + "#disponibles", "Libros"],
    [pre + "#contacto", "Contacto"],
  ];
  const dedicar = enDedicar
    ? `<a class="activo">Dedicar un Libro</a>`
    : `<a href="/dedicar/" target="_blank" rel="noopener">Dedicar un Libro</a>`;
  const lista = enlaces.map(([h, t]) => `<a href="${h}">${t}</a>`).join("") + dedicar;

  lugar.outerHTML = `
  <header class="encabezado">
    <div class="barra">
      <a href="/" class="logo" aria-label="Jasidut Sin Límites"><img src="/img/logo.png" alt="Jasidut Sin Límites"></a>
      <nav class="nav">${lista}</nav>
      <button class="btn-menu" aria-label="Menú" onclick="document.querySelector('.menu-movil').classList.toggle('oculto')"><span></span><span></span><span></span></button>
    </div>
    <div class="menu-movil oculto" onclick="if(event.target.tagName==='A')this.classList.add('oculto')"><div>${lista}</div></div>
  </header>`;
}

function pintarPie() {
  const lugar = $("#pie");
  if (!lugar) return;
  const anio = new Date().getFullYear();
  const legal = `<div class="legal"><p>Traducciones publicadas con autorización. Catálogo original: Editorial Maayanot (Israel).</p><p>© ${anio} Jasidut Sin Límites.</p></div>`;
  const lema = `<p class="lema">"Diseminar los manantiales del jasidut para traer inmediatamente la redención al mundo."</p>`;
  const logo = `<div class="logo-caja"><img src="/img/logo.png" alt="Jasidut Sin Límites"></div>`;
  const pre = location.pathname === "/" || location.pathname === "/index.html" ? "" : "/";

  if (lugar.dataset.tipo === "apoyo") {
    lugar.outerHTML = `
    <footer class="pie pie-apoyo">
      <div class="cols">
        <div class="marca">${logo}${lema}</div>
        <ul>
          <li><a href="/#sobre">Sobre el proyecto</a></li>
          <li><a href="/#disponibles">Libros disponibles</a></li>
          <li><a href="/#contacto">Contacto</a></li>
          <li><a href="/socios/">Hacete socio</a></li>
        </ul>
      </div>${legal}
    </footer>`;
    return;
  }

  lugar.outerHTML = `
  <footer class="pie">
    <div class="cols">
      <div>${logo}${lema}</div>
      <div><h4>Navegación</h4><ul>
        <li><a href="${pre}#sobre">Sobre el proyecto</a></li>
        <li><a href="${pre}#disponibles">Libros disponibles</a></li>
        <li><a href="${pre}#patrocinar">Dedicar un Libro</a></li>
        <li><a href="${pre}#contacto">Contacto</a></li>
      </ul></div>
      <div><h4>Contacto</h4><p style="font-size:.875rem"><a href="${pre}#contacto">Escríbenos</a></p></div>
    </div>${legal}
  </footer>`;
}

/* ---------------- Envío de avisos por correo (FormSubmit) ---------------- */

async function enviarAviso(asunto, campos) {
  const r = await fetch(`https://formsubmit.co/ajax/${CONFIG.correoAvisos}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: asunto, _template: "table", _captcha: "false", ...campos }),
  });
  if (!r.ok) throw new Error("No pudimos enviar. Intenta de nuevo.");
  return r.json();
}

/* ---------------- Enlaces de PayPal (sin servidor) ---------------- */

function urlPayPal(params) {
  const base = {
    business: CONFIG.paypalEmail,
    currency_code: "USD",
    charset: "utf-8",
    return: CONFIG.dominio + "/gracias/",
    cancel_return: CONFIG.dominio + "/gracias/?cancelado=1",
  };
  const q = new URLSearchParams({ ...base, ...params });
  return "https://www.paypal.com/cgi-bin/webscr?" + q.toString();
}

/** Pago único (donación o patrocinio). */
function pagoUnico({ concepto, monto, detalle = "", envio = false }) {
  return urlPayPal({
    cmd: envio ? "_xclick" : "_donations",
    item_name: concepto.slice(0, 127),
    amount: Number(monto).toFixed(2),
    no_shipping: envio ? "2" : "1",
    custom: detalle.slice(0, 255),
  });
}

/** Donación mensual: meses = 0 significa sin fecha de fin. */
function pagoMensual({ concepto, monto, meses, detalle = "" }) {
  const p = {
    cmd: "_xclick-subscriptions",
    item_name: concepto.slice(0, 127),
    a3: Number(monto).toFixed(2),
    p3: "1",
    t3: "M",
    src: "1",
    no_shipping: "1",
    custom: detalle.slice(0, 255),
  };
  if (meses > 1) p.srt = String(meses);
  return urlPayPal(p);
}

/* ---------------- Página principal: libros publicados ---------------- */

function recortar(texto, limite) {
  if (texto.length <= limite) return texto;
  const corte = texto.slice(0, limite);
  const esp = corte.lastIndexOf(" ");
  return corte.slice(0, esp > 0 ? esp : limite).trimEnd() + "…";
}

function pintarLibrosPublicados() {
  const lugar = $("#lista-publicados");
  if (!lugar) return;
  lugar.innerHTML = LIBROS_PUBLICADOS.map((l, i) => {
    const largo = l.descripcion.length > 140;
    return `
    <article class="libro tarjeta">
      <div class="portada">${l.portada
        ? `<img src="${esc(l.portada)}" alt="Portada del libro ${esc(l.titulo)}" loading="lazy">`
        : `<div class="portada-vacia"><small>Portada</small><span>${esc(l.titulo)}</span></div>`}</div>
      <h3>${esc(l.titulo)}</h3>
      ${l.tituloHebreo ? `<p class="hebreo" dir="rtl" lang="he" style="padding:0 1.5rem">${esc(l.tituloHebreo)}</p>` : ""}
      <div class="cuerpo">
        <p class="desc" data-corta="${esc(recortar(l.descripcion, 140))}" data-larga="${esc(l.descripcion)}">${esc(largo ? recortar(l.descripcion, 140) : l.descripcion)}</p>
        ${largo ? `<button type="button" class="leer-mas" onclick="alternarCorto(this)">Leer más</button>` : ""}
      </div>
      <p class="autor">${esc(l.autor)}</p>
      ${l.enlaceAmazon ? `<a class="btn btn-navy" href="${esc(l.enlaceAmazon)}" target="_blank" rel="noopener">Comprar en Amazon</a>` : `<div style="height:1.5rem"></div>`}
    </article>`;
  }).join("");
}

function alternarCorto(boton) {
  const p = boton.previousElementSibling;
  const abierto = boton.textContent === "Leer menos";
  p.textContent = abierto ? p.dataset.corta : p.dataset.larga;
  boton.textContent = abierto ? "Leer más" : "Leer menos";
}

function alternarClamp(boton) {
  const p = boton.previousElementSibling;
  const cerrado = p.classList.toggle("recortado");
  boton.textContent = cerrado ? "Leer más" : "Leer menos";
  boton.setAttribute("aria-expanded", String(!cerrado));
}

/* ---------------- Patrocinio del libro con dedicatoria ---------------- */

let nivelElegido = null;

function pintarPatrocinio() {
  const lugar = $("#patrocinio");
  if (!lugar) return;
  const l = LIBRO_PATROCINIO;

  const tarjetaLibro = `
  <div class="libro-patrocinio tarjeta">
    <div class="grid">
      <div class="portada">${l.portada ? `<img src="${esc(l.portada)}" alt="Portada de ${esc(l.titulo)}">` : `<div class="portada-vacia"><small>Portada</small><span>${esc(l.titulo)}</span></div>`}</div>
      <div>
        <h3>${esc(l.titulo)}</h3>
        ${l.tituloHebreo ? `<p class="hebreo" dir="rtl" lang="he" style="margin-top:.25rem">${esc(l.tituloHebreo)}</p>` : ""}
        <p class="desc">${esc(l.descripcion)}</p>
        <p class="nota" style="margin-top:1rem">Tu aporte financia la <strong>traducción, edición e impresión</strong> de <strong>«${esc(l.titulo)}»</strong>, para que pueda llegar a miles de lectores de habla hispana.</p>
      </div>
    </div>
  </div>`;

  if (l.publicado) {
    lugar.innerHTML = tarjetaLibro + `
    <div class="tarjeta centro" style="margin:3.5rem auto 0;max-width:42rem;border-radius:1.5rem;padding:2.5rem 2rem">
      <span style="color:var(--accent);font-size:1.5rem">✓</span>
      <p style="margin-top:.75rem">Este libro ya fue publicado. Gracias a quienes lo hicieron posible.</p>
    </div>`;
    return;
  }

  const niveles = NIVELES_PATROCINIO.map((n) => `
    <button type="button" class="nivel tarjeta ${n.ancho ? "ancho" : ""}" data-id="${n.id}" onclick="elegirNivel('${n.id}')" aria-label="Patrocinar ${esc(n.nombre)}">
      <div class="fila"><span class="nombre">${esc(n.nombre)}</span><span class="monto">${n.monto > 0 ? dinero(n.monto) : "A tu elección"}</span></div>
      <p>${esc(n.recompensa)}</p>
    </button>`).join("");

  lugar.innerHTML = tarjetaLibro + `
  <h3 class="subtitulo-opciones">Opciones de Patrocinio</h3>
  <div class="grilla-niveles">${niveles}</div>
  <div class="pastilla-nota"><span class="estrella">✦</span><span>A partir de <strong style="color:var(--navy)">$180</strong>, tu nombre queda impreso en el libro como muestra de gratitud eterna.</span></div>

  <form id="form-dedicatoria" class="form-dedicatoria tarjeta oculto" novalidate onsubmit="enviarDedicatoria(event)">
    <h4>Tu dedicatoria</h4>
    <p id="resumen-nivel" style="font-size:.875rem;color:var(--muted);margin-bottom:1.25rem"></p>
    <label id="zona-monto-libre" class="rotulo-fuerte oculto" style="margin-bottom:1.25rem">Monto de tu aporte (USD) *
      <input name="monto" type="number" min="1" step="0.01" class="campo" oninput="actualizarResumenNivel()">
    </label>
    <div class="dos-col">
      <input name="nombre" class="campo" maxlength="100" placeholder="Nombre completo *">
      <input name="correo" type="email" class="campo" maxlength="255" placeholder="Correo *">
    </div>
    <input name="telefono" type="tel" class="campo" maxlength="40" placeholder="Teléfono / WhatsApp (opcional)" style="margin-top:1rem">
    <div class="dos-col col-tipo" style="margin-top:1rem">
      <select name="tipo" class="campo" aria-label="Tipo de dedicatoria" onchange="cambioTipoDedicatoria(this)">
        <option value="En honor a">En honor a</option>
        <option value="En memoria de">En memoria de</option>
        <option value="Sin dedicatoria">Sin dedicatoria</option>
      </select>
      <input name="dedicado" class="campo" maxlength="200" placeholder="Nombre de la persona a quien se dedica *">
    </div>
    <textarea name="texto" rows="3" maxlength="300" class="campo" style="margin-top:1rem" placeholder="Texto de la dedicatoria tal como quieres que aparezca impresa (opcional)" oninput="this.nextElementSibling.textContent=this.value.length+'/300'"></textarea>
    <p class="contador">0/300</p>
    <p class="nota" style="margin-top:1rem">Tu dedicatoria se confirma una vez recibido el aporte.</p>
    <p id="error-dedicatoria" class="mensaje-error oculto" role="alert"></p>
    <button type="submit" class="btn btn-paypal" style="margin-top:1.25rem;padding:.875rem 2rem" id="btn-dedicatoria">Continuar al pago</button>
    <p class="pie-chico">Al continuar, guardamos tu dedicatoria y te llevamos a la página segura de pago de PayPal (con tu cuenta o con tarjeta).</p>
  </form>`;
}

function elegirNivel(id) {
  nivelElegido = NIVELES_PATROCINIO.find((n) => n.id === id);
  document.querySelectorAll(".nivel").forEach((b) => b.classList.toggle("elegido", b.dataset.id === id));
  const form = $("#form-dedicatoria");
  form.classList.remove("oculto");
  $("#zona-monto-libre").classList.toggle("oculto", nivelElegido.monto > 0);
  $("#error-dedicatoria").classList.add("oculto");
  actualizarResumenNivel();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function montoDedicatoria() {
  return nivelElegido.monto > 0 ? nivelElegido.monto : Number($("#form-dedicatoria").monto.value);
}

function actualizarResumenNivel() {
  const m = montoDedicatoria();
  const texto = m > 0 ? dinero(m) : "A tu elección";
  $("#resumen-nivel").innerHTML = `Estás patrocinando: <strong style="color:var(--navy)">${esc(nivelElegido.nombre)}</strong> — <strong style="color:var(--navy)">${texto}</strong> · «${esc(LIBRO_PATROCINIO.titulo)}»`;
  $("#btn-dedicatoria").textContent = `Continuar al pago — ${texto}`;
}

function cambioTipoDedicatoria(sel) {
  const campo = sel.form.dedicado;
  const sin = sel.value === "Sin dedicatoria";
  campo.disabled = sin;
  campo.placeholder = sin ? "Sin dedicatoria" : "Nombre de la persona a quien se dedica *";
}

async function enviarDedicatoria(e) {
  e.preventDefault();
  const f = e.target;
  const error = $("#error-dedicatoria");
  const mostrar = (t) => { error.textContent = t; error.classList.remove("oculto"); };
  error.classList.add("oculto");

  const monto = montoDedicatoria();
  const nombre = f.nombre.value.trim();
  const correo = f.correo.value.trim();
  const sinDed = f.tipo.value === "Sin dedicatoria";
  const dedicado = f.dedicado.value.trim();
  if (!nombre || !correo || (!sinDed && !dedicado)) return mostrar("Completa los campos obligatorios para continuar.");
  if (!correoValido(correo)) return mostrar("Ingresá un correo válido.");
  if (!(monto > 0) || monto > 1000000) return mostrar("Ingresá un monto positivo.");

  const boton = $("#btn-dedicatoria");
  boton.disabled = true;
  boton.textContent = "Guardando dedicatoria…";
  try {
    await enviarAviso(`Nueva dedicatoria — ${nombre} (${nivelElegido.nombre})`, {
      "Nivel": `${nivelElegido.nombre} — US$ ${monto.toLocaleString("en-US")}`,
      "Libro": LIBRO_PATROCINIO.titulo,
      "Tipo": f.tipo.value,
      "A quien se dedica": sinDed ? "—" : dedicado,
      "Texto": f.texto.value.trim() || "—",
      "Nombre": nombre,
      "email": correo,
      "Teléfono": f.telefono.value.trim() || "—",
      "Estado": "Pendiente de pago (verificar en PayPal)",
    });
  } catch {
    // Si el aviso falla, igual seguimos al pago: los datos van también en PayPal.
  }
  const detalle = `${nombre} | ${f.tipo.value}${sinDed ? "" : " " + dedicado}`;
  location.href = pagoUnico({
    concepto: `Patrocinio ${nivelElegido.nombre} — ${LIBRO_PATROCINIO.titulo}`,
    monto,
    detalle,
  });
}

/* ---------------- Hey Tevet ---------------- */

function pintarHeyTevet() {
  const lugar = $("#lista-heytevet");
  if (!lugar) return;
  lugar.innerHTML = LIBROS_HEY_TEVET.map((l) => {
    const enlace = l.pagoUrl || pagoUnico({ concepto: `${l.sku} — ${l.titulo}`, monto: l.precioUSD, envio: true });
    return `
    <article class="libro-tevet tarjeta">
      <div class="portada-alta">
        <img src="${esc(l.portada)}" alt="Portada del libro ${esc(l.titulo)}" loading="lazy">
        <span class="codigo">Código: ${esc(l.sku)}</span>
      </div>
      <div class="cuerpo">
        <div class="titulo-caja"><h2 title="${esc(l.titulo)}">${esc(l.titulo)}</h2></div>
        <p class="autor" title="${esc(l.autor)}">${esc(l.autor)}</p>
        <p class="desc recortado">${esc(l.descripcion)}</p>
        <button type="button" class="leer-mas" style="align-self:flex-start" aria-expanded="false" onclick="alternarClamp(this)">Leer más</button>
        <div class="precio-zona">
          <div class="precio-antes"><s>$${l.precioAntes}</s><span class="descuento">${esc(PROMO_HEY_TEVET.descuento)}</span></div>
          <p class="precio">$${l.precioUSD}<small>USD</small></p>
          <a class="btn btn-paypal" href="${esc(enlace)}" target="_blank" rel="noopener">Comprar con PayPal o tarjeta</a>
        </div>
      </div>
    </article>`;
  }).join("");
  const v = $("#promo-vigencia"); if (v) v.textContent = PROMO_HEY_TEVET.vigencia;
  const e = $("#promo-envio"); if (e) e.textContent = PROMO_HEY_TEVET.envio;
}

/* ---------------- Bloque "Apoyá el proyecto" (donación única o mensual) ---------------- */

const apoyo = { frecuencia: "una", meses: 12 };

function pintarApoyo() {
  const lugar = $("#apoyo");
  if (!lugar) return;
  const mosaico = LIBROS_HEY_TEVET.map((l) => `<img src="${esc(l.portada)}" alt="Portada de ${esc(l.titulo)}" loading="lazy">`).join("");
  lugar.innerHTML = `
  <form class="apoyo tarjeta" novalidate onsubmit="donar(event)">
    <h2>Apoyá el proyecto Jasidut Sin Límites</h2>
    <p class="texto">Tu aporte ayuda a traducir, transcribir y publicar nuevas obras de Jasidut en español, y a seguir dando clases presenciales y en YouTube. Elegí el monto que quieras.</p>

    <p class="texto" style="margin-top:1.5rem">Jasidut Sin Límites se dedica a difundir y enseñar Jasidut al mundo de habla hispana. Lo hacemos de varias formas:</p>
    <ul>
      <li>Traducción y publicación de libros de Jasidut en español.</li>
      <li>Clases y shiurim presenciales.</li>
      <li>Videos y clases en YouTube, abiertos a todos.</li>
      <li>Transcripción y edición de nuevas series de libros: el Rabino Moisés Waisberg transcribe las clases de Jasidut del Rabino Osher Farkash, como la serie «Vivir» (Vivir la Tefilá, Vivir la Parashá, Vivir la Haftará, Vivir la Mitzvá y Vivir la Geulá).</li>
    </ul>
    <p class="texto" style="max-width:36rem;margin-left:auto;margin-right:auto">Cada aporte, de una vez o mensual, hace posible que estas enseñanzas lleguen a más personas en español: nuevos libros, nuevas clases y más material gratuito. Al donar, sos parte de este proyecto.</p>

    <div class="fotos-proyecto">
      <figure><div class="foto-cuadro"><img src="/img/clase.jpg" alt="Clase de Jasidut presencial" loading="lazy"></div><figcaption>Clases presenciales</figcaption></figure>
      <figure><div class="foto-cuadro negro"><img src="/img/video-youtube.png" alt="Clase de Jasidut en video de YouTube" loading="lazy"></div><figcaption>Videos y clases en YouTube</figcaption></figure>
      <figure><div class="foto-cuadro mosaico" role="img" aria-label="Portadas de los libros publicados por Jasidut Sin Límites">${mosaico}</div><figcaption>Libros traducidos y publicados</figcaption></figure>
    </div>
    <figure class="panoramica"><div class="foto-cuadro"><img src="/img/serie-vivir-portadas.jpg" alt="Serie Vivir del Rabino Osher Farkash" loading="lazy"></div>
      <figcaption>Serie «Vivir» — clases de Jasidut del Rabino Osher Farkash, transcritas por el Rabino Moisés Waisberg</figcaption></figure>

    <div class="selector" role="radiogroup" aria-label="Frecuencia">
      <button type="button" role="radio" data-f="una" class="activo" onclick="cambiarFrecuencia('una')">Una vez</button>
      <button type="button" role="radio" data-f="mensual" onclick="cambiarFrecuencia('mensual')">Mensual</button>
    </div>
    <div class="montos">${MONTOS_RAPIDOS.map((m) => `<button type="button" data-m="${m}" onclick="elegirMonto(${m})">$${m}</button>`).join("")}</div>
    <label class="rotulo-fuerte" style="margin-top:1.25rem">Monto en USD
      <input name="monto" type="number" inputmode="numeric" min="1" step="1" placeholder="Ej.: 25" class="campo" oninput="elegirMonto(null)">
    </label>
    <fieldset id="zona-duracion" class="oculto"><legend>Duración</legend>
      <div class="duraciones">${DURACIONES_MENSUALES.map((d) => `<button type="button" data-meses="${d.meses}" class="${d.meses === 12 ? "activo" : ""}" onclick="elegirDuracion(${d.meses})">${esc(d.texto)}</button>`).join("")}</div>
    </fieldset>
    <p id="resumen-mensual" class="resumen-mensual oculto"></p>
    <div class="dos-col" style="margin-top:1rem">
      <label class="rotulo-fuerte">Nombre<input name="nombre" maxlength="120" class="campo"></label>
      <label class="rotulo-fuerte">Correo<input name="correo" type="email" maxlength="200" class="campo"></label>
    </div>
    <p id="error-apoyo" class="mensaje-error oculto" role="alert"></p>
    <button type="submit" id="btn-donar" class="btn btn-paypal btn-bloque" style="margin-top:1.5rem">Donar una vez con PayPal o tarjeta</button>
  </form>`;
}

function formApoyo() { return $("#apoyo form"); }

function cambiarFrecuencia(f) {
  apoyo.frecuencia = f;
  document.querySelectorAll(".selector button").forEach((b) => b.classList.toggle("activo", b.dataset.f === f));
  $("#zona-duracion").classList.toggle("oculto", f !== "mensual");
  $("#btn-donar").textContent = f === "mensual" ? "Suscribirme con PayPal" : "Donar una vez con PayPal o tarjeta";
  actualizarResumenMensual();
}

function elegirMonto(m) {
  const campo = formApoyo().monto;
  if (m !== null) campo.value = m;
  document.querySelectorAll(".montos button").forEach((b) => b.classList.toggle("activo", b.dataset.m === campo.value));
  actualizarResumenMensual();
}

function elegirDuracion(meses) {
  apoyo.meses = meses;
  document.querySelectorAll(".duraciones button").forEach((b) => b.classList.toggle("activo", Number(b.dataset.meses) === meses));
  actualizarResumenMensual();
}

function actualizarResumenMensual() {
  const caja = $("#resumen-mensual");
  const monto = Number(formApoyo().monto.value);
  const visible = apoyo.frecuencia === "mensual" && Number.isInteger(monto) && monto >= 1;
  caja.classList.toggle("oculto", !visible);
  if (!visible) return;
  caja.textContent = apoyo.meses === 0
    ? `$${monto} por mes hasta que lo canceles.`
    : `Vas a donar $${monto} por mes durante ${apoyo.meses} meses (total $${monto * apoyo.meses}). Podés cancelar cuando quieras desde tu cuenta de PayPal.`;
}

async function donar(e) {
  e.preventDefault();
  const f = e.target;
  const error = $("#error-apoyo");
  const mostrar = (t) => { error.textContent = t; error.classList.remove("oculto"); };
  error.classList.add("oculto");
  const monto = Number(f.monto.value);
  const nombre = f.nombre.value.trim();
  const correo = f.correo.value.trim();
  if (!Number.isInteger(monto) || monto < 1) return mostrar("Ingresá un monto entero de al menos $1.");
  if (!nombre || !correoValido(correo)) return mostrar("Completá tu nombre y un correo válido.");

  const boton = $("#btn-donar");
  boton.disabled = true;
  boton.textContent = "Abriendo PayPal…";
  const mensual = apoyo.frecuencia === "mensual";
  try {
    await enviarAviso(`Nueva donación ${mensual ? "mensual" : "única"} — ${nombre}`, {
      "Tipo": mensual ? `Mensual (${apoyo.meses === 0 ? "sin fecha de fin" : apoyo.meses + " meses"})` : "Una vez",
      "Monto": `US$ ${monto}`,
      "Nombre": nombre,
      "email": correo,
      "Página": location.pathname,
      "Estado": "Pendiente de pago (verificar en PayPal)",
    });
  } catch { /* seguimos al pago igual */ }
  location.href = mensual
    ? pagoMensual({ concepto: "Donación mensual — Jasidut Sin Límites", monto, meses: apoyo.meses, detalle: nombre })
    : pagoUnico({ concepto: "Donación — Jasidut Sin Límites", monto, detalle: nombre });
}

/* ---------------- Contacto y newsletter ---------------- */

async function enviarContacto(e) {
  e.preventDefault();
  const f = e.target;
  const boton = f.querySelector("button");
  const ok = f.querySelector(".mensaje-ok");
  const err = f.querySelector(".mensaje-error");
  ok.classList.add("oculto"); err.classList.add("oculto");
  boton.disabled = true; boton.textContent = "Enviando…";
  try {
    await enviarAviso(`Nuevo mensaje de contacto — ${f.nombre.value.trim()}`, {
      "Nombre": f.nombre.value.trim(),
      "email": f.correo.value.trim(),
      "Mensaje": f.mensaje.value.trim(),
    });
    f.reset();
    ok.classList.remove("oculto");
  } catch {
    err.textContent = "No pudimos enviar tu mensaje. Intenta de nuevo.";
    err.classList.remove("oculto");
  }
  boton.disabled = false; boton.textContent = "Enviar mensaje";
}

async function enviarNewsletter(e) {
  e.preventDefault();
  const f = e.target;
  const correo = f.correo.value.trim();
  if (!correoValido(correo)) return;
  const ok = f.parentElement.querySelector(".mensaje-ok");
  try {
    await enviarAviso("Nueva suscripción a novedades", { "email": correo });
  } catch { /* sin bloqueo */ }
  f.reset();
  ok.classList.remove("oculto");
}

/* ---------------- Arranque ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  pintarEncabezado();
  pintarPie();
  pintarLibrosPublicados();
  pintarPatrocinio();
  pintarHeyTevet();
  pintarApoyo();
});
