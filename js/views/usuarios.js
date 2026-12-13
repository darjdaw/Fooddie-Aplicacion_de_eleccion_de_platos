// js/views/usuarios.js - Vista de listado de usuarios (SPA)
// Inyecta el HTML del listado de usuarios y monta su lógica.

import { montar as montarUsuariosLogica, desmontar as desmontarUsuariosLogica } from "../usuarios.js";

let estaMontado = false;

export function init(contenedor) {
  const main = document.createElement("main");
  main.className = "page-main container stack stack--page";

  const section = document.createElement("section");
  section.setAttribute("aria-labelledby", "titulo-usuarios");

  const h1 = document.createElement("h1");
  h1.id = "titulo-usuarios";
  h1.className = "section__title section__title--left";
  h1.textContent = "Usuarios";

  const estado = document.createElement("p");
  estado.id = "estado-lista";
  estado.className = "status";
  estado.setAttribute("role", "status");
  estado.setAttribute("aria-live", "polite");

  const divUserGrid = document.createElement("div");
  divUserGrid.className = "user-grid";

  const ulLista = document.createElement("ul");
  ulLista.id = "lista-usuarios";
  ulLista.className = "grid user-grid__list";

  const btnRegistrar = document.createElement("a");
  btnRegistrar.href = "/registro";
  btnRegistrar.className = "button button--primary";
  btnRegistrar.textContent = "Registrar nuevo usuario";

  divUserGrid.appendChild(ulLista);
  divUserGrid.appendChild(btnRegistrar);

  section.appendChild(h1);
  section.appendChild(estado);
  section.appendChild(divUserGrid);

  main.appendChild(section);
  contenedor.appendChild(main);

  // ---------- Montar lógica ----------
  montarUsuariosLogica(contenedor);
  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarUsuariosLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
