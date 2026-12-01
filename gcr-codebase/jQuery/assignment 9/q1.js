// Q1 - Welcome Page Greeting
$(document).ready(function () {
  var quotes = [
    "Believe you can and you're halfway there.",
    "Success is the sum of small efforts repeated daily.",
    "Dream big. Start small. Act now.",
    "Don't watch the clock; do what it does. Keep going.",
    "Push yourself, because no one else is going to do it for you."
  ];

  // Pick Morning/Afternoon/Evening from the current hour
  function getTimeGreeting() {
    var hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  }

  // 1. Personalized greeting (uses the name typed in the input, default "Guest")
  function showGreeting() {
    var name = $.trim($("#visitorName").val()) || "Guest";
    $("#greeting").text(getTimeGreeting() + ", " + name + "!");
  }

  showGreeting();                              // runs on page load
  $("#visitorName").on("keyup", showGreeting); // updates as the user types

  // 2. Replace the greeting text with a random motivational quote
  $("#changeGreeting").on("click", function () {
    var quote = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text(quote);
  });

  // 3. .toggle() shows the element if hidden, hides it if visible
  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  // 4. Alert showing the current greeting text when it is clicked
  $("#greeting").on("click", function () {
    alert($(this).text());
  });
});