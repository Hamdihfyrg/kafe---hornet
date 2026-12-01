// Hämta menyknappen
const menuButton = document.querySelector(".menu-button");

//Hämta menyn
const menu = document.querySelector("nav");

//När man klickar på kanppen visas eller döljer menyn
menuButton.addEventListener("click", function () {
  menu.classList.toggle("show");
});
