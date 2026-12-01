// Q7 - Search Courses
$(document).ready(function () {

  // Remember each title's original text so highlighting can be reset
  $(".title").each(function () {
    $(this).data("orig", $(this).text());
  });

  // Escape characters that have a special meaning in regular expressions
  function escapeRegex(str) { return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function filterCourses() {
    var term = $.trim($("#search").val());
    var matches = 0;

    $(".course").each(function () {
      var $title = $(this).find(".title");
      var orig = $title.data("orig");
      var isMatch = term === "" || orig.toLowerCase().indexOf(term.toLowerCase()) !== -1;

      // 3. .toggle(true/false) shows matching courses and hides the rest
      $(this).toggle(isMatch);

      if (isMatch) {
        matches++;
        if (term !== "") {
          // 2. Wrap the matched text in a span, then style it with .css()
          var re = new RegExp("(" + escapeRegex(term) + ")", "gi");
          $title.html(orig.replace(re, "<span class='match'>$1</span>"));
          $title.find(".match").css({ "background-color": "yellow", "font-weight": "bold" });
        } else {
          $title.text(orig);   // no search term -> plain text again
        }
      }
    });

    // 4. Show the matched count
    $("#count").text(matches + " course(s) found");
  }

  // 1. Real-time filtering while typing
  $("#search").on("keyup", filterCourses);

  // 5. Clear -> empty the input and show every course again
  $("#clearBtn").on("click", function () {
    $("#search").val("");
    filterCourses();
  });

  filterCourses();   // initial count
});