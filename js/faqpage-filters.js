(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var filters = document.querySelectorAll(".faqpage-list__filter");
    var items = document.querySelectorAll(".faqpage-list .faq__item, .faq .faq__item");

    function applyCategory(targetCategory) {
      if (!targetCategory) return;
      var cleanTarget = targetCategory.toLowerCase().trim().replace(/[^a-z0-9]/g, "");

      var matchedFilter = null;
      filters.forEach(function (filter) {
        var cat = (filter.getAttribute("data-category") || filter.textContent.trim().toLowerCase()).replace(/[^a-z0-9]/g, "");
        if (cat === cleanTarget || cat.indexOf(cleanTarget) !== -1 || cleanTarget.indexOf(cat) !== -1) {
          matchedFilter = filter;
        }
      });

      if (matchedFilter) {
        filters.forEach(function (other) {
          other.classList.remove("is-active");
          other.setAttribute("aria-selected", "false");
        });
        matchedFilter.classList.add("is-active");
        matchedFilter.setAttribute("aria-selected", "true");

        var selectedCat = (matchedFilter.getAttribute("data-category") || matchedFilter.textContent.trim().toLowerCase()).replace(/[^a-z0-9]/g, "");

        items.forEach(function (item) {
          var itemCat = (item.getAttribute("data-category") || "").toLowerCase().replace(/[^a-z0-9]/g, "");
          if (selectedCat === "all" || selectedCat === "" || itemCat === selectedCat || itemCat.indexOf(selectedCat) !== -1 || selectedCat.indexOf(itemCat) !== -1) {
            item.style.display = "";
          } else {
            item.style.display = "none";
          }
        });
      }
    }

    filters.forEach(function (filter) {
      filter.addEventListener("click", function () {
        var category = filter.getAttribute("data-category") || filter.textContent.trim().toLowerCase();
        applyCategory(category);
      });
    });

    // Check URL parameter e.g. ?category=equity or hash #equity
    var urlParams = new URLSearchParams(window.location.search);
    var paramCat = urlParams.get("category");
    var hashCat = window.location.hash ? window.location.hash.substring(1) : "";
    var initialCategory = paramCat || hashCat;

    if (initialCategory) {
      applyCategory(initialCategory);
      // Cleanly replace URL in address bar to /faqs (avoiding extra parameter URLs)
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
  });
})();
