(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav-links");
  if (!btn || !nav) return;

  function setOpen(open) {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  btn.addEventListener("click", function () {
    setOpen(!document.body.classList.contains("nav-open"));
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) setOpen(false);
  });
})();
