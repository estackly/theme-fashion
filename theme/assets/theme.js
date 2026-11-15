// Fashion theme: mobile menu, search row and product gallery. No dependencies.
document.addEventListener("click", function (e) {
  var t = e.target.closest("[data-menu-open],[data-menu-close],[data-search-toggle],[data-gallery-thumb]");
  if (!t) return;
  if (t.hasAttribute("data-menu-open") || t.hasAttribute("data-menu-close")) {
    var menu = document.getElementById("store-menu");
    var open = t.hasAttribute("data-menu-open");
    menu.classList.toggle("hidden", !open);
    document.querySelectorAll("[data-menu-open]").forEach(function (b) { b.setAttribute("aria-expanded", open); });
  } else if (t.hasAttribute("data-search-toggle")) {
    var row = document.getElementById("search-row");
    row.hidden = !row.hidden;
    t.setAttribute("aria-expanded", !row.hidden);
    if (!row.hidden) row.querySelector("input").focus();
  } else {
    var g = t.closest("[data-gallery]");
    g.querySelector("[data-gallery-main]").src = t.getAttribute("data-gallery-thumb");
    g.querySelectorAll("[data-gallery-thumb]").forEach(function (b) {
      b.classList.toggle("border-[color:var(--theme-primary)]", b === t);
      b.classList.toggle("border-transparent", b !== t);
    });
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { var m = document.getElementById("store-menu"); if (m) m.classList.add("hidden"); }
});
