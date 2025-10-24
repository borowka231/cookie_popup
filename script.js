document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("popup");
  const akceptPopup = document.getElementById("popup_akcept");
  const closePopup = document.getElementById("popup_closer");

  popup.style.display = "block";

  closePopup.addEventListener("click", function () {
    popup.style.display = "none";
  });

  akceptPopup.addEventListener("click", function () {
    popup.style.display = "none";
  });
});
