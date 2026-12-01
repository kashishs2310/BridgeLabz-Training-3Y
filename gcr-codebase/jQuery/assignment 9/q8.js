// Q8 - Dynamic Blog Posts
$(document).ready(function () {
  var counter = 5;   // number of posts already on the page

  // Builds a new post element (jQuery object)
  function createPost(title, extraClass) {
    return $("<article class='post'></article>").addClass(extraClass || "")
      .append($("<h3 class='post-title'></h3>").text(title))
      .append("<p>This post was added dynamically.</p>")
      .append("<button class='small tag-before'>Tag Before Title</button>")
      .append("<button class='small tag-after'>Tag After Title</button>");
  }

  // 1. .append() adds the new post at the END of the list
  $("#addPost").on("click", function () {
    counter++;
    $("#postList").append(createPost("Blog Post #" + counter));
  });

  // 2. .prepend() adds a featured post at the START of the list
  $("#prependPost").on("click", function () {
    counter++;
    $("#postList").prepend(createPost("Featured Post #" + counter + " (Featured)"));
  });

  // 3. Remove the last post
  $("#removeLast").on("click", function () {
    $("#postList .post").last().remove();
  });

  // 4. Tags placed with .before() / .after() relative to the title.
  //    Delegated events (on a parent) also work for posts added later.
  function makeTag() {
    return $("<span class='tag'></span>").text("#" + ($.trim($("#tagInput").val()) || "tag"));
  }
  $("#postList").on("click", ".tag-before", function () {
    $(this).closest(".post").find(".post-title").before(makeTag());
  });
  $("#postList").on("click", ".tag-after", function () {
    $(this).closest(".post").find(".post-title").after(makeTag());
  });

  // 5. Highlight posts whose text contains the keyword (case-insensitive)
  $("#highlightBtn").on("click", function () {
    var keyword = $.trim($("#keyword").val()).toLowerCase();
    $(".post").removeClass("hl");
    if (keyword === "") return;
    $(".post").filter(function () {
      return $(this).text().toLowerCase().indexOf(keyword) !== -1;
    }).addClass("hl");
  });
});