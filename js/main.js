/* ============================================================
   バズLab LP — main.js
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Header shadow on scroll ---------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  var hamburger = document.getElementById("hamburger");
  var gnav = document.getElementById("gnav");

  var closeNav = function () {
    gnav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "メニューを開く");
  };

  hamburger.addEventListener("click", function () {
    var open = gnav.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  });

  gnav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".section__head, .fitem, .tcard, .feat, .step, .vcard, .plan, .acc, .fstep, .worry, .worries__bridge, .cta__inner"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Follower counter animation ---------- */
  var counter = document.querySelector("[data-count-to]");
  if (counter) {
    var target = parseInt(counter.getAttribute("data-count-to"), 10) || 0;

    var runCount = function () {
      if (prefersReduced) { counter.textContent = target.toLocaleString("ja-JP"); return; }
      var start = null;
      var duration = 1600;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        counter.textContent = Math.floor(eased * target).toLocaleString("ja-JP");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCount(); co.disconnect(); }
        });
      }, { threshold: 0.5 });
      co.observe(counter);
    } else {
      runCount();
    }
  }
})();
