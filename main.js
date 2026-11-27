(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  var note = document.getElementById("drawing-note");
  var spots = document.querySelectorAll(".hotspot");
  spots.forEach(function (el) {
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    function show() {
      spots.forEach(function (s) { s.classList.remove("is-on"); });
      el.classList.add("is-on");
      if (note) note.textContent = el.getAttribute("data-note") || "";
    }
    el.addEventListener("mouseenter", show);
    el.addEventListener("focus", show);
    el.addEventListener("click", show);
  });

  document.querySelectorAll(".nav details").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      document.querySelectorAll(".nav details").forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
})();
