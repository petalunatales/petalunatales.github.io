// Petaluna Tales — gentle petals + scroll reveal. Respects reduced motion.
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Floating petals / sparkles
  if (!reduced) {
    var wrap = document.querySelector(".petals");
    var colors = ["#ffb7d5", "#ffd9a0", "#b8ecd9", "#d9c7ff", "#fff3b0"];
    for (var i = 0; i < 22; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      var size = 10 + Math.random() * 16;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = 11 + Math.random() * 14 + "s";
      p.style.animationDelay = -Math.random() * 18 + "s";
      wrap.appendChild(p);
    }
  }

  // Reveal cards on scroll
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();
