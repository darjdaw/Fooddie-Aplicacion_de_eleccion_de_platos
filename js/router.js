// js/router.js - Enrutador de una sola página para Fooddie.
// Maneja la History API, intercepta enlaces internos y cambia de vista
// sin recargar la página. Las vistas que requieren sesión redirigen a /login.

import { pintarSesion } from "./ui.js";
import { leerSesion } from "./sesion.js";

import { init as initHome, destroy as destroyHome } from "./views/home.js";
import { init as initLogin, destroy as destroyLogin } from "./views/login.js";
import { init as initRegistro, destroy as destroyRegistro } from "./views/registro.js";
import { init as initPedido, destroy as destroyPedido } from "./views/pedido.js";
import { init as initSorteo, destroy as destroySorteo } from "./views/sorteo.js";
import { init as initUsuarios, destroy as destroyUsuarios } from "./views/usuarios.js";
import { init as initMensajes, destroy as destroyMensajes } from "./views/mensajes.js";
import { init as initContacto, destroy as destroyContacto } from "./views/contacto.js";
import { init as initColecciones, destroy as destroyColecciones } from "./views/colecciones.js";

const contenedor = document.getElementById("app");

const RUTAS = {
  "/": {
    init: initHome,
    destroy: destroyHome,
    requiereSesion: false,
    titulo: "Fooddie"
  },
  "/login": {
    init: initLogin,
    destroy: destroyLogin,
    requiereSesion: false,
    titulo: "Iniciar sesión - Fooddie"
  },
  "/registro": {
    init: initRegistro,
    destroy: destroyRegistro,
    requiereSesion: false,
    titulo: "Crear cuenta - Fooddie"
  },
  "/pedido": {
    init: initPedido,
    destroy: destroyPedido,
    requiereSesion: true,
    titulo: "Organizar pedido - Fooddie"
  },
  "/sorteo": {
    init: initSorteo,
    destroy: destroySorteo,
    requiereSesion: true,
    titulo: "Decidir comida - Fooddie"
  },
  "/usuarios": {
    init: initUsuarios,
    destroy: destroyUsuarios,
    requiereSesion: true,
    titulo: "Usuarios - Fooddie"
  },
  "/mensajes": {
    init: initMensajes,
    destroy: destroyMensajes,
    requiereSesion: true,
    titulo: "Mensajes enviados - Fooddie"
  },
  "/contacto": {
    init: initContacto,
    destroy: destroyContacto,
    requiereSesion: true,
    titulo: "Contacto - Fooddie"
  },
  "/colecciones": {
    init: initColecciones,
    destroy: destroyColecciones,
    requiereSesion: false,
    titulo: "Mis colecciones - Fooddie"
  }
};

let vistaActual = null;

function rutaValida(pathname) {
  return RUTAS[pathname] !== undefined;
}

function redirigirLogin() {
  // Guardar la ruta de origen para volver tras el login exitoso
  sessionStorage.setItem("fooddie-ruta-origen", window.location.pathname);
  history.pushState(null, "", "/login");
  render("/login");
}

function actualizarMenuActivo(pathname) {
  const enlaces = document.querySelectorAll(".menu__link");
  enlaces.forEach((enlace) => {
    const href = enlace.getAttribute("href");
    if (href === pathname) {
      enlace.setAttribute("aria-current", "page");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });
}

async function render(pathname) {
  if (!rutaValida(pathname)) {
    history.pushState(null, "", "/");
    pathname = "/";
  }

  const ruta = RUTAS[pathname];

  // Si requiere sesión y no hay, redirigir al login
  if (ruta.requiereSesion && leerSesion() === null) {
    redirigirLogin();
    return;
  }

  // Destruir vista anterior
  if (vistaActual && vistaActual.destroy) {
    vistaActual.destroy(contenedor);
  }

  // Vaciar contenedor
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }

  // Extraer query params y pasarlos a la vista
  const parametros = new URLSearchParams(window.location.search);
  await ruta.init(contenedor, parametros);
  vistaActual = ruta;

  // Actualizar título
  document.title = ruta.titulo;

  // Pintar sesión en cabecera (header es fijo en el shell)
  pintarSesion(leerSesion());

  // Marcar el enlace activo del menú hamburguesa
  actualizarMenuActivo(pathname);
}

function manejarClicEnlace(evento) {
  const enlace = evento.target.closest("a");
  if (!enlace) {
    return;
  }

  const href = enlace.getAttribute("href");
  if (!href) {
    return;
  }

  // Ignorar enlaces externos, anclas, mailto, tel, etc.
  if (
    href.startsWith("http") ||
    href.startsWith("https") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return;
  }

  const url = new URL(href, window.location.origin);
  const pathname = url.pathname;

  evento.preventDefault();
  history.pushState(null, "", pathname);
  render(pathname);
}

export { render };

export function obtenerRutaOrigen() {
  const ruta = sessionStorage.getItem("fooddie-ruta-origen");
  sessionStorage.removeItem("fooddie-ruta-origen");
  return ruta || "/";
}

export function navegar(ruta) {
  history.pushState(null, "", ruta);
  render(ruta);
}

export function initRouter() {
  // Interceptar clics en enlaces internos
  document.addEventListener("click", manejarClicEnlace);

  // Escuchar botón atrás / adelante del navegador
  window.addEventListener("popstate", () => {
    render(window.location.pathname);
  });

  // Renderizar la ruta inicial
  render(window.location.pathname);
}
