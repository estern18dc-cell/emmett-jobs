// GitHub Pages lets browsers reuse a page for 10 minutes. If this copy is older than the live site, reload it.
(function () {
  var mine = document.body.dataset.build;
  if (!mine || !window.fetch) return;
  fetch("version.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (v) {
      if (v.build && v.build !== mine && sessionStorage.getItem("reloaded") !== v.build) {
        sessionStorage.setItem("reloaded", v.build);
        location.reload();
      }
    })
    .catch(function () {});
})();

// Filter job cards by text and minimum fit score.
(function () {
  var q = document.getElementById("q"), min = document.getElementById("minfit"), count = document.getElementById("count");
  if (!q) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll(".job:not(.nofilter)"));
  function apply() {
    var text = q.value.trim().toLowerCase(), m = min ? +min.value : 0, shown = 0;
    cards.forEach(function (c) {
      var ok = +c.dataset.fit >= m && (!text || c.dataset.search.indexOf(text) !== -1);
      c.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    if (text || m) Array.prototype.forEach.call(document.querySelectorAll("details.tier"), function (d) { d.open = true; });
    count.textContent = shown + " of " + cards.length;
  }
  q.addEventListener("input", apply);
  if (min) min.addEventListener("change", apply);
  apply();
})();

// "Lock": forget the remembered password on this device (shown only on the password-protected site, once unlocked).
(function () {
  var btn = document.getElementById("lock"), key = null;
  if (!btn) return;
  try { key = localStorage.getItem("ej-key"); } catch (e) {}
  if (!key) return;
  btn.hidden = false;
  btn.addEventListener("click", function () {
    try { localStorage.removeItem("ej-key"); } catch (e) {}
    location.reload();
  });
})();

// Outcomes chart: list the applications in a band on hover, tap or keyboard focus.
(function () {
  var links = document.querySelectorAll(".sankey .link"), tip;
  if (!links.length) return;
  tip = document.createElement("div");
  tip.id = "tip";
  tip.hidden = true;
  document.body.appendChild(tip);
  function show(el, x, y) {
    var head = document.createElement("b");
    head.textContent = el.dataset.head;
    tip.textContent = "";
    tip.appendChild(head);
    tip.appendChild(document.createTextNode(el.dataset.tip));
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top = Math.max(8, Math.min(y + 14, innerHeight - tip.offsetHeight - 8)) + "px";
  }
  function hide() { tip.hidden = true; }
  Array.prototype.forEach.call(links, function (el) {
    el.addEventListener("pointermove", function (ev) { show(el, ev.clientX, ev.clientY); });
    el.addEventListener("pointerdown", function (ev) { show(el, ev.clientX, ev.clientY); });
    el.addEventListener("pointerleave", hide);
    el.addEventListener("focus", function () { var r = el.getBoundingClientRect(); show(el, r.left + r.width / 2, r.top + r.height / 2); });
    el.addEventListener("blur", hide);
  });
})();
