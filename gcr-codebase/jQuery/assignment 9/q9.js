// Q9 - Multi-jQuery Widgets
// jq1 = jQuery 1.12.4, jq2 = jQuery 3.7.1 (separated with jQuery.noConflict(true) in q9.html)

// ---------- Version 1 (jq1): carousel + active widget highlight ----------
jq1(function () {
  var $slides = jq1(".slide");
  var index = 0;
  $slides.eq(index).show();

  function showSlide(i) {
    $slides.eq(index).fadeOut(300, function () {
      index = (i + $slides.length) % $slides.length;
      $slides.eq(index).fadeIn(300);
    });
  }

  jq1("#next").on("click", function () { showSlide(index + 1); });
  jq1("#prev").on("click", function () { showSlide(index - 1); });
  setInterval(function () { showSlide(index + 1); }, 3000);   // automatic rotation

  // 3. Highlight the widget the user clicks on
  jq1(".widget").on("click", function () {
    jq1(".widget").removeClass("active");
    jq1(this).addClass("active");
  });
});

// ---------- Version 2 (jq2): modal popup + tooltips ----------
jq2(function () {
  // Show which jQuery version powers which part (proves both are loaded)
  jq2("#versions").text("Version 1 = jQuery " + jq1.fn.jquery + " | Version 2 = jQuery " + jq2.fn.jquery);

  // 2. Modal for notifications
  jq2("#openModal").on("click", function () { jq2("#modal").fadeIn(200); });
  jq2("#closeModal").on("click", function () { jq2("#modal").fadeOut(200); });
  jq2("#modal").on("click", function (e) {
    if (e.target === this) jq2(this).fadeOut(200);   // click outside the box closes it
  });

  // 4. Tooltips on hover, read from the data-tooltip attribute
  jq2("[data-tooltip]").on("mouseenter", function () {
    var pos = jq2(this).offset();
    jq2("<div class='tip'></div>")
      .text(jq2(this).data("tooltip"))
      .css({ top: pos.top - 32, left: pos.left })
      .appendTo("body");
  }).on("mouseleave", function () {
    jq2(".tip").remove();
  });
});