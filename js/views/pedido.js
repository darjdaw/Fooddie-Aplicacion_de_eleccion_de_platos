// js/views/pedido.js - Vista de organizar pedido (SPA)
// Inyecta el HTML del layout de pedido y monta su lógica.

import { montar as montarPedidoLogica, desmontar as desmontarPedidoLogica } from "../pedido.js";
import { montar as montarComensalesLogica, desmontar as desmontarComensalesLogica } from "../comensales.js";

let estaMontado = false;

export function init(contenedor) {
  const orderLayout = document.createElement("div");
  orderLayout.className = "order-layout";

  // ---------- Sección principal: Platos ----------
  const seccionPrincipal = document.createElement("section");
  seccionPrincipal.className = "section order-layout__main";
  seccionPrincipal.setAttribute("aria-labelledby", "titulo-platos");

  const headerSeccion = document.createElement("div");
  headerSeccion.className = "section__header";

  const h1 = document.createElement("h1");
  h1.id = "titulo-platos";
  h1.className = "section__title section__title--left";
  h1.textContent = "Platos";

  const btnAyuda = document.createElement("button");
  btnAyuda.type = "button";
  btnAyuda.className = "button button--secondary";
  btnAyuda.id = "btn-ayuda";
  btnAyuda.textContent = "Ayuda";

  headerSeccion.appendChild(h1);
  headerSeccion.appendChild(btnAyuda);

  const panelAyuda = document.createElement("pre");
  panelAyuda.id = "panel-ayuda";
  panelAyuda.className = "help-panel";
  panelAyuda.hidden = true;

  const estadoPedido = document.createElement("p");
  estadoPedido.id = "estado-pedido";
  estadoPedido.className = "status";
  estadoPedido.setAttribute("role", "status");
  estadoPedido.setAttribute("aria-live", "polite");

  const listadoComandas = document.createElement("div");
  listadoComandas.id = "listado-comandas";
  listadoComandas.className = "order-grid";

  const btnAnadirPlato = document.createElement("button");
  btnAnadirPlato.type = "button";
  btnAnadirPlato.className = "add-button add-button--large";
  btnAnadirPlato.id = "btn-anadir-plato";
  btnAnadirPlato.setAttribute("aria-label", "Añadir plato");
  btnAnadirPlato.setAttribute("aria-controls", "selector-platos");

  const iconoAnadirPlato = document.createElement("img");
  iconoAnadirPlato.src = "img/btn-add.svg";
  iconoAnadirPlato.alt = "";
  iconoAnadirPlato.className = "add-button__icon";
  btnAnadirPlato.appendChild(iconoAnadirPlato);

  const filterBar = document.createElement("div");
  filterBar.className = "filter-bar";
  filterBar.setAttribute("role", "search");

  // Campo buscador
  const fieldBuscador = document.createElement("div");
  fieldBuscador.className = "field";
  const labelBuscador = document.createElement("label");
  labelBuscador.for = "buscador-platos";
  labelBuscador.className = "field__label";
  labelBuscador.textContent = "Buscar plato";
  const inputBuscador = document.createElement("input");
  inputBuscador.type = "search";
  inputBuscador.id = "buscador-platos";
  inputBuscador.className = "field__input";
  inputBuscador.placeholder = "Nombre, sitio, etiqueta...";
  fieldBuscador.appendChild(labelBuscador);
  fieldBuscador.appendChild(inputBuscador);

  // Campo tipo
  const fieldTipo = document.createElement("div");
  fieldTipo.className = "field";
  const labelTipo = document.createElement("label");
  labelTipo.for = "filtro-tipo";
  labelTipo.className = "field__label";
  labelTipo.textContent = "Tipo";
  const selectTipo = document.createElement("select");
  selectTipo.id = "filtro-tipo";
  selectTipo.className = "field__input";
  const optionTipo = document.createElement("option");
  optionTipo.value = "";
  optionTipo.textContent = "Todos los tipos";
  selectTipo.appendChild(optionTipo);
  fieldTipo.appendChild(labelTipo);
  fieldTipo.appendChild(selectTipo);

  // Campo orden
  const fieldOrden = document.createElement("div");
  fieldOrden.className = "field";
  const labelOrden = document.createElement("label");
  labelOrden.for = "orden-platos";
  labelOrden.className = "field__label";
  labelOrden.textContent = "Ordenar por";
  const selectOrden = document.createElement("select");
  selectOrden.id = "orden-platos";
  selectOrden.className = "field__input";
  const optionDesordenar = document.createElement("option");
  optionDesordenar.value = "";
  optionDesordenar.textContent = "Desordenar";
  const optionPrecioAsc = document.createElement("option");
  optionPrecioAsc.value = "precio|asc";
  optionPrecioAsc.textContent = "Precio: de menor a mayor";
  const optionPrecioDesc = document.createElement("option");
  optionPrecioDesc.value = "precio|desc";
  optionPrecioDesc.textContent = "Precio: de mayor a menor";
  const optionNombreAsc = document.createElement("option");
  optionNombreAsc.value = "nombre|asc";
  optionNombreAsc.textContent = "Nombre: A-Z";
  selectOrden.appendChild(optionDesordenar);
  selectOrden.appendChild(optionPrecioAsc);
  selectOrden.appendChild(optionPrecioDesc);
  selectOrden.appendChild(optionNombreAsc);
  fieldOrden.appendChild(labelOrden);
  fieldOrden.appendChild(selectOrden);

  filterBar.appendChild(fieldBuscador);
  filterBar.appendChild(fieldTipo);
  filterBar.appendChild(fieldOrden);

  const selectorPlatos = document.createElement("div");
  selectorPlatos.id = "selector-platos";
  selectorPlatos.className = "dish-selector";

  seccionPrincipal.appendChild(headerSeccion);
  seccionPrincipal.appendChild(panelAyuda);
  seccionPrincipal.appendChild(estadoPedido);
  seccionPrincipal.appendChild(listadoComandas);
  seccionPrincipal.appendChild(btnAnadirPlato);
  seccionPrincipal.appendChild(filterBar);
  seccionPrincipal.appendChild(selectorPlatos);

  orderLayout.appendChild(seccionPrincipal);

  // ---------- Aside: Comensales ----------
  const asideComensales = document.createElement("aside");
  asideComensales.className = "section order-layout__aside";
  asideComensales.setAttribute("aria-labelledby", "titulo-comensales");

  const h2Comensales = document.createElement("h2");
  h2Comensales.id = "titulo-comensales";
  h2Comensales.className = "section__title section__title--left section__title--small";
  h2Comensales.textContent = "Comensales";

  const divDiners = document.createElement("div");
  divDiners.className = "diners";
  divDiners.setAttribute("data-lista", "pedido");

  const divGrupo = document.createElement("div");
  divGrupo.className = "diner diner--group";
  const divGrupoData = document.createElement("div");
  divGrupoData.className = "diner__data";
  const h3Grupo = document.createElement("h3");
  h3Grupo.className = "diner__name";
  h3Grupo.textContent = "Grupo";
  const ulResumenGrupo = document.createElement("ul");
  ulResumenGrupo.id = "resumen-grupo";
  ulResumenGrupo.className = "diner__lines";
  divGrupoData.appendChild(h3Grupo);
  divGrupoData.appendChild(ulResumenGrupo);
  divGrupo.appendChild(divGrupoData);

  const estadoComensales = document.createElement("p");
  estadoComensales.id = "estado-comensales";
  estadoComensales.className = "status";
  estadoComensales.setAttribute("role", "status");
  estadoComensales.setAttribute("aria-live", "polite");

  const ulListadoComensales = document.createElement("ul");
  ulListadoComensales.id = "listado-comensales";
  ulListadoComensales.className = "diners__list";

  const btnAnadirComensal = document.createElement("button");
  btnAnadirComensal.type = "button";
  btnAnadirComensal.className = "add-button add-button--small";
  btnAnadirComensal.id = "btn-anadir-comensal";
  btnAnadirComensal.setAttribute("aria-label", "Añadir comensal");
  btnAnadirComensal.setAttribute("aria-controls", "selector-comensales");
  btnAnadirComensal.setAttribute("aria-expanded", "false");

  const iconoAnadirComensal = document.createElement("img");
  iconoAnadirComensal.src = "img/btn-add.svg";
  iconoAnadirComensal.alt = "";
  iconoAnadirComensal.className = "add-button__icon";
  btnAnadirComensal.appendChild(iconoAnadirComensal);

  const selectorComensales = document.createElement("div");
  selectorComensales.id = "selector-comensales";
  selectorComensales.className = "diner-picker";

  const pCodigoGrupo = document.createElement("p");
  pCodigoGrupo.className = "diners__code";
  pCodigoGrupo.innerHTML = "Código grupo: <strong>asd123?!</strong>";

  divDiners.appendChild(divGrupo);
  divDiners.appendChild(estadoComensales);
  divDiners.appendChild(ulListadoComensales);
  divDiners.appendChild(btnAnadirComensal);
  divDiners.appendChild(selectorComensales);
  divDiners.appendChild(pCodigoGrupo);

  asideComensales.appendChild(h2Comensales);
  asideComensales.appendChild(divDiners);

  orderLayout.appendChild(asideComensales);

  contenedor.appendChild(orderLayout);

  // ---------- Montar lógica ----------
  montarPedidoLogica(contenedor);
  montarComensalesLogica(contenedor);
  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarPedidoLogica();
    desmontarComensalesLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
