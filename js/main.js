/* =========================================================
   I.E. N.° 30005 «San Francisco de Asís» — funciones del sitio
   Sin base de datos ni librerías. Lo único que se guarda en el
   navegador es la preferencia de modo claro/oscuro.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SITIO || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];
  var MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];

  /* ---------- Aviso emergente ---------- */
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  function avisar(t) {
    toast.textContent = t; toast.classList.add("visible");
    clearTimeout(avisar.t); avisar.t = setTimeout(function () { toast.classList.remove("visible"); }, 2300);
  }
  function copiar(texto, msj) {
    var ok = function () { avisar(msj || "Copiado"); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(texto).then(ok, function () { respaldo(); }); }
    else respaldo();
    function respaldo() {
      var t = document.createElement("textarea"); t.value = texto; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); ok(); } catch (e) { avisar(texto); }
      t.remove();
    }
  }

  /* ---------- WhatsApp y mapas ---------- */
  function wa(mensaje) { return "https://wa.me/" + S.WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensaje || S.MENSAJE_GENERAL); }
  var coords = S.LAT + "," + S.LNG;
  var MAPAS = {
    ver: "https://www.google.com/maps/search/?api=1&query=" + coords,
    ruta: "https://www.google.com/maps/dir/?api=1&destination=" + coords + "&travelmode=driving",
    waze: "https://waze.com/ul?ll=" + coords + "&navigate=yes",
    embed: "https://maps.google.com/maps?q=" + coords + "&z=17&hl=es&output=embed"
  };
  $$("[data-wa]").forEach(function (a) { a.href = wa(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wa-numero]").forEach(function (e) { e.textContent = S.WHATSAPP_VISIBLE; });
  $$("[data-mapa]").forEach(function (a) { a.href = MAPAS[a.getAttribute("data-mapa")] || MAPAS.ver; a.target = "_blank"; a.rel = "noopener"; });
  $$("iframe[data-mapa-embed]").forEach(function (f) { f.src = MAPAS.embed; });
  $$("[data-copiar]").forEach(function (b) {
    b.addEventListener("click", function () {
      var q = b.getAttribute("data-copiar");
      if (q === "numero") copiar(S.WHATSAPP_VISIBLE, "Número copiado: " + S.WHATSAPP_VISIBLE);
      else if (q === "direccion") copiar(S.DIRECCION, "Dirección copiada");
      else copiar(location.href, "Enlace copiado");
    });
  });

  /* ---------- Compartir ---------- */
  $$("[data-compartir]").forEach(function (b) {
    b.addEventListener("click", function () {
      var datos = { title: document.title, text: b.getAttribute("data-compartir") || "I.E. N.° 30005 «San Francisco de Asís» – Palián, Huancayo", url: location.href };
      if (navigator.share) navigator.share(datos).catch(function () {});
      else copiar(location.href, "Enlace copiado para compartir");
    });
  });

  /* ---------- Modo oscuro ---------- */
  var raiz = document.documentElement;
  function aplicarTema(t) {
    raiz.setAttribute("data-tema", t);
    $$("[data-interruptor-tema]").forEach(function (i) { i.checked = t === "oscuro"; });
    var meta = $('meta[name="theme-color"]'); if (meta) meta.content = t === "oscuro" ? "#000000" : "#f2f2f7";
  }
  aplicarTema(raiz.getAttribute("data-tema") || "claro");
  $$("[data-interruptor-tema]").forEach(function (i) {
    i.addEventListener("change", function () {
      var t = i.checked ? "oscuro" : "claro"; aplicarTema(t);
      try { localStorage.setItem("tema", t); } catch (e) {}
    });
  });
  $$("[data-cambiar-tema]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro"; aplicarTema(t);
      try { localStorage.setItem("tema", t); } catch (e) {}
    });
  });

  /* ---------- Hojas (sheets) ---------- */
  var velo = $(".velo"), hojaAbierta = null, origen = null;
  function abrirHoja(id) {
    var h = document.getElementById("hoja-" + id); if (!h) return;
    cerrarHoja(true); origen = document.activeElement; hojaAbierta = h;
    h.classList.add("abierta"); h.setAttribute("aria-hidden", "false"); velo.classList.add("visible");
    document.body.style.overflow = "hidden";
    setTimeout(function () { var f = $("input", h) || $("button", h); if (f) f.focus(); }, 300);
  }
  function cerrarHoja(silencioso) {
    if (!hojaAbierta) return;
    hojaAbierta.classList.remove("abierta"); hojaAbierta.setAttribute("aria-hidden", "true");
    velo.classList.remove("visible"); document.body.style.overflow = ""; hojaAbierta = null;
    if (!silencioso && origen) origen.focus();
  }
  $$("[data-abrir-hoja]").forEach(function (b) { b.addEventListener("click", function () { abrirHoja(b.getAttribute("data-abrir-hoja")); }); });
  $$("[data-cerrar-hoja]").forEach(function (b) { b.addEventListener("click", function () { cerrarHoja(); }); });
  if (velo) velo.addEventListener("click", function () { cerrarHoja(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") cerrarHoja();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrirHoja("buscar"); }
  });
  // Deslizar hacia abajo para cerrar
  $$(".hoja").forEach(function (h) {
    var y0 = null;
    h.addEventListener("touchstart", function (e) { if (h.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    h.addEventListener("touchend", function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) cerrarHoja(); y0 = null; }, { passive: true });
  });

  /* ---------- Buscador del sitio ---------- */
  var INDICE = [
    ["Inicio", "Portada, avisos, accesos rápidos", "index.html"],
    ["El colegio", "Presentación, reseña, misión, visión y valores franciscanos", "colegio.html"],
    ["Misión y visión", "Identidad institucional", "colegio.html#identidad"],
    ["Valores", "Respeto, fraternidad, responsabilidad, solidaridad, cuidado de la creación", "colegio.html#valores"],
    ["San Francisco de Asís", "Nuestro santo patrono, fiesta el 4 de octubre", "colegio.html#patrono"],
    ["Equipo directivo", "Director, coordinaciones, Secretaría, APAFA", "equipo.html"],
    ["Director", "Dirección de la institución, solicitar cita", "equipo.html"],
    ["Oferta educativa", "Inicial 3, 4 y 5 años · Primaria 1.° a 6.° grado", "oferta.html"],
    ["Educación Inicial", "Jardín para niñas y niños de 3 a 5 años", "oferta.html#niveles"],
    ["Educación Primaria", "Primero a sexto grado", "oferta.html#niveles"],
    ["¿Qué grado le corresponde?", "Calculadora por fecha de nacimiento", "oferta.html#calculadora"],
    ["Matrícula", "Pasos, requisitos y vacantes. Gratuita", "oferta.html#matricula"],
    ["Lista de útiles", "Útiles escolares por nivel, para marcar e imprimir", "oferta.html#utiles"],
    ["Galería", "Fotos de aulas, actividades y vida escolar", "galeria.html"],
    ["Guía para familias", "Preguntas frecuentes y enlaces oficiales", "familias.html"],
    ["Preguntas frecuentes", "Costos, documentos, horarios, traslados", "familias.html#preguntas"],
    ["Calendario escolar", "Fechas importantes del año y cuenta regresiva", "familias.html#calendario"],
    ["Cómo llegar", "Mapa, ruta en Google Maps y Waze", "ubicacion.html"],
    ["Dirección", "Calle San Martín 161, Palián, Huancayo", "ubicacion.html"],
    ["Contacto", "WhatsApp, horario de atención y formulario", "contacto.html"],
    ["WhatsApp", "Escríbanos: " + S.WHATSAPP_VISIBLE, "contacto.html"],
    ["Horario de atención", "Lunes a viernes", "contacto.html#horario"]
  ];
  var entrada = $("#buscar-sitio"), res = $("#resultados-busqueda");
  function normal(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function resaltar(t, q) {
    if (!q) return t; var i = normal(t).indexOf(q); if (i < 0) return t;
    return t.slice(0, i) + "<mark>" + t.slice(i, i + q.length) + "</mark>" + t.slice(i + q.length);
  }
  function buscar() {
    if (!res) return; var q = normal(entrada.value.trim());
    var lista = INDICE.filter(function (r) { return !q || normal(r[0] + " " + r[1]).indexOf(q) > -1; }).slice(0, 8);
    res.innerHTML = lista.length ? lista.map(function (r) {
      return '<li><a class="fila" href="' + r[2] + '"><span class="ico bg-azul">⌕</span><span class="txt"><b>' + resaltar(r[0], q) + "</b><span>" + resaltar(r[1], q) + '</span></span><span class="chev">›</span></a></li>';
    }).join("") : '<li class="vacio">Sin resultados. Pruebe con «matrícula», «mapa» o «útiles».</li>';
  }
  if (entrada) { entrada.addEventListener("input", buscar); buscar(); }

  /* ---------- Estado de atención (hora de Perú) ---------- */
  function ahoraLima() {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Lima", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { dia: dias[o.weekday], min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function aMin(h) { var x = h.split(":"); return +x[0] * 60 + +x[1]; }
  function estadoAtencion() {
    var H = S.HORARIO, a = ahoraLima(), abre = aMin(H.abre), cierra = aMin(H.cierra);
    var hoy = H.dias.indexOf(a.dia) > -1, abierto = hoy && a.min >= abre && a.min < cierra;
    var texto = abierto ? "Abierto ahora" : "Cerrado ahora";
    var detalle = abierto ? "Atendemos hasta las " + H.cierra + " h" : (hoy && a.min < abre ? "Abrimos hoy a las " + H.abre + " h" : "Lunes a viernes, " + H.abre + "–" + H.cierra + " h");
    $$("[data-estado]").forEach(function (e) {
      e.innerHTML = '<span class="punto' + (abierto ? "" : " cerrado") + '"></span>' + texto;
    });
    $$("[data-estado-detalle]").forEach(function (e) { e.textContent = detalle; });
    $$("[data-horario]").forEach(function (e) { e.textContent = "Lunes a viernes, " + H.abre + " – " + H.cierra + " h"; });
  }
  estadoAtencion(); setInterval(estadoAtencion, 60000);

  /* ---------- Calendario y cuenta regresiva ---------- */
  function fecha(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var hoy0 = new Date(); hoy0.setHours(0, 0, 0, 0);
  var eventos = (S.EVENTOS || []).slice().sort(function (a, b) { return fecha(a.fecha) - fecha(b.fecha); });
  var proximo = eventos.filter(function (e) { return fecha(e.fin || e.fecha) >= hoy0; })[0];
  function textoFecha(e) {
    var d = fecha(e.fecha), t = d.getDate() + " de " + MESES_L[d.getMonth()];
    if (e.fin) { var f = fecha(e.fin); t += " al " + f.getDate() + " de " + MESES_L[f.getMonth()]; }
    return t + " de " + (e.fin ? fecha(e.fin) : d).getFullYear();
  }
  if (proximo) {
    $$("[data-proximo-titulo]").forEach(function (e) { e.textContent = proximo.titulo; });
    $$("[data-proximo-fecha]").forEach(function (e) { e.textContent = textoFecha(proximo); });
    var dias = Math.round((fecha(proximo.fecha) - hoy0) / 864e5);
    $$("[data-proximo-dias]").forEach(function (e) { e.textContent = dias <= 0 ? "¡En curso!" : (dias === 1 ? "Mañana" : "En " + dias + " días"); });
  }
  var cuenta = $("#cuenta");
  if (cuenta && proximo) {
    var objetivo = fecha(proximo.fecha); if (objetivo <= new Date() && proximo.fin) objetivo = fecha(proximo.fin);
    var tic = function () {
      var ms = Math.max(0, objetivo - new Date());
      var v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
      $$("b", cuenta).forEach(function (b, i) { b.textContent = String(v[i]).padStart(2, "0"); });
    };
    tic(); setInterval(tic, 1000);
  }
  var lista = $("#lista-eventos");
  if (lista) {
    var colores = { matricula: "bg-verde", clases: "bg-azul", actividad: "bg-rosa", civica: "bg-rojo", vacaciones: "bg-naranja", patron: "bg-amarillo" };
    lista.innerHTML = eventos.map(function (e) {
      var d = fecha(e.fecha), pasado = fecha(e.fin || e.fecha) < hoy0;
      return '<li><div class="fila' + (pasado ? " pasado" : "") + '"><span class="calendario-ico"><span>' + MESES[d.getMonth()] + "</span><b>" + d.getDate() + '</b></span><span class="txt"><b>' + e.titulo + "</b><span>" + textoFecha(e) + " · " + e.detalle + '</span></span><span class="ico ' + (colores[e.tipo] || "bg-gris") + '" aria-hidden="true"></span></div></li>';
    }).join("");
  }

  /* ---------- Calculadora: ¿qué grado le corresponde? ---------- */
  var fg = $("#form-grado");
  if (fg) {
    var selAnio = $("#g-anio"), y = new Date().getFullYear() + (new Date().getMonth() >= 8 ? 1 : 0);
    [y, y + 1].forEach(function (a) { var o = document.createElement("option"); o.value = a; o.textContent = "Año escolar " + a; selAnio.appendChild(o); });
    fg.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("#g-nac").value, out = $("#g-resultado");
      if (!v) { avisar("Elija la fecha de nacimiento"); $("#g-nac").focus(); return; }
      var n = fecha(v), anio = +selAnio.value, corte = new Date(anio, 2, 31);
      var edad = corte.getFullYear() - n.getFullYear() - ((corte.getMonth() < n.getMonth() || (corte.getMonth() === n.getMonth() && corte.getDate() < n.getDate())) ? 1 : 0);
      var nivel, detalle;
      if (edad < 3) { nivel = "Aún no le corresponde"; detalle = "El nivel Inicial recibe a niñas y niños con 3 años cumplidos al 31 de marzo. Tendrá " + Math.max(edad, 0) + " año(s) en esa fecha."; }
      else if (edad <= 5) { nivel = "Inicial – " + edad + " años"; detalle = "Le corresponde el aula de " + edad + " años del nivel Inicial."; }
      else if (edad <= 11) { nivel = "Primaria – " + (edad - 5) + ".° grado"; detalle = "Le corresponde " + (edad - 5) + ".° grado de Primaria (si viene de otro colegio, se considera el grado aprobado)."; }
      else { nivel = "Secundaria"; detalle = "Con " + edad + " años le corresponde Secundaria, nivel que nuestra institución no ofrece."; }
      out.innerHTML = "<span>Edad al 31 de marzo de " + anio + ": <b>" + edad + " años</b></span><b class=\"grande\">" + nivel + "</b><p style=\"margin:0 0 1rem;color:var(--texto-2)\">" + detalle + '</p><a class="btn btn-wa btn-chico" target="_blank" rel="noopener" href="' + wa("Hola, quisiera consultar una vacante para el año escolar " + anio + ": " + nivel + ".") + '">Consultar vacante por WhatsApp</a>';
      out.classList.add("visible");
    });
  }

  /* ---------- Listas de útiles ---------- */
  $$("[data-utiles]").forEach(function (bloque) {
    var casillas = $$("input[type=checkbox]", bloque), barra = $(".progreso i", bloque), txt = $("[data-conteo]", bloque);
    var act = function () {
      var n = casillas.filter(function (c) { return c.checked; }).length;
      if (barra) barra.style.width = (100 * n / casillas.length) + "%";
      if (txt) txt.textContent = n + " de " + casillas.length + " listos";
    };
    casillas.forEach(function (c) { c.addEventListener("change", act); }); act();
  });
  $$("[data-imprimir]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  /* ---------- Controles segmentados (pestañas) ---------- */
  $$("[data-segmentos]").forEach(function (grupo) {
    var botones = $$("button", grupo);
    botones.forEach(function (b) {
      b.addEventListener("click", function () {
        botones.forEach(function (o) {
          var activo = o === b; o.setAttribute("aria-selected", String(activo));
          var p = document.getElementById(o.getAttribute("aria-controls")); if (p) p.hidden = !activo;
        });
      });
    });
  });

  /* ---------- Preguntas frecuentes con búsqueda ---------- */
  var bf = $("#buscar-faq");
  if (bf) {
    var preguntas = $$(".faq details"), vacio = $("#faq-vacio");
    bf.addEventListener("input", function () {
      var q = normal(bf.value.trim()), n = 0;
      preguntas.forEach(function (d) { var ok = !q || normal(d.textContent).indexOf(q) > -1; d.hidden = !ok; if (ok) n++; if (q && ok) d.open = true; });
      if (vacio) vacio.hidden = n > 0;
    });
  }

  /* ---------- Carrusel ---------- */
  $$("[data-carrusel]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = document.getElementById(b.getAttribute("data-carrusel")); if (!c) return;
      c.scrollBy({ left: (b.hasAttribute("data-atras") ? -1 : 1) * c.clientWidth * 0.8, behavior: "smooth" });
    });
  });

  /* ---------- Galería: filtros y visor con gestos ---------- */
  var filtros = $$("[data-filtro]"), fotos = $$(".foto");
  filtros.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filtro");
      filtros.forEach(function (o) { o.setAttribute("aria-pressed", String(o === f)); });
      fotos.forEach(function (fig) { fig.hidden = !(cat === "todas" || fig.getAttribute("data-cat") === cat); });
    });
  });
  var visor = $(".visor");
  if (visor && fotos.length) {
    var vImg = $("img", visor), vT = $(".pie-visor b", visor), vD = $(".pie-visor span", visor), vC = $(".contador", visor), idx = 0, desde = null;
    var visibles = function () { return fotos.filter(function (f) { return !f.hidden; }); };
    var mostrar = function () {
      var l = visibles(), fig = l[idx], im = $("img", fig);
      vImg.src = im.getAttribute("data-grande") || im.src; vImg.alt = im.alt;
      vT.textContent = $("figcaption b", fig).textContent; vD.textContent = $("figcaption span", fig).textContent;
      vC.textContent = (idx + 1) + " de " + l.length;
    };
    var mover = function (d) { var l = visibles(); idx = (idx + d + l.length) % l.length; mostrar(); };
    var cerrarV = function () { visor.classList.remove("abierto"); document.body.style.overflow = ""; if (desde) desde.focus(); };
    fotos.forEach(function (fig) {
      $("button", fig).addEventListener("click", function () {
        desde = document.activeElement; idx = visibles().indexOf(fig); mostrar();
        visor.classList.add("abierto"); document.body.style.overflow = "hidden"; $(".cerrar", visor).focus();
      });
    });
    $(".cerrar", visor).addEventListener("click", cerrarV);
    $(".ant", visor).addEventListener("click", function () { mover(-1); });
    $(".sig", visor).addEventListener("click", function () { mover(1); });
    visor.addEventListener("click", function (e) { if (e.target === visor) cerrarV(); });
    var x0 = null;
    visor.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1); x0 = null; }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!visor.classList.contains("abierto")) return;
      if (e.key === "Escape") cerrarV(); if (e.key === "ArrowLeft") mover(-1); if (e.key === "ArrowRight") mover(1);
      if (e.key === "Tab") { var b = $$("button", visor), p = b[0], u = b[b.length - 1]; if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); } else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); } }
    });
  }

  /* ---------- Formulario que arma el mensaje de WhatsApp ---------- */
  var form = $("#form-wa");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = $("#" + id, form); return el ? el.value.trim() : ""; };
      if (!v("f-nombre")) { avisar("Escriba su nombre, por favor"); $("#f-nombre").focus(); return; }
      var l = ["Hola, mi nombre es " + v("f-nombre") + ".", "Me comunico desde la web de la I.E. N.° 30005 «San Francisco de Asís»."];
      if (v("f-motivo")) l.push("Motivo: " + v("f-motivo") + ".");
      if (v("f-nivel")) l.push("Nivel de interés: " + v("f-nivel") + ".");
      if (v("f-mensaje")) l.push(v("f-mensaje"));
      window.open(wa(l.join("\n")), "_blank", "noopener");
    });
  }

  /* ---------- Foto del director (si se configuró en config.js) ---------- */
  if (S.FOTO_DIRECTOR) $$("[data-foto-director]").forEach(function (a) { a.innerHTML = '<img src="' + S.FOTO_DIRECTOR + '" alt="Director de la institución">'; });

  /* ---------- Aparición suave ---------- */
  var rev = $$(".revelar");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("visible"); io.unobserve(x.target); } }); }, { threshold: 0.08 });
    rev.forEach(function (el) { io.observe(el); });
  } else rev.forEach(function (el) { el.classList.add("visible"); });

  $$("[data-anio]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* ---------- Instalable como app (funciona sin conexión tras la primera visita) ---------- */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
