// Q10 - Registration Form Validation
$(document).ready(function () {
  // Emails that are already registered (used for the uniqueness check)
  var registeredEmails = ["test@example.com", "admin@gla.ac.in", "student@gla.ac.in"];
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 5. Mark a field red (invalid) or green (valid) with .css()
  function setState($field, errorId, message) {
    if (message) {
      $field.css("border", "2px solid red");
      $(errorId).text(message);
      return false;
    }
    $field.css("border", "2px solid green");
    $(errorId).text("");
    return true;
  }

  function validateName() {
    var ok = $.trim($("#name").val()) !== "";                                // 1. not empty
    return setState($("#name"), "#nameError", ok ? "" : "Name is required.");
  }

  function validateEmail() {
    var email = $.trim($("#email").val()).toLowerCase();
    var msg = "";
    if (!emailPattern.test(email)) msg = "Enter a valid email address.";     // 2. format
    else if ($.inArray(email, registeredEmails) !== -1) msg = "This email is already registered."; // 2. uniqueness
    return setState($("#email"), "#emailError", msg);
  }

  function validatePassword() {
    var ok = $("#password").val().length >= 8;                               // 3. min 8 chars
    return setState($("#password"), "#passwordError", ok ? "" : "Password must be at least 8 characters.");
  }

  // Re-validate a field as soon as the user leaves it
  $("#name").on("blur", validateName);
  $("#email").on("blur", validateEmail);
  $("#password").on("blur", validatePassword);

  $("#regForm").on("submit", function (event) {
    event.preventDefault();   // stop the real form submission
    // Run all three checks (no short-circuit) so every invalid field is highlighted
    var results = [validateName(), validateEmail(), validatePassword()];
    var allValid = results.every(function (r) { return r; });

    if (allValid) {
      registeredEmails.push($.trim($("#email").val()).toLowerCase());
      $("#result").text("Registration successful! Welcome, " + $.trim($("#name").val()) + ".");   // 4.
      this.reset();
      $("#regForm input").css("border", "2px solid #ccc");
    } else {
      $("#result").text("");
    }
  });
});