// Language switch (ja / en).
// Elements marked data-lang="ja" or data-lang="en" are shown only in that language.
// The choice is kept in localStorage; ?lang=en or ?lang=ja in the URL overrides it.
(function () {
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }

  function apply(lang) {
    root.setAttribute("data-current-lang", lang);
    root.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  var param = new URLSearchParams(location.search).get("lang");
  var lang = param === "en" || param === "ja" ? param : saved() === "en" ? "en" : "ja";
  apply(lang);

  // The header is loaded later with fetch, so listen on the document.
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".lang-toggle")) return;
    apply(root.getAttribute("data-current-lang") === "en" ? "ja" : "en");
  });
})();
