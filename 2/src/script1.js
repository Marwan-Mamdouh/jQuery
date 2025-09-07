$(function () {
  $("img")
    .css({
      position: "absolute",
    })
    .on("click", function () {
      $(this).animate(
        {
          left: `${window.innerWidth - 200}px`,
        },
        4000
      );
    });
});
