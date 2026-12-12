import { alternarMenu, pintarSesion } from "./ui.js";
import { leerSesion, borrarSesion } from "./sesion.js";
import { iniciarTema } from "./tema.js";

const botonMenu = document.querySelector(".icon-button--menu");
const menu = document.getElementById("menu-hamburguesa");

if (botonMenu !== null && menu !== null) {
   botonMenu.addEventListener("click", () => alternarMenu(botonMenu, menu));
}

function actualizarCabecera() {
   pintarSesion(leerSesion());
}

document.addEventListener("click", (evento) => {
   if (evento.target.id === "btn-cerrar-sesion") {
      borrarSesion();
      actualizarCabecera();
      document.dispatchEvent(new CustomEvent("sesion-cambiada"));
   }
});

actualizarCabecera();
iniciarTema();
