// js/views/mensajes.js - Vista de mensajes enviados (SPA)
// Inyecta el HTML del listado de mensajes y monta su lógica.

import { montar as montarMensajesLogica, desmontar as desmontarMensajesLogica } from "../mensajes.js";

let estaMontado = false;

export function init(contenedor) {
  const main = document.createElement("main");
  main.className = "page-main container stack stack--page";

  const h1 = document.createElement("h1");
  h1.className = "section__title section__title--left";
  h1.textContent = "Mensajes enviados";

  const pEnlace = document.createElement("p");
  const enlaceContacto = document.createElement("a");
  enlaceContacto.href = "/contacto";
  enlaceContacto.textContent = "Enviar un mensaje nuevo";
  pEnlace.appendChild(enlaceContacto);

  const estado = document.createElement("p");
  estado.id = "estado-lista";
  estado.setAttribute("role", "status");
  estado.setAttribute("aria-live", "polite");

  const ulLista = document.createElement("ul");
  ulLista.id = "lista-mensajes";

  main.appendChild(h1);
  main.appendChild(pEnlace);
  main.appendChild(estado);
  main.appendChild(ulLista);

  contenedor.appendChild(main);

  // ---------- Montar lógica ----------
  montarMensajesLogica(contenedor);
  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarMensajesLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
