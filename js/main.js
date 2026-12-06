import { alternarMenu } from "./ui.js";

const botonMenu = document.querySelector(".burger-btn");
const menu = document.getElementById("menu-hamburguesa");

if (botonMenu !== null && menu !== null) {
   botonMenu.addEventListener("click", () => alternarMenu(botonMenu, menu));
}
