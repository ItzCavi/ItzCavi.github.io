/* Lógica del buscador David: logo, caja de búsqueda, sugerencias, resultados y cabeceras. */
(function () {
  "use strict";
  var D = window.CAVI;
  var ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function logo(text, cls, href) {
    var letters = text.split("").map(function (ch) { return "<span>" + esc(ch) + "</span>"; }).join("");
    return '<a class="logo ' + cls + '" href="' + (href || "index.html") + '" aria-label="Inicio">' + letters + "</a>";
  }
  function params() { return new URLSearchParams(location.search); }
  function goSearch(q, cat) {
    var u = "buscar.html?q=" + encodeURIComponent(q.trim() || "David Carvajal");
    if (cat && cat !== "todo") u += "&cat=" + cat;
    location.href = u;
  }

  /* --------- Puntuación de relevancia --------- */
  function score(p, q) {
    var words = norm(q).split(/[^a-z0-9#+.]+/).filter(function (w) { return w.length > 1; });
    if (!words.length) return 0;
    var hay = norm(p.titulo + " " + p.resumen + " " + p.claves);
    var title = norm(p.titulo);
    var s = 0;
    words.forEach(function (w) {
      if (title.indexOf(w) > -1) s += 3;
      if (hay.indexOf(w) > -1) s += 2;
      else if (w.length > 3 && hay.indexOf(w.slice(0, w.length - 1)) > -1) s += 1; /* plural/singular */
    });
    return s;
  }
  function highlight(text, q) {
    /* resalta en negrita las palabras del texto que contienen algún término buscado (ignora tildes) */
    var words = norm(q).split(/\s+/).filter(function (w) { return w.length > 2; });
    return text.split(/(\s+)/).map(function (tok) {
      var n = norm(tok);
      return words.some(function (w) { return n.indexOf(w) > -1; }) ? "<b>" + esc(tok) + "</b>" : esc(tok);
    }).join("");
  }

  /* --------- Caja de búsqueda reutilizable --------- */
  function searchBox(value) {
    return '<form class="searchbox" role="search" data-search>' + ICON_SEARCH +
      '<label class="sr-only" for="q">Buscar</label>' +
      '<input id="q" name="q" type="search" autocomplete="off" placeholder="Busca lo que quieras saber de David…" value="' + esc(value || "") + '">' +
      '<button type="button" class="clear" aria-label="Borrar">×</button></form>';
  }
  function wireSearch(root) {
    var form = root.querySelector("[data-search]");
    if (!form) return;
    var input = form.querySelector("input");
    var sug = root.querySelector(".suggest");
    var active = -1;
    function sync() { form.classList.toggle("has-text", !!input.value); }
    form.addEventListener("submit", function (e) { e.preventDefault(); goSearch(input.value, params().get("cat")); });
    form.querySelector(".clear").addEventListener("click", function () { input.value = ""; sync(); input.focus(); render(); });
    function render() {
      if (!sug) return;
      var q = input.value.trim();
      var items = D.paginas.filter(function (p) { return !p.externo; });
      if (q) items = items.map(function (p) { return [score(p, q), p]; }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; });
      items = items.slice(0, 6);
      active = -1;
      sug.innerHTML = items.map(function (p) {
        return '<a href="' + p.url + '">' + ICON_SEARCH + "<span>" + esc(p.titulo.split(/ [—:|] /)[0]) + "</span></a>";
      }).join("");
      sug.classList.toggle("open", document.activeElement === input && items.length > 0);
    }
    input.addEventListener("input", function () { sync(); render(); });
    input.addEventListener("focus", render);
    input.addEventListener("blur", function () { setTimeout(function () { if (sug) sug.classList.remove("open"); }, 150); });
    input.addEventListener("keydown", function (e) {
      if (!sug || !sug.classList.contains("open")) return;
      var links = sug.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (a, i) { a.classList.toggle("active", i === active); });
      } else if (e.key === "Enter" && active > -1) { e.preventDefault(); location.href = links[active].href; }
    });
    sync();
  }

  function footer() {
    var f = document.createElement("footer");
    f.innerHTML = '<div class="row"><span>' + esc(D.persona.ciudad) + '</span></div>' +
      '<div class="row"><span><a href="sobre-mi.html">Sobre mí</a><a href="hoja-de-vida.html">Hoja de vida</a><a href="contacto.html">Contacto</a></span>' +
      '<span><a href="' + D.persona.github + '" rel="noopener">GitHub</a>© ' + new Date().getFullYear() + " " + esc(D.persona.nombre) + "</span></div>";
    document.body.appendChild(f);
  }

  /* --------- Inicio --------- */
  function initHome() {
    var el = document.getElementById("home");
    el.innerHTML =
      '<div class="topbar"><a href="sobre-mi.html">Sobre mí</a><a href="hoja-de-vida.html">Hoja de vida</a>' +
      '<a href="' + D.persona.github + '" rel="noopener">GitHub</a><a class="avatar" href="contacto.html" title="' + esc(D.persona.nombre) + '"><span>D</span></a></div>' +
      '<main class="home">' + logo("David", "logo-xl") +
      '<p class="tag">El buscador del portafolio de <b>' + esc(D.persona.nombre) + "</b>. Pregunta lo que quieras: cualquier búsqueda te lleva a sus proyectos.</p>" +
      searchBox("") + '<div class="suggest" role="listbox"></div>' +
      '<div class="buttons"><button class="btn" data-go>Buscar con David</button><button class="btn" data-lucky>Sorpréndeme</button></div>' +
      '<div class="chips">Prueba: <a href="buscar.html?q=videojuegos">videojuegos</a><a href="buscar.html?q=machine+learning">machine learning</a>' +
      '<a href="buscar.html?q=hoja+de+vida">hoja de vida</a><a href="buscar.html?q=arquitectura+hexagonal">arquitectura hexagonal</a><a href="buscar.html?q=simulacion">simulación</a></div></main>';
    wireSearch(el);
    var input = el.querySelector("input");
    el.querySelector("[data-go]").addEventListener("click", function () { goSearch(input.value); });
    el.querySelector("[data-lucky]").addEventListener("click", function () {
      var q = input.value.trim(), list = D.paginas.filter(function (p) { return !p.externo; });
      if (q) {
        var best = list.map(function (p) { return [score(p, q), p]; }).sort(function (a, b) { return b[0] - a[0]; })[0];
        if (best[0] > 0) { location.href = best[1].url; return; }
      }
      location.href = list[Math.floor(Math.random() * list.length)].url;
    });
    footer();
  }

  /* --------- Cabecera compacta (resultados y páginas) --------- */
  function header(q, withTabs, cat) {
    var h = '<div class="header">' + logo("David", "logo-sm") + '<div style="flex:1;min-width:240px;max-width:690px;position:relative">' + searchBox(q) +
      '<div class="suggest" role="listbox" style="position:absolute;z-index:5;left:0;right:0"></div></div></div>';
    if (withTabs) {
      h += '<nav class="tabs" aria-label="Categorías">' + D.categorias.map(function (c) {
        var u = "buscar.html?q=" + encodeURIComponent(q) + (c.id === "todo" ? "" : "&cat=" + c.id);
        return '<a href="' + u + '"' + (c.id === cat ? ' class="active" aria-current="page"' : "") + ">" + esc(c.nombre) + "</a>";
      }).join("") + "</nav>";
    }
    return h;
  }

  /* --------- Resultados --------- */
  function initResults() {
    var p = params(), q = (p.get("q") || "").trim() || "David Carvajal", cat = p.get("cat") || "todo";
    document.title = q + " - Buscar con David";
    try { sessionStorage.setItem("cavi-q", q); } catch (e) { /* sin almacenamiento */ }
    var t0 = performance.now();
    var list = D.paginas.map(function (pg, i) { return { p: pg, s: score(pg, q), i: i }; });
    var anyMatch = list.some(function (x) { return x.s > 0; });
    list.sort(function (a, b) { return b.s - a.s || a.i - b.i; });
    if (cat !== "todo") list = list.filter(function (x) { return x.p.cat.indexOf(cat) > -1; });
    var secs = ((performance.now() - t0) / 1000 + 0.21).toFixed(2).replace(".", ",");

    var html = header(q, true, cat) + '<main id="main"><div class="results">';
    html += '<div class="stats">Aproximadamente ' + list.length + " resultado" + (list.length === 1 ? "" : "s") + " (" + secs + " segundos)</div>";
    if (!anyMatch) {
      html += '<p class="nores">No encontramos una coincidencia exacta para <b>' + esc(q) + "</b>, pero esto es todo lo que hay sobre David:</p>";
    }
    list.forEach(function (x) {
      var pg = x.p;
      var href = pg.url;
      var site = pg.externo ? pg.ruta : "david › " + pg.ruta;
      html += '<div class="result"><div class="site"><span class="fav" aria-hidden="true">' + pg.icono + "</span><div>" +
        (pg.externo ? "GitHub" : esc(D.persona.nombre)) + "<small>" + esc(site) + "</small></div></div>" +
        '<h3><a href="' + href + '"' + (pg.externo ? ' rel="noopener"' : "") + ">" + esc(pg.titulo) + "</a></h3>" +
        "<p>" + highlight(pg.resumen, q) + "</p>";
      if (pg.enlaces && pg.enlaces.length) {
        html += '<div class="sitelinks">' + pg.enlaces.map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + "</a>"; }).join("") + "</div>";
      }
      html += "</div>";
    });
    html += '<div class="pager" aria-hidden="true"><span class="logo"><span>D</span><span>a</span><span>v</span><span>i</span><span>d</span></span></div>';
    html += "</div>";
    html += '<aside class="panel" aria-label="Ficha"><div class="bar"></div><div class="head"><h2>' + esc(D.persona.nombre) + '</h2><div class="sub">' + esc(D.persona.titulo) + "</div></div>" +
      "<dl><dt>Estudia:</dt> <dd>Ingeniería de Sistemas, Universidad Católica Luis Amigó (2021 – presente)</dd>" +
      "<dt>Ciudad:</dt> <dd>" + esc(D.persona.ciudad) + "</dd>" +
      "<dt>Tecnologías:</dt> <dd>C#, .NET, Python, JavaScript, React, Unity, Godot</dd>" +
      "<dt>Idiomas:</dt> <dd>Español (nativo), inglés (B1/B2)</dd></dl>" +
      '<div class="links"><a class="btn btn-primary" href="hoja-de-vida.html">Hoja de vida</a><a class="btn" href="contacto.html">Contacto</a><a class="btn" href="' + D.persona.github + '" rel="noopener">GitHub</a></div></aside>';
    html += "</main>";
    document.getElementById("app").innerHTML = html;
    wireSearch(document.getElementById("app"));
    footer();
  }

  /* --------- Páginas de contenido --------- */
  function initPage() {
    var q = "";
    try { q = sessionStorage.getItem("cavi-q") || ""; } catch (e) { /* nada */ }
    var top = document.getElementById("top");
    var back = q ? '<a href="buscar.html?q=' + encodeURIComponent(q) + '">← Volver a los resultados de «' + esc(q) + "»</a>" : '<a href="index.html">← Volver al buscador</a>';
    top.innerHTML = header(q, false) + '<div class="crumbs">' + back + "</div>";
    wireSearch(top);
    /* Enlaces de descarga configurables */
    document.querySelectorAll("[data-dl]").forEach(function (a) { var k = a.getAttribute("data-dl"); if (D.descargas[k]) a.href = D.descargas[k]; });
    footer();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var kind = document.body.getAttribute("data-page");
    if (kind === "home") initHome();
    else if (kind === "results") initResults();
    else initPage();
  });

  /* expuesto para la demo de simulación */
  window.CAVI_UTIL = { esc: esc };
})();
