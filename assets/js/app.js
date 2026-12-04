/* Buscador "David": inicio, resultados (web, imágenes, noticias), sugerencias y páginas. */
(function () {
  "use strict";
  var D = window.SITE;
  var HOST = (location.host && location.protocol.indexOf("http") === 0) ? location.host : "itzcavi.github.io";
  var YEAR = new Date().getFullYear();

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function P() { return new URLSearchParams(location.search); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function logo(text, cls, sup) {
    return '<a class="logo ' + cls + '" href="index.html" title="Ir a la página principal">' +
      text.split("").map(function (ch) { return "<span>" + esc(ch) + "</span>"; }).join("") + (sup ? "<sup>" + sup + "</sup>" : "") + "</a>";
  }
  function words(q) { return norm(q).split(/[^a-z0-9#+.]+/).filter(function (w) { return w.length > 1; }); }
  function score(text, title, q) {
    var ws = words(q), hay = norm(text), t = norm(title), s = 0;
    ws.forEach(function (w) {
      if (t.indexOf(w) > -1) s += 3;
      if (hay.indexOf(w) > -1) s += 2;
      else if (w.length > 3 && hay.indexOf(w.slice(0, -1)) > -1) s += 1;
    });
    return s;
  }
  function pageScore(p, q) { return score(p.titulo + " " + p.resumen + " " + p.claves, p.titulo, q); }
  function bold(text, q) {
    var ws = words(q).filter(function (w) { return w.length > 2; });
    return text.split(/(\s+)/).map(function (tok) {
      var n = norm(tok);
      return ws.some(function (w) { return n.indexOf(w) > -1; }) ? "<b>" + esc(tok) + "</b>" : esc(tok);
    }).join("");
  }
  function perPage() { return parseInt(store("david-num"), 10) || 5; }
  function href(base, q, tab, start) {
    var u = base + "?q=" + encodeURIComponent(q);
    if (tab && tab !== "web") u += "&tab=" + tab;
    if (start) u += "&start=" + start;
    return u;
  }
  function local() { return D.paginas.filter(function (p) { return !p.externo; }); }

  /* ---------- Formulario + sugerencias ---------- */
  function form(q, tab, size) {
    return '<form data-search class="sugwrap" action="buscar.html">' +
      '<label class="sr-only" for="q' + size + '">Buscar</label>' +
      '<input class="q" id="q' + size + '" name="q" maxlength="2048" autocomplete="off" value="' + esc(q || "") + '">' +
      (tab && tab !== "web" ? '<input type="hidden" name="tab" value="' + tab + '">' : "") +
      '<div class="suggest" role="listbox"></div></form>';
  }
  function wire(root) {
    root.querySelectorAll("[data-search]").forEach(function (f) {
      var input = f.querySelector("input.q"), sug = f.querySelector(".suggest"), active = -1;
      function go() { if (!input.value.trim()) input.value = "David Carvajal"; f.submit(); }
      f.addEventListener("submit", function (e) { if (!input.value.trim()) { e.preventDefault(); input.value = "David Carvajal"; f.submit(); } });
      var btn = f.parentNode.querySelector("[data-go]");
      if (btn) btn.addEventListener("click", function (e) { e.preventDefault(); go(); });
      function render() {
        var q = input.value.trim();
        if (!q) { sug.classList.remove("open"); return; }
        var list = local().map(function (p) { return [pageScore(p, q), p]; }).filter(function (x) { return x[0] > 0; })
          .sort(function (a, b) { return b[0] - a[0]; }).slice(0, 6);
        active = -1;
        sug.innerHTML = list.map(function (x) {
          return '<a href="' + x[1].url + '"><span>' + esc(x[1].titulo.split(/ [—:|(] /)[0].toLowerCase()) + "</span><span>" + esc(HOST + "/" + x[1].url) + "</span></a>";
        }).join("");
        sug.classList.toggle("open", list.length > 0);
      }
      input.addEventListener("input", render);
      input.addEventListener("blur", function () { setTimeout(function () { sug.classList.remove("open"); }, 160); });
      input.addEventListener("keydown", function (e) {
        if (!sug.classList.contains("open")) return;
        var links = sug.querySelectorAll("a");
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
          links.forEach(function (a, i) { a.classList.toggle("active", i === active); });
        } else if (e.key === "Enter" && active > -1) { e.preventDefault(); location.href = links[active].href; }
        else if (e.key === "Escape") sug.classList.remove("open");
      });
    });
  }
  function lucky(q) {
    var list = local();
    if (q) {
      var best = list.map(function (p) { return [pageScore(p, q), p]; }).sort(function (a, b) { return b[0] - a[0]; })[0];
      if (best[0] > 0) return best[1].url;
    }
    return list[Math.floor(Math.random() * list.length)].url;
  }
  function tabsLine(q, cur, base) {
    return '<div class="tabsmall">' + D.pestanas.map(function (t) {
      return t.id === cur ? "<b>" + esc(t.nombre) + "</b>" : '<a href="' + href(base || "buscar.html", q || "David Carvajal", t.id) + '">' + esc(t.nombre) + "</a>";
    }).join("") + '<a href="sobre-mi.html">más&nbsp;»</a></div>';
  }
  function sideLinks() {
    return '<span class="side"><a href="buscar.html?q=David+Carvajal&amp;num=all">Búsqueda avanzada</a><br><a href="#" data-prefs>Preferencias</a><br><a href="habilidades.html">Herramientas</a></span>';
  }
  function wirePrefs(root) {
    root.querySelectorAll("[data-prefs]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var box = document.getElementById("prefs");
        if (box) { box.remove(); return; }
        box = document.createElement("div");
        box.id = "prefs"; box.className = "note"; box.style.cssText = "max-width:420px;margin:10px auto;text-align:left";
        var n = perPage();
        box.innerHTML = "<b>Preferencias</b><br>Resultados por página: " + [5, 10].map(function (k) {
          return '<label><input type="radio" name="num" value="' + k + '"' + (k === n ? " checked" : "") + "> " + k + "</label> ";
        }).join("") + '<br><button class="btn" type="button">Guardar preferencias</button>';
        a.closest("main, .rhead, header, div").appendChild(box);
        box.querySelector("button").addEventListener("click", function () {
          var v = box.querySelector("input:checked").value; store("david-num", v); box.innerHTML = "Preferencias guardadas.";
          setTimeout(function () { location.reload(); }, 600);
        });
      });
    });
  }
  function footLinks() {
    return '<a href="index.html">Página principal</a> - <a href="hoja-de-vida.html">Hoja de vida</a> - <a href="contacto.html">Contacto</a> - <a href="sobre-mi.html">Todo acerca de David</a>' +
      "<p>©" + YEAR + " David Carvajal - Medellín, Colombia</p>";
  }

  /* ---------- Inicio ---------- */
  function initHome() {
    var n = D.noticias[0];
    document.getElementById("home").innerHTML =
      '<div class="gbar"><span></span><span class="right"><a href="hoja-de-vida.html">Hoja de vida</a> | <a href="contacto.html">Contacto</a> | <a href="' + D.persona.github + '">GitHub</a></span></div>' +
      '<main class="home">' + logo("David", "logo-xl", "Beta") +
      '<p class="slogan">Portafolio de David Carvajal, Ingeniero de Sistemas en formación</p>' +
      tabsLine("", "web") +
      '<div class="row">' + form("", "web", "h") + sideLinks() + "</div><br>" +
      '<button class="btn" data-go>Buscar con David</button><button class="btn" data-lucky>Voy a tener suerte</button>' +
      '<div class="radios">Buscar en: <label><input type="radio" name="w" checked> todo el portafolio</label> <label><input type="radio" name="w" data-only> solo proyectos</label></div>' +
      '<p class="news"><span class="new">¡Nuevo!</span> <a href="' + n.pag + '">' + esc(n.titulo) + "</a></p>" +
      '<div class="homefoot">' + footLinks() + "</div></main>";
    var root = document.getElementById("home");
    wire(root); wirePrefs(root);
    var f = root.querySelector("[data-search]"), input = f.querySelector("input.q");
    root.querySelector("[data-go]").addEventListener("click", function () {
      if (!input.value.trim()) input.value = "David Carvajal";
      if (root.querySelector("[data-only]").checked) input.value += " proyectos";
      f.submit();
    });
    root.querySelector("[data-lucky]").addEventListener("click", function () { location.href = lucky(input.value.trim()); });
    input.focus();
  }

  /* ---------- Resultados ---------- */
  function initResults() {
    var p = P(), q = (p.get("q") || "").trim() || "David Carvajal", tab = p.get("tab") || "web";
    var start = Math.max(0, parseInt(p.get("start"), 10) || 0);
    var num = p.get("num") === "all" ? 100 : perPage();
    document.title = q + " - Buscar con David";
    sstore("david-q", q);
    var t0 = performance.now();
    var head = '<div class="rhead">' + logo("David", "logo-sm") + "<div>" + tabsLine(q, tab) +
      form(q, tab, "r") + '<button class="btn" data-go>Buscar</button>' + sideLinks() + "</div></div>";
    var body = "", count = 0, total = 0, tabName = D.pestanas.filter(function (t) { return t.id === tab; })[0];
    tabName = tabName ? tabName.nombre : "Web";

    if (tab === "imagenes") {
      var imgs = D.imagenes.map(function (im, i) { return [score(im.titulo + " " + im.claves, im.titulo, q), im, i]; })
        .sort(function (a, b) { return b[0] - a[0] || a[2] - b[2]; });
      total = count = imgs.length;
      body = '<div class="imgs">' + imgs.map(function (x) {
        var im = x[1], ext = im.src.split(".").pop();
        return '<div><a href="' + im.pag + '"><img src="' + im.src + '" alt="' + esc(im.titulo) + '" loading="lazy"></a><br>' +
          bold(im.titulo, q) + "<br>" + esc(im.dim) + " - " + esc(im.peso) + " - " + ext + '<br><span class="u">' + esc(HOST + "/" + im.pag.split("#")[0]) + "</span></div>";
      }).join("") + "</div>";
    } else if (tab === "noticias") {
      var ns = D.noticias.map(function (n, i) { return [score(n.titulo + " " + n.resumen + " " + n.fuente, n.titulo, q), n, i]; })
        .sort(function (a, b) { return a[2] - b[2]; });
      total = count = ns.length;
      body = ns.map(function (x) {
        var n = x[1];
        return '<div class="newsitem"><a href="' + n.pag + '" style="font-size:16px">' + bold(n.titulo, q) + '</a><br><span class="src"><span style="color:var(--url)">' + esc(n.fuente) + "</span> - " + esc(n.fecha) + "</span><br>" + bold(n.resumen, q) + "</div>";
      }).join("");
    } else {
      var list = D.paginas.map(function (pg, i) { return { p: pg, s: pageScore(pg, q), i: i }; });
      var any = list.some(function (x) { return x.s > 0; });
      list.sort(function (a, b) { return b.s - a.s || a.i - b.i; });
      if (tab !== "web") list = list.filter(function (x) { return x.p.cat.indexOf(tab) > -1; });
      total = list.length;
      var shown = list.slice(start, start + num);
      count = shown.length;
      if (!any && tab === "web") body += '<p class="note-top"><span class="spell">Quizás quisiste decir:</span> <a href="buscar.html?q=David+Carvajal"><b><i>David Carvajal</i></b></a><br><span class="gray">No hay coincidencias exactas para «' + esc(q) + '», así que te mostramos todo lo que hay sobre David.</span></p>';
      body += shown.map(function (x, k) {
        var pg = x.p, ext = !!pg.externo;
        var shownUrl = ext ? "github.com/ItzCavi" : HOST + "/" + pg.url;
        var cite = '<div class="cite">' + esc(shownUrl) + (pg.peso ? " - " + pg.peso : "") +
          (ext ? "" : ' - <a href="' + pg.url + "?cache=" + encodeURIComponent(q) + '">En caché</a> - <a href="buscar.html?q=' + encodeURIComponent(pg.cat[0]) + '">Páginas similares</a>') + "</div>";
        var sl = "";
        if (start === 0 && k === 0 && pg.enlaces && pg.enlaces.length) {
          sl = '<div class="sitelinks">' + pg.enlaces.map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + "</a>"; }).join("") + "</div>";
        }
        return '<div class="result"><h3><a href="' + pg.url + '">' + bold(pg.titulo, q) + '</a></h3><div class="snip">' + bold(pg.resumen, q) + "</div>" + cite + sl + "</div>";
      }).join("");
      /* paginador: una "a" por página */
      var pages = Math.ceil(total / num);
      if (pages > 1) {
        var cur = Math.floor(start / num), cells = "";
        var prev = cur > 0 ? '<a href="' + href("buscar.html", q, tab, (cur - 1) * num) + '"><span class="logo"><span>D</span></span><span class="n">Anterior</span></a>' : '<span class="logo"><span>D</span></span>&nbsp;';
        cells += "<td>" + prev + "</td>";
        for (var i = 0; i < pages; i++) {
          var a = '<span class="logo"><span style="color:' + (i === cur ? "var(--c2)" : "var(--c3)") + '">a</span></span>';
          cells += "<td>" + (i === cur ? a + '<span class="cur">' + (i + 1) + "</span>" : '<a href="' + href("buscar.html", q, tab, i * num) + '">' + a + '<span class="n">' + (i + 1) + "</span></a>") + "</td>";
        }
        var nxt = cur < pages - 1 ? '<a href="' + href("buscar.html", q, tab, (cur + 1) * num) + '"><span class="logo"><span style="color:var(--c3)">v</span><span style="color:var(--c1)">i</span><span style="color:var(--c4)">d</span></span><span class="n">Siguiente</span></a>' :
          '<span class="logo"><span style="color:var(--c3)">v</span><span style="color:var(--c1)">i</span><span style="color:var(--c4)">d</span></span>&nbsp;';
        cells += "<td>" + nxt + "</td>";
        body += '<div class="pager"><table><tr>' + cells + "</tr></table></div>";
      }
    }
    var secs = ((performance.now() - t0) / 1000 + 0.13).toFixed(2).replace(".", ",");
    var from = total ? start + 1 : 0, to = start + count;
    var bar = '<div class="rbar"><b class="t">' + esc(tabName) + '</b><span>Resultados <b>' + from + "</b> - <b>" + to + "</b> de aproximadamente <b>" + total + "</b> de <b>" + esc(q) + "</b>. (<b>" + secs + "</b> segundos)</span></div>";
    var ads = '<div class="ads"><h4>Enlaces patrocinados</h4>' + D.anuncios.map(function (a) {
      return '<div class="ad"><a href="' + a.url + '"><b>' + esc(a.titulo) + "</b></a><br>" + esc(a.texto) + '<br><span class="u">' + esc(HOST + "/" + a.url.split("#")[0]) + "</span></div>";
    }).join("") + "</div>";
    var bottom = '<div class="bottombox">' + form(q, tab, "b") + '<button class="btn" data-go>Buscar</button></div>' +
      '<div class="rfoot">' + footLinks() + "</div>";
    document.getElementById("app").innerHTML = head + bar + '<main class="rwrap"><div class="results">' + body + "</div>" + (tab === "imagenes" ? "" : ads) + "</main>" + bottom;
    var root = document.getElementById("app");
    wire(root); wirePrefs(root);
  }

  /* ---------- Páginas de contenido ---------- */
  function highlightTerms(root, q) {
    var ws = words(q).filter(function (w) { return w.length > 2; });
    if (!ws.length) return;
    var colors = ["#ffff66", "#a0ffff", "#99ff99", "#ff9999", "#ff66ff"];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) { var n = walker.currentNode; if (n.parentNode && !/SCRIPT|STYLE|PRE|CODE/.test(n.parentNode.nodeName)) nodes.push(n); }
    nodes.forEach(function (node) {
      var parts = node.nodeValue.split(/(\s+)/), hit = false;
      var html = parts.map(function (tok) {
        var nt = norm(tok);
        for (var i = 0; i < ws.length; i++) if (nt.indexOf(ws[i]) > -1) { hit = true; return '<b style="background:' + colors[i % colors.length] + ';color:#000">' + esc(tok) + "</b>"; }
        return esc(tok);
      }).join("");
      if (hit) { var span = document.createElement("span"); span.innerHTML = html; node.parentNode.replaceChild(span, node); }
    });
    return colors;
  }
  function initPage() {
    var q = sstore("david-q") || "", cache = P().get("cache");
    var back = q ? '<a href="buscar.html?q=' + encodeURIComponent(q) + '">« Volver a los resultados de <b>' + esc(q) + "</b></a>" : '<a href="index.html">« Volver al buscador</a>';
    var top = document.getElementById("top");
    top.innerHTML = '<div class="phead">' + logo("David", "logo-sm") + form(q, "web", "p") + '<button class="btn" data-go>Buscar</button></div>' +
      (cache ? '<div class="cachebox" id="cachebox"></div>' : "") + '<div class="crumbs">' + back + "</div>";
    wire(top);
    document.querySelectorAll("[data-dl]").forEach(function (a) { var k = a.getAttribute("data-dl"); if (D.descargas[k]) a.href = D.descargas[k]; });
    if (cache) {
      var main = document.getElementById("main");
      var colors = highlightTerms(main, cache) || [];
      var file = location.pathname.split("/").pop() || "index.html";
      document.getElementById("cachebox").innerHTML = "Esta es la versión en caché de <a href=\"" + esc(file) + "\">" + esc(HOST + "/" + file) + "</a> guardada por David. " +
        "Es una instantánea de la página tal como se veía la última vez que el buscador la visitó.<br>Se han resaltado estos términos de búsqueda: " +
        words(cache).filter(function (w) { return w.length > 2; }).map(function (w, i) { return '<b style="background:' + colors[i % colors.length] + '">' + esc(w) + "</b>"; }).join(" ");
    }
    var f = document.createElement("div");
    f.className = "pfoot";
    f.innerHTML = footLinks();
    document.body.appendChild(f);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var kind = document.body.getAttribute("data-page");
    if (kind === "home") initHome();
    else if (kind === "results") initResults();
    else initPage();
  });
})();
