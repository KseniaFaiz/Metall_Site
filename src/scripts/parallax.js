(function () {
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  var heroStage = document.getElementById("heroStage");
  var landerWell = document.getElementById("landerWell");
  var metrics = {
    heroTop: 0,
    heroHeight: 850,
    landerTop: 0,
    landerHeight: 1100,
    vh: window.innerHeight || 900
  };

  function measure() {
    var sy = window.scrollY || window.pageYOffset || 0;
    metrics.vh = window.innerHeight || 900;
    if (heroStage) {
      var hr = heroStage.getBoundingClientRect();
      metrics.heroTop = hr.top + sy;
      metrics.heroHeight = hr.height || 850;
    }
    if (landerWell) {
      var lr = landerWell.getBoundingClientRect();
      metrics.landerTop = lr.top + sy;
      metrics.landerHeight = lr.height || 1100;
    }
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  var ticking = false;
  function updateScroll() {
    ticking = false;
    var sy = window.scrollY || window.pageYOffset || 0;

    if (heroStage) {
      var heroP = clamp((sy - metrics.heroTop) / metrics.heroHeight, 0, 1);
      heroStage.style.setProperty("--hero-p", heroP.toFixed(4));
    }

    if (landerWell) {
      var start = metrics.landerTop - metrics.vh;
      var span = metrics.landerHeight + metrics.vh;
      var landerP = clamp((sy - start) / span, 0, 1);
      landerWell.style.setProperty("--lander-p", landerP.toFixed(4));
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }

  measure();
  updateScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    measure();
    updateScroll();
  }, { passive: true });
  window.addEventListener("load", function () {
    measure();
    updateScroll();
  });
})();
