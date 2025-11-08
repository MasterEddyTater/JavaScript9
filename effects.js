$(document).ready(function () {
    $("#newsSignup").hide();
    $("#signuplink").click(function(evt) {
      if ($("#openclose").text() == "+") { // doing: if ($("#openclose")text("+")) doesn't change it back to +
        $("#openclose").text("-");
      } else {
        $("#openclose").text("+");
      }
        evt.preventDefault();
        $("#newsSignup").slideToggle();
    });
    $("#slogan").hover(function () {
      $(this).fadeOut("normal", "linear", function() {
        $(this).text("Picked Just for You");
        $(this).fadeIn("slow", "swing");
      });
    },
    function () {
      $(this).fadeOut("fast", "linear", function() {
        $(this).text("The Power of Flowers");
        $(this).fadeIn("slow", "swing");
      });
    }
  );
  $("#rose").animate({right: "100px", opacity:1}, 2500, "swing");
  $("#newsSignup").submit(function() {
    alert("Thank you for registering");
    $(this).hide();
    $("#openclose").text("+"); // It annoyed me that submitting didn't change it back to + so this line is just for that
    $("#signuplink").fadeTo("normal", .30, "swing");
    return false;
  });
});