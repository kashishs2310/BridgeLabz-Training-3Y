// Q2 - Product Highlight
$(document).ready(function () {

  // 4. Attribute selector: only products that HAVE a data-discount attribute
  $(".product[data-discount]").addClass("discounted");

  // 1 + 5. Click a product: highlight it, or alert if it is out of stock
  $(".product").on("click", function () {
    // .attr() reads the data-stock attribute ("0" means out of stock)
    if ($(this).attr("data-stock") === "0") {
      alert($(this).find("h3").text() + " is out of stock!");
      return;
    }
    $(".product").removeClass("highlight");   // only one highlighted at a time
    $(this).addClass("highlight");
  });

  // 2. Hover: slide the extra details down/up
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // 3. Favorite icon toggles the "selected" class
  $(".fav").on("click", function (event) {
    event.stopPropagation(); // do not trigger the product's own click handler
    $(this).toggleClass("selected");
  });
});