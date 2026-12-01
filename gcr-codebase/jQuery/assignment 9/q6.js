// Q6 - Event Subscription Panel
$(document).ready(function () {
  var notificationsEnabled = false;

  // 5. Dynamically insert a success message into the DOM, then remove it
  function showMessage(text, type) {
    var $msg = $("<p></p>").addClass("msg " + (type || "success")).text(text);
    $("#messages").append($msg);
    setTimeout(function () {
      $msg.fadeOut(400, function () { $(this).remove(); });
    }, 2500);
  }

  // Click handler used by every topic (existing and newly added)
  function topicClick() {
    if (!notificationsEnabled) {
      showMessage("Subscribe first to enable notifications.", "info");
      return;
    }
    $(this).toggleClass("active");
    var name = $(this).find("span").text();
    showMessage($(this).hasClass("active") ? "Subscribed to " + name : "Unsubscribed from " + name);
  }

  // Attach events to one topic item: .on() for click, and remove using .off()
  function bindTopic($item) {
    $item.on("click", topicClick);                           // 3. attach with .on()
    $item.find(".remove").on("click", function (event) {
      event.stopPropagation();
      $item.off("click");                                    // 4. detach with .off()
      var name = $item.find("span").text();
      $item.fadeOut(300, function () { $item.remove(); });
      showMessage("Removed subscription: " + name);
    });
  }

  bindTopic($(".topic"));   // bind all topics already on the page

  // 1. Subscribe -> enable notifications
  $("#subscribeBtn").on("click", function () {
    notificationsEnabled = true;
    $("#notifStatus").text("Enabled").css("color", "green");
    $("#topicList").removeClass("disabled");
    showMessage("Notifications enabled!");
  });

  // 2. Unsubscribe -> disable notifications
  $("#unsubscribeBtn").on("click", function () {
    notificationsEnabled = false;
    $("#notifStatus").text("Disabled").css("color", "red");
    $("#topicList").addClass("disabled");
    showMessage("Notifications disabled.", "info");
  });

  // 3. Add a new topic dynamically
  $("#addTopic").on("click", function () {
    var name = $.trim($("#newTopic").val());
    if (name === "") { showMessage("Please enter a topic name.", "info"); return; }
    var $item = $("<li class='topic'></li>")
      .append($("<span></span>").text(name))
      .append("<button class='remove'>Remove</button>");
    if (!notificationsEnabled) { /* keeps the list state consistent */ }
    $("#topicList").append($item);
    bindTopic($item);
    $("#newTopic").val("");
    showMessage("Added topic: " + name);
  });
});