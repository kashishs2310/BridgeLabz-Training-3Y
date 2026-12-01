// Q4 - Special Offer Banner
$(document).ready(function () {

  // Helper: the banner currently chosen in the dropdown
  function selectedBanner() { return $($("#bannerSelect").val()); }

  $("#hideBtn").on("click", function () { selectedBanner().hide(); });             // 1
  $("#showBtn").on("click", function () { selectedBanner().show(); });             // 2
  $("#slideUpBtn").on("click", function () { selectedBanner().slideUp(400); });    // 3
  $("#slideDownBtn").on("click", function () { selectedBanner().slideDown(400); });
  $("#fadeOutBtn").on("click", function () { selectedBanner().fadeOut(600); });    // 4
  $("#fadeInBtn").on("click", function () { selectedBanner().fadeIn(600); });

  // 5. Auto-rotate: fade the current slide out, then fade the next one in
  var $slides = $("#rotator .slide");
  var current = 0;
  $slides.eq(current).show();

  setInterval(function () {
    var next = (current + 1) % $slides.length;
    $slides.eq(current).fadeOut(500, function () {   // callback runs after fade-out
      $slides.eq(next).fadeIn(500);
    });
    current = next;
  }, 5000);
});