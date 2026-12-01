/* Nago in Place — interaction layer.
 * Semantic HTML owns every control and every word. The SVG is illustration only.
 * All text is written with textContent: content.js is the single source.
 */
(function () {
  "use strict";
  var C = window.UMADA_NAGO_IN_PLACE;
  if (!C) return;
  var root = document.documentElement;
  var announcer = document.getElementById("announcer");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }
  function announce(msg) {
    // Clear first so repeated identical messages are still read.
    announcer.textContent = "";
    window.setTimeout(function () { announcer.textContent = msg; }, 40);
  }

  // ---- 1. Fill simple content slots -------------------------------------
  document.querySelectorAll("[data-content]").forEach(function (n) {
    var v = get(n.getAttribute("data-content"));
    if (typeof v === "string") n.textContent = v;
  });

  // ---- 2. Mode selector (ARIA tabs, automatic activation) ---------------
  var tablist = document.getElementById("mode-tabs");
  var panelsHost = document.getElementById("mode-panels");
  var tabs = [];

  function statusBadge(text, inDev) {
    var b = el("p", "nip-badge" + (inDev ? " nip-badge--dev" : ""));
    b.appendChild(el("span", "nip-badge__mark", inDev ? "◌" : "□")).setAttribute("aria-hidden", "true");
    b.appendChild(el("span", null, "Status: " + text));
    return b;
  }

  C.modes.forEach(function (m, i) {
    var tab = el("button", "nip-tab");
    tab.type = "button";
    tab.id = "tab-" + m.id;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "panel-" + m.id);
    tab.appendChild(el("span", "nip-tab__label", m.label));
    var s = el("span", "nip-tab__state", m.status === "In development" ? "in dev." : "note");
    s.setAttribute("aria-hidden", "true");
    tab.appendChild(s);
    tablist.appendChild(tab);
    tabs.push(tab);

    var p = el("div", "nip-tabpanel");
    p.id = "panel-" + m.id;
    p.setAttribute("role", "tabpanel");
    p.setAttribute("aria-labelledby", tab.id);
    p.tabIndex = 0;
    p.appendChild(el("h3", "nip-tabpanel__heading", m.heading));
    p.appendChild(statusBadge(m.status, m.status === "In development"));
    p.appendChild(el("p", "nip-tabpanel__primary", m.primary));
    m.body.forEach(function (t) { p.appendChild(el("p", null, t)); });
    if (m.placeholder) {
      var ph = el("div", "nip-slot");
      ph.setAttribute("role", "note");
      ph.appendChild(el("span", "nip-slot__label", "Placeholder"));
      ph.appendChild(el("span", "nip-slot__text", m.placeholder));
      p.appendChild(ph);
    }
    if (m.id === "context") {
      var ul = el("ul", "nip-context-list");
      [["Place", C.scene.name], ["Time", C.scene.time], ["Relation to Nago", C.scene.relationToNago],
       ["Design influence", C.greeting.influences[0].source + ": " + C.greeting.influences[0].role]]
        .forEach(function (row) {
          var li = el("li");
          li.appendChild(el("strong", null, row[0] + ": "));
          li.appendChild(document.createTextNode(row[1]));
          ul.appendChild(li);
        });
      p.appendChild(ul);
    }
    panelsHost.appendChild(p);
  });

  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tabs[i].focus();
    return C.modes[i];
  }

  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      var m = select(i, false);
      announce(m.label + ". " + m.primary);
    });
    t.addEventListener("keydown", function (e) {
      var n = tabs.length, next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = n - 1;
      if (next === null) return;
      e.preventDefault();
      var m = select(next, true);
      announce(m.label + ". " + m.primary);
    });
  });
  select(0, false);

  // ---- 3. Toggles (overlay, contrast, motion) ----------------------------
  function bindToggle(id, apply, initial) {
    var b = document.getElementById(id);
    var state = b.querySelector(".nip-toggle__state");
    function set(on, speak) {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      state.textContent = on ? "On" : "Off";
      apply(on);
      if (speak) announce(b.querySelector(".nip-toggle__label").textContent + (on ? " on." : " off."));
    }
    b.addEventListener("click", function () { set(b.getAttribute("aria-pressed") !== "true", true); });
    set(initial, false);
    return { button: b, set: set };
  }

  var stage = document.getElementById("stage");
  var overlay = bindToggle("toggle-overlay", function (on) {
    stage.classList.toggle("is-overlay-hidden", !on);
    document.getElementById("ar-annotation").hidden = !on;
  }, true);

  bindToggle("toggle-contrast", function (on) {
    if (on) root.setAttribute("data-contrast", "high"); else root.removeAttribute("data-contrast");
  }, !!(window.matchMedia && matchMedia("(prefers-contrast: more)").matches));

  bindToggle("toggle-motion", function (on) {
    if (on) root.setAttribute("data-motion", "reduced"); else root.removeAttribute("data-motion");
  }, !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches));

  // Dismiss: the annotation's Hide button, or Escape anywhere in the scene.
  document.getElementById("ann-close").addEventListener("click", function () {
    overlay.set(false, true);
    overlay.button.focus();
  });
  document.getElementById("scene").addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.button.getAttribute("aria-pressed") === "true") {
      overlay.set(false, true);
      overlay.button.focus();
    }
  });

  // "Why a placeholder?" moves focus to the always-present reason note.
  document.querySelector(".nip-annotation__why").addEventListener("click", function (e) {
    e.preventDefault();
    var n = document.getElementById("placeholder-reason");
    n.scrollIntoView({ block: "nearest", behavior: root.getAttribute("data-motion") ? "auto" : "smooth" });
    n.focus({ preventScroll: true });
  });

  // ---- 4. Text version (non-AR equivalent of every phrase and note) ------
  var dl = document.getElementById("text-version");
  function row(term, lines) {
    dl.appendChild(el("dt", null, term));
    lines.forEach(function (t) { dl.appendChild(el("dd", null, t)); });
  }
  row("Scene", [C.scene.description]);
  row("Awning inscription", [C.scene.inscriptionState + ".", C.placeholderReason]);
  C.modes.forEach(function (m) { row(m.label + " (" + m.status.toLowerCase() + ")", [m.primary].concat(m.body)); });

  var tbody = document.getElementById("source-rows");
  C.sourceLayers.forEach(function (s) {
    var tr = el("tr");
    tr.appendChild(el("th", null, s.layer)).setAttribute("scope", "row");
    tr.appendChild(el("td", null, s.statement));
    tr.appendChild(el("td", "nip-mono", s.status));
    tbody.appendChild(tr);
  });
})();
