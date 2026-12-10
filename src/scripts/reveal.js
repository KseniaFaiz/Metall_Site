(function () {
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  var revealTargets = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealTargets.length) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-in");
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });

    for (var j = 0; j < revealTargets.length; j++) {
      io.observe(revealTargets[j]);
    }
  } else {
    for (var k = 0; k < revealTargets.length; k++) {
      revealTargets[k].classList.add("is-in");
    }
  }
})();
