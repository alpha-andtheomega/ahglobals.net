(function ($) {
  "use strict";

  /* ========================================================================= */
  /*	Page Preloader
    /* ========================================================================= */

  $(window).on("load", function () {
    $("#preloader").fadeOut("slow", function () {
      $(this).remove();
    });
  });

  /* ========================================================================= */
  /*	Portfolio Filtering Hook
    /* =========================================================================  */
  $(".play-icon i").click(function () {
    var video =
      '<iframe allowfullscreen src="' +
      $(this).attr("data-video") +
      '"></iframe>';
    $(this).replaceWith(video);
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

    // with jQuery
    var $elem = $("#masonry");

    // initialize Masonry after all images have loaded
    $elem.imagesLoaded(function () {
      $elem.masonry({
        itemSelector: ".grid-item",
        percentPosition: true,
      });

      $elem.masonry("once", "layoutComplete", function () {
        console.log("layout is complete, just once");
        window.location.reload();
      });
    });
  });
})(jQuery);
