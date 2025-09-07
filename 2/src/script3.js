$(function () {
  const $image = $("img");
  $image.css({
    top: "0",
    left: "0",
    position: "absolute",
    transition: "transform 2s",
  });

  $(this).on("click", function () {
    $image.animate({ top: "50%", left: "40%" }, 2000).css({
      transform: "scale(2) rotate(360deg)",
    });
  });
});
