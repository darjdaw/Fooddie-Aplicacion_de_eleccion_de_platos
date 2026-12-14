// js/views/contacto.js - Vista de formulario de contacto (SPA)
// Inyecta el HTML del formulario de contacto y monta su lógica.

import { montar as montarContactoLogica, desmontar as desmontarContactoLogica } from "../contacto.js";

let estaMontado = false;

export function init(contenedor) {
  const main = document.createElement("main");
  main.className = "page-main container stack stack--page";

  const h1 = document.createElement("h1");
  h1.className = "section__title section__title--left";
  h1.textContent = "Contacto";

  const formulario = document.createElement("form");
  formulario.id = "form-contacto";
  formulario.setAttribute("novalidate", "");

  // Campo nombre
  const fieldNombre = document.createElement("div");
  fieldNombre.className = "field";

  const labelNombre = document.createElement("label");
  labelNombre.for = "nombre";
  labelNombre.textContent = "Nombre";

  const inputNombre = document.createElement("input");
  inputNombre.type = "text";
  inputNombre.id = "nombre";
  inputNombre.name = "nombre";
  inputNombre.required = true;
  inputNombre.maxLength = 50;
  inputNombre.autocomplete = "name";
  inputNombre.setAttribute("aria-describedby", "error-nombre");

  const errorNombre = document.createElement("span");
  errorNombre.id = "error-nombre";
  errorNombre.className = "form__error";

  fieldNombre.appendChild(labelNombre);
  fieldNombre.appendChild(inputNombre);
  fieldNombre.appendChild(errorNombre);

  // Campo email
  const fieldEmail = document.createElement("div");
  fieldEmail.className = "field";

  const labelEmail = document.createElement("label");
  labelEmail.for = "email";
  labelEmail.textContent = "Correo electrónico";

  const inputEmail = document.createElement("input");
  inputEmail.type = "email";
  inputEmail.id = "email";
  inputEmail.name = "email";
  inputEmail.required = true;
  inputEmail.maxLength = 100;
  inputEmail.autocomplete = "email";
  inputEmail.setAttribute("aria-describedby", "error-email");

  const errorEmail = document.createElement("span");
  errorEmail.id = "error-email";
  errorEmail.className = "form__error";

  fieldEmail.appendChild(labelEmail);
  fieldEmail.appendChild(inputEmail);
  fieldEmail.appendChild(errorEmail);

  // Campo motivo
  const fieldMotivo = document.createElement("div");
  fieldMotivo.className = "field";

  const labelMotivo = document.createElement("label");
  labelMotivo.for = "motivo";
  labelMotivo.textContent = "Motivo";

  const selectMotivo = document.createElement("select");
  selectMotivo.id = "motivo";
  selectMotivo.name = "motivo";
  selectMotivo.required = true;
  selectMotivo.setAttribute("aria-describedby", "error-motivo");

  const optionElegir = document.createElement("option");
  optionElegir.value = "";
  optionElegir.textContent = "Elige un motivo";

  const optionPrecio = document.createElement("option");
  optionPrecio.value = "error-precio-info";
  optionPrecio.textContent = "Reportar error en precio o info";

  const optionReparto = document.createElement("option");
  optionReparto.value = "incidencia-reparto";
  optionReparto.textContent = "Incidencia con un reparto de gastos";

  const optionOtro = document.createElement("option");
  optionOtro.value = "otro";
  optionOtro.textContent = "Otro";

  selectMotivo.appendChild(optionElegir);
  selectMotivo.appendChild(optionPrecio);
  selectMotivo.appendChild(optionReparto);
  selectMotivo.appendChild(optionOtro);

  const errorMotivo = document.createElement("span");
  errorMotivo.id = "error-motivo";
  errorMotivo.className = "form__error";

  fieldMotivo.appendChild(labelMotivo);
  fieldMotivo.appendChild(selectMotivo);
  fieldMotivo.appendChild(errorMotivo);

  // Campo mensaje
  const fieldMensaje = document.createElement("div");
  fieldMensaje.className = "field";

  const labelMensaje = document.createElement("label");
  labelMensaje.for = "mensaje";
  labelMensaje.textContent = "Mensaje";

  const textareaMensaje = document.createElement("textarea");
  textareaMensaje.id = "mensaje";
  textareaMensaje.name = "mensaje";
  textareaMensaje.rows = 6;
  textareaMensaje.required = true;
  textareaMensaje.minLength = 10;
  textareaMensaje.maxLength = 500;
  textareaMensaje.setAttribute("aria-describedby", "contador-mensaje error-mensaje");

  const contador = document.createElement("p");
  contador.id = "contador-mensaje";
  contador.className = "field__counter";

  const errorMensaje = document.createElement("span");
  errorMensaje.id = "error-mensaje";
  errorMensaje.className = "form__error";

  fieldMensaje.appendChild(labelMensaje);
  fieldMensaje.appendChild(textareaMensaje);
  fieldMensaje.appendChild(contador);
  fieldMensaje.appendChild(errorMensaje);

  // Botón enviar
  const btnEnviar = document.createElement("button");
  btnEnviar.type = "submit";
  btnEnviar.textContent = "Enviar mensaje";

  const estado = document.createElement("p");
  estado.id = "estado-formulario";
  estado.setAttribute("role", "status");

  formulario.appendChild(fieldNombre);
  formulario.appendChild(fieldEmail);
  formulario.appendChild(fieldMotivo);
  formulario.appendChild(fieldMensaje);
  formulario.appendChild(btnEnviar);
  formulario.appendChild(estado);

  main.appendChild(h1);
  main.appendChild(formulario);

  contenedor.appendChild(main);

  // ---------- Montar lógica ----------
  montarContactoLogica(contenedor);
  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarContactoLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
