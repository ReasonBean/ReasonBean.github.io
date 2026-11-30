// ===== Footer year =====
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// ===== Dark mode (remembered across pages) =====
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    toggle.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    try { localStorage.setItem("theme", t); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  toggle.addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
})();

// ===== Publication abstracts =====
document.querySelectorAll(".abs-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.closest(".pub").querySelector(".abstract").classList.toggle("open");
  });
});

// ===== Documents page: search + tag filter =====
(function () {
  var search = document.getElementById("doc-search");
  if (!search) return;
  var tagBtns = document.querySelectorAll(".tag-btn");
  var items = document.querySelectorAll("ul.docs li");
  var groups = document.querySelectorAll(".doc-group");
  var noResult = document.getElementById("no-result");
  var activeTag = "all";

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (li) {
      var tags = (li.getAttribute("data-tags") || "").toLowerCase().split(/\s*,\s*/);
      var okTag = activeTag === "all" || tags.indexOf(activeTag) !== -1;
      var okText = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
      li.classList.toggle("hidden", !(okTag && okText));
      if (okTag && okText) shown++;
    });
    // Hide a category heading when all of its items are filtered out
    groups.forEach(function (g) {
      g.classList.toggle("hidden", !g.querySelector("ul.docs li:not(.hidden)"));
    });
    noResult.style.display = shown ? "none" : "block";
  }

  search.addEventListener("input", apply);
  tagBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      tagBtns.forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      activeTag = b.getAttribute("data-tag").toLowerCase();
      apply();
    });
  });
})();
