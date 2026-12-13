// Fades through the <img> elements inside each .slideshow.
// To add a photo, add another <img> line inside <div class="slideshow"> in index.html.
(function () {
  var INTERVAL_MS = 5000;

  document.querySelectorAll(".slideshow").forEach(function (show) {
    var slides = show.querySelectorAll("img");
    if (slides.length === 0) return;
    var current = 0;
    slides[0].classList.add("active");
    if (slides.length < 2) return;

    setInterval(function () {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, INTERVAL_MS);
  });
})();
