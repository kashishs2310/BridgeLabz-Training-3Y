// Q5 - Team Members Directory
$(document).ready(function () {

  // 1. Click a manager -> highlight all direct reports (matching data-manager)
  $(".manager").on("click", function () {
    var id = $(this).data("id");
    $(".employee").removeClass("report");
    $(".employee[data-manager='" + id + "']").addClass("report");
  });

  // 2. Hover on a name -> .next() is the contact <span> right after it
  $(".emp-name").hover(
    function () { $(this).next().stop(true, true).fadeIn(150); },
    function () { $(this).next().stop(true, true).fadeOut(150); }
  );

  // 3. Click a department -> .children() gives every <li> directly inside the list
  $(".dept-title").on("click", function () {
    $(".members li").css("background-color", "");   // reset all departments
    $(this).siblings(".members").children().css("background-color", "#bfdbfe");
  });

  // 4. Random employee -> highlight that employee's siblings (same list)
  $("#randomBtn").on("click", function () {
    $(".sibling").removeClass("sibling");
    var $all = $(".employee");
    var $random = $all.eq(Math.floor(Math.random() * $all.length));
    $random.siblings().addClass("sibling");
    alert("Random employee: " + $random.find(".emp-name").text());
  });

  // 5. Collapse/expand: .parent() = department section, .find() = its member list
  $(".toggle-team").on("click", function () {
    $(this).parent().find(".members").slideToggle(250);
  });
});