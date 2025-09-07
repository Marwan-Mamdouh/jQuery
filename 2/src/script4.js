$(function () {
  $("#rabbit")
    .css({
      position: "absolute",
      left: "80%",
    })
    .draggable();

  $("#rib").on("mouseenter", function () {
    $(this).effect("shake", { times: 3 }, 2000);
  });

  $("#hole").droppable({
    accept: "#rabbit",
    drop(event, ui) {
      ui.draggable.animate(
        {
          opacity: 0,
          width: 0,
          height: 0,
        },
        2000,
        function () {
          $(this).hide();
        }
      );
    },
  });
});
