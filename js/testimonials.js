(function () {
  "use strict";

  function initToggle(btn) {
    if (btn.dataset.initialized) return;
    btn.dataset.initialized = "true";

    var card = btn.closest(".testimonials__quote-wrap, .partner-testimonials__card, .wealthmgmt-testimonials__card, .testimonials__card, .ecm-testimonials__card, article");
    if (!card) return;

    btn.style.cursor = "pointer";

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var isExpanded = card.classList.toggle("is-expanded");
      
      var fullTextSpan = card.querySelector(".testimonial-full-text");
      var shortTextSpan = card.querySelector(".testimonial-short-text");

      if (fullTextSpan && shortTextSpan) {
        if (isExpanded) {
          fullTextSpan.style.display = "inline";
          shortTextSpan.style.display = "none";
          btn.textContent = "Read less";
        } else {
          fullTextSpan.style.display = "none";
          shortTextSpan.style.display = "inline";
          btn.textContent = "Read more";
        }
      } else {
        btn.textContent = isExpanded ? "Read less" : "Read more";
      }
      btn.setAttribute("aria-expanded", String(isExpanded));
    });
  }

  function init() {
    var toggles = document.querySelectorAll("[data-testimonial-toggle], .testimonials__more, .partner-testimonials__more, .wealthmgmt-testimonials__more");
    toggles.forEach(initToggle);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
