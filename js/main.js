import { alternarMenu, pintarSesion } from "./ui.js";
import { leerSesion, borrarSesion } from "./sesion.js";
import { iniciarTema } from "./tema.js";

const botonMenu = document.querySelector(".icon-button--menu");
const menu = document.getElementById("menu-hamburguesa");

if (botonMenu !== null && menu !== null) {
   botonMenu.addEventListener("click", () => alternarMenu(botonMenu, menu));
}

// Lupa de la cabecera (solo se ve en móvil): abre y cierra el buscador
const botonBuscar = document.querySelector(".header__search-toggle");

if (botonBuscar !== null) {
   botonBuscar.addEventListener("click", () => {
      const abierto = botonBuscar.getAttribute("aria-expanded") === "true";
      botonBuscar.setAttribute("aria-expanded", String(!abierto));
      botonBuscar.setAttribute("aria-label", abierto ? "Mostrar el buscador" : "Ocultar el buscador");

      if (!abierto) {
         document.getElementById(botonBuscar.getAttribute("aria-controls")).querySelector("input").focus();
      }
   });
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
