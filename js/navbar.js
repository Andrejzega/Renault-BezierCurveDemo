const alertBox = Swal.mixin({
  background: "#111111",
  color: "#f4f4f2",
  iconColor: "#c6c9cc",
  buttonsStyling: false,
  customClass: {
    popup: "alert",
    confirmButton: "alert-button",
  },
});

document.getElementById("search-button").addEventListener("click", function () {
  alertBox.fire({
    icon: "info",
    title: "Search",
    text: "Search is only an example on this page.",
    confirmButtonText: "OK",
  });
});

document.getElementById("menu-button").addEventListener("click", function () {
  alertBox.fire({
    icon: "info",
    title: "Menu",
    text: "The menu is only an example on this page.",
    confirmButtonText: "OK",
  });
});
