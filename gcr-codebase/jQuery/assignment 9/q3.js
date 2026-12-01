// Q3 - Interactive FAQ
$(document).ready(function () {

  // 1. Click a question -> toggle its answer (the next sibling element)
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle(200);
  });

  // 2. Hover -> change the question colour, restore on mouse leave
  $(".question").hover(
    function () { $(this).css("color", "#d97706"); },
    function () { $(this).css("color", ""); }
  );

  // 3. Double-click -> collapse every answer
  $(".question").on("dblclick", function () {
    $(".answer").slideUp(200);
  });

  // 4. Focus on an answer input -> highlight the parent FAQ item
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").css("background", "#ffe9a8");
  });

  // 5. Blur -> reset the background colour
  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").css("background", "");
  });
});