(function ($) {
  "use strict";

  /* ========================================================================= */
  /*	Page Preloader
    /* ========================================================================= */

  $(window).on("load", function () {
    console.log("23");
    $("#preloader").fadeOut("slow", function () {
      $(this).remove();
    });
  });

  /* ========================================================================= */
  /*	Portfolio Filtering Hook
    /* =========================================================================  */

  $(document).ready(function () {
    var containerEl = document.querySelector(".filter-container");
    var filterizd;
    if (containerEl) {
      filterizd = $(".filter-container").filterizr({});
    }
    //Active changer
    $(".portfolio-filter button").on("click", function () {
      $(".portfolio-filter button").removeClass("active");
      $(this).addClass("active");
    });

    var $elem = $("#masonry");
    $elem.imagesLoaded(function () {
      $elem.masonry({
        itemSelector: ".grid-item",
        percentPosition: true,
      });
      console.log("asA");
    });
  });
})(jQuery);
