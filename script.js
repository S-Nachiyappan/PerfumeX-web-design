$(document).ready(function () {

  // Smooth scroll for navbar links
  $(".nav-link").on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();
      const hash = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(hash).offset().top - 70,
        },
        800
      );
    }
  });

  // Fade-in animation for sections
  function fadeElements() {
    $(".fade").each(function() {
      const top = $(this).offset().top;
      const scroll = $(window).scrollTop();
      const windowHeight = $(window).height();

      if (scroll + windowHeight > top + 100) {
        $(this).addClass("show");
      }
    });
  }

  fadeElements();
  $(window).on("scroll", fadeElements);

  // Button hover scale effect
  $(".btn-outline-dark, .btn-dark").hover(
    function () {
      $(this).css({
        transform: "scale(1.08)",
        transition: "0.3s",
      });
    },
    function () {
      $(this).css({
        transform: "scale(1)",
      });
    }
  );
});
 

