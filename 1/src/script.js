$(function () {
  const $about = $(".About");
  const $gallery = $(".Gallery");
  const $services = $(".Services");
  const $complain = $(".Complain");
  const $userData = $(".userData");

  let $username;
  let $email;
  let $phone;
  let $textArea;

  $("section").css({
    margin: "0 auto",
    width: "815px",
  });

  $(":button").css({
    width: "200px",
    height: "100px",
    color: "white",
    "font-size": "20pt",
    "background-color": "brown",
  });

  $(".centerdInput").css({
    // position: absolute,
    "text-align": "center",
    margin: "0 auto",
    padding: "10px",
    width: "250px",
  });

  $("p").css({
    "text-align": "center",
  });

  $('[value="About"]').on("click", function () {
    hideAll();
    $about
      .css({
        margin: "0 auto",
        width: "400px",
        "text-align": "center",
        border: "5px solid black",
      })
      .show();
  });

  $('[value="Gallery"]').on("click", function () {
    hideAll();

    $(".Gallery").css({
      // position: "absolute",
      margin: "0 auto",
      width: "500px",
      // border: "5px solid black",
    });

    $(".main-img").css({
      position: "relative",
      margin: "0 auto",
      left: "10%",
      width: "400px",
    });

    $('[alt="right-btn"]').css({
      position: "absolute",
      top: "50%",
      left: "67%",
      width: "3%",
    });

    $('[alt="left-btn"]').css({
      position: "absolute",
      top: "50%",
      left: "30%",
      width: "3%",
    });
    const images = [
      "./assets/images/1.jpg",
      "./assets/images/2.jpg",
      "./assets/images/3.jpg",
      "./assets/images/4.jpg",
      "./assets/images/5.jpg",
      "./assets/images/6.jpg",
      "./assets/images/7.jpg",
      "./assets/images/8.jpg",
    ];
    let index = 0;
    const $img = $(".main-img");

    $('[alt="right-btn"]').on("click", function () {
      if (index < 7) {
        index++;
      } else {
        index = 0;
      }
      $img.attr("src", images[index]);
    });

    $('[alt="left-btn"]').on("click", function () {
      if (index > 0) {
        index--;
      } else {
        index = 7;
      }
      $img.attr("src", images[index]);
    });

    $(".Gallery")
      .css({
        margin: "0 auto",
      })
      .show();
  });

  $('[value="Services"]').on("click", function () {
    hideAll();
    $services
      .css({
        margin: "0 auto",
      })
      .show();
    $(".slides")
      .css({
        margin: "0 790px",
        width: "100px",
        color: "white",
        "font-size": "20pt",
        "background-color": "brown",
      })
      .slideToggle()
      .show();
  });

  $('[value="Complain"]').on("click", function () {
    hideAll();

    $complain
      .css({
        margin: "0 auto",
        border: "5px solid black",
        width: "350px",
      })
      .show();

    $("#send-btn")
      .css({
        width: "100px",
        height: "50px",
      })
      .on("click", function () {
        hideAll();

        $username = $("#username").val();
        $email = $("#email").val();
        $phone = $("#phone").val();
        $textArea = $("#complain").val();

        $(".username").text(`your username is: ${$username}`);
        $(".email").text(`your email is: ${$email}`);
        $(".phone").text(`your phone is: ${$phone}`);
        $(".complain").text(`your complain is: ${$textArea}`);

        $(".back-btn")
          .css({
            height: "30%",
            width: "20%",
            "font-size": "10pt",
          })
          .on("click", function () {
            $userData.hide();
            $complain.show();
          });

        $userData
          .css({
            margin: "0 auto",
            border: "5px solid black",
            width: "350px",
          })
          .show();
      });
  });
  function hideAll() {
    $about.hide();
    $gallery.hide();
    $services.hide();
    $complain.hide();
    $userData.hide();
  }
});
