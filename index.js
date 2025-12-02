const menuBurger = document.querySelector(".fa-solid");
const menu = document.querySelector(".menu__items");


menuBurger.addEventListener("click", () => {
   menu.classList.toggle("active");
});

