import { initRouter } from "./router.js";
import { alternarMenu, pintarSesion } from "./ui.js";
import { leerSesion, borrarSesion } from "./sesion.js";
import { iniciarTema } from "./tema.js";

// ---------- Inicializar enrutador de la SPA ----------
initRouter();

// ---------- Cabecera: menú hamburguesa ----------
const botonMenu = document.querySelector(".icon-button--menu");
const menu = document.getElementById("menu-hamburguesa");

if (botonMenu !== null && menu !== null) {
  botonMenu.addEventListener("click", () => alternarMenu(botonMenu, menu));

  // Cerrar el menú al hacer clic fuera de él
  document.addEventListener("click", (evento) => {
    const menuAbierto = !menu.hidden;
    if (menuAbierto && !menu.contains(evento.target) && !botonMenu.contains(evento.target)) {
      alternarMenu(botonMenu, menu);
    }
  });
}

// ---------- Cabecera: lupa del buscador (solo móvil) ----------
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

// ---------- Cabecera: cerrar sesión ----------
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

// ---------- Tema ----------
iniciarTema();

// ---------- Sesión inicial ----------
actualizarCabecera();
