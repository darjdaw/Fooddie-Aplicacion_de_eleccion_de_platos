// js/views/registro.js - Vista de registro de usuario (SPA)
// Inyecta el HTML del formulario de registro y monta su lógica.

import { montar as montarRegistroLogica, desmontar as desmontarRegistroLogica } from "../registro.js";

let estaMontado = false;

export function init(contenedor, parametros) {
  const main = document.createElement("main");
  main.className = "auth__main container grid";

  const authCard = document.createElement("section");
  authCard.className = "auth-card auth-card--narrow";
  authCard.setAttribute("aria-labelledby", "titulo-formulario");

  const h1 = document.createElement("h1");
  h1.className = "auth-card__title";
  h1.id = "titulo-formulario";
  h1.textContent = "Crea tu cuenta";

  const subtitulo = document.createElement("p");
  subtitulo.className = "auth-card__subtitle";
  subtitulo.textContent = "Únete a Fooddie y guarda tus platos favoritos, comparte ideas y decide qué comer.";

  const formulario = document.createElement("form");
  formulario.id = "form-registro";
  formulario.className = "form form--two-columns";
  formulario.setAttribute("novalidate", "");

  // ---- Campo: usuario ----
  const fieldUsuario = document.createElement("div");
  fieldUsuario.className = "field field--pill field--wide";

  const labelUsuario = document.createElement("label");
  labelUsuario.for = "usuario";
  labelUsuario.className = "field__label";
  labelUsuario.textContent = "Nombre de usuario";

  const controlUsuario = document.createElement("div");
  controlUsuario.className = "field__control";

  const iconUsuario = document.createElement("span");
  iconUsuario.className = "field__icon field__icon--user";
  iconUsuario.setAttribute("aria-hidden", "true");

  const inputUsuario = document.createElement("input");
  inputUsuario.className = "field__input field__input--pill";
  inputUsuario.type = "text";
  inputUsuario.id = "usuario";
  inputUsuario.name = "usuario";
  inputUsuario.required = true;
  inputUsuario.maxLength = 20;
  inputUsuario.autocomplete = "username";
  inputUsuario.placeholder = "¿Cómo te llamamos?";
  inputUsuario.setAttribute("aria-describedby", "error-usuario");

  const errorUsuario = document.createElement("span");
  errorUsuario.id = "error-usuario";
  errorUsuario.className = "form__error";
  errorUsuario.setAttribute("aria-live", "polite");

  controlUsuario.appendChild(iconUsuario);
  controlUsuario.appendChild(inputUsuario);
  fieldUsuario.appendChild(labelUsuario);
  fieldUsuario.appendChild(controlUsuario);
  fieldUsuario.appendChild(errorUsuario);

  // ---- Campo: fecha de nacimiento ----
  const fieldFecha = document.createElement("div");
  fieldFecha.className = "field field--pill";

  const labelFecha = document.createElement("label");
  labelFecha.for = "fecha-nacimiento";
  labelFecha.className = "field__label";
  labelFecha.textContent = "Fecha de nacimiento";

  const controlFecha = document.createElement("div");
  controlFecha.className = "field__control";

  const iconFecha = document.createElement("span");
  iconFecha.className = "field__icon field__icon--calendar";
  iconFecha.setAttribute("aria-hidden", "true");

  const inputFecha = document.createElement("input");
  inputFecha.className = "field__input field__input--pill";
  inputFecha.type = "date";
  inputFecha.id = "fecha-nacimiento";
  inputFecha.name = "fecha-nacimiento";
  inputFecha.required = true;
  inputFecha.min = "1900-01-01";
  inputFecha.autocomplete = "bday";
  inputFecha.setAttribute("aria-describedby", "error-fecha-nacimiento");

  const errorFecha = document.createElement("span");
  errorFecha.id = "error-fecha-nacimiento";
  errorFecha.className = "form__error";
  errorFecha.setAttribute("aria-live", "polite");

  controlFecha.appendChild(iconFecha);
  controlFecha.appendChild(inputFecha);
  fieldFecha.appendChild(labelFecha);
  fieldFecha.appendChild(controlFecha);
  fieldFecha.appendChild(errorFecha);

  // ---- Campo: email ----
  const fieldEmail = document.createElement("div");
  fieldEmail.className = "field field--pill";

  const labelEmail = document.createElement("label");
  labelEmail.for = "email";
  labelEmail.className = "field__label";
  labelEmail.textContent = "Correo electrónico";

  const controlEmail = document.createElement("div");
  controlEmail.className = "field__control";

  const iconEmail = document.createElement("span");
  iconEmail.className = "field__icon field__icon--email";
  iconEmail.setAttribute("aria-hidden", "true");

  const inputEmail = document.createElement("input");
  inputEmail.className = "field__input field__input--pill";
  inputEmail.type = "email";
  inputEmail.id = "email";
  inputEmail.name = "email";
  inputEmail.required = true;
  inputEmail.maxLength = 100;
  inputEmail.autocomplete = "email";
  inputEmail.placeholder = "nombre@correo.com";
  inputEmail.setAttribute("aria-describedby", "error-email");

  const errorEmail = document.createElement("span");
  errorEmail.id = "error-email";
  errorEmail.className = "form__error";
  errorEmail.setAttribute("aria-live", "polite");

  controlEmail.appendChild(iconEmail);
  controlEmail.appendChild(inputEmail);
  fieldEmail.appendChild(labelEmail);
  fieldEmail.appendChild(controlEmail);
  fieldEmail.appendChild(errorEmail);

  // ---- Campo: contraseña ----
  const fieldPassword = document.createElement("div");
  fieldPassword.className = "field field--pill";

  const labelPassword = document.createElement("label");
  labelPassword.for = "password";
  labelPassword.className = "field__label";
  labelPassword.textContent = "Contraseña";

  const controlPassword = document.createElement("div");
  controlPassword.className = "field__control";

  const iconPassword = document.createElement("span");
  iconPassword.className = "field__icon field__icon--lock";
  iconPassword.setAttribute("aria-hidden", "true");

  const inputPassword = document.createElement("input");
  inputPassword.className = "field__input field__input--pill";
  inputPassword.type = "password";
  inputPassword.id = "password";
  inputPassword.name = "password";
  inputPassword.required = true;
  inputPassword.autocomplete = "new-password";
  inputPassword.placeholder = "Crea una contraseña";
  inputPassword.setAttribute("aria-describedby", "error-password");

  const errorPassword = document.createElement("span");
  errorPassword.id = "error-password";
  errorPassword.className = "form__error";
  errorPassword.setAttribute("aria-live", "polite");

  controlPassword.appendChild(iconPassword);
  controlPassword.appendChild(inputPassword);
  fieldPassword.appendChild(labelPassword);
  fieldPassword.appendChild(controlPassword);
  fieldPassword.appendChild(errorPassword);

  // ---- Campo: repetir contraseña ----
  const fieldRepetir = document.createElement("div");
  fieldRepetir.className = "field field--pill";

  const labelRepetir = document.createElement("label");
  labelRepetir.for = "repetir-password";
  labelRepetir.className = "field__label";
  labelRepetir.textContent = "Repetir contraseña";

  const controlRepetir = document.createElement("div");
  controlRepetir.className = "field__control";

  const iconRepetir = document.createElement("span");
  iconRepetir.className = "field__icon field__icon--repeat";
  iconRepetir.setAttribute("aria-hidden", "true");

  const inputRepetir = document.createElement("input");
  inputRepetir.className = "field__input field__input--pill";
  inputRepetir.type = "password";
  inputRepetir.id = "repetir-password";
  inputRepetir.name = "repetir-password";
  inputRepetir.required = true;
  inputRepetir.autocomplete = "new-password";
  inputRepetir.placeholder = "Escríbela otra vez";
  inputRepetir.setAttribute("aria-describedby", "error-repetir-password");

  const errorRepetir = document.createElement("span");
  errorRepetir.id = "error-repetir-password";
  errorRepetir.className = "form__error";
  errorRepetir.setAttribute("aria-live", "polite");

  controlRepetir.appendChild(iconRepetir);
  controlRepetir.appendChild(inputRepetir);
  fieldRepetir.appendChild(labelRepetir);
  fieldRepetir.appendChild(controlRepetir);
  fieldRepetir.appendChild(errorRepetir);

  // ---- Checkbox: alergias ----
  const fieldAlergiasToggle = document.createElement("div");
  fieldAlergiasToggle.className = "field field--wide";

  const checkboxAlergias = document.createElement("div");
  checkboxAlergias.className = "field__checkbox";

  const inputAlergias = document.createElement("input");
  inputAlergias.type = "checkbox";
  inputAlergias.id = "tiene-alergias";
  inputAlergias.name = "tiene-alergias";

  const labelAlergias = document.createElement("label");
  labelAlergias.for = "tiene-alergias";
  labelAlergias.textContent = "Tengo alergias o intolerancias";

  checkboxAlergias.appendChild(inputAlergias);
  checkboxAlergias.appendChild(labelAlergias);
  fieldAlergiasToggle.appendChild(checkboxAlergias);

  // ---- Campo: alergias (oculto por defecto) ----
  const fieldAlergias = document.createElement("div");
  fieldAlergias.className = "field field--pill field--centered";
  fieldAlergias.id = "campo-alergias";
  fieldAlergias.hidden = true;

  const labelAlergias2 = document.createElement("label");
  labelAlergias2.for = "alergias";
  labelAlergias2.className = "field__label";
  labelAlergias2.textContent = "¿Qué alergias tienes?";

  const controlAlergias = document.createElement("div");
  controlAlergias.className = "field__control";

  const inputAlergiasTexto = document.createElement("input");
  inputAlergiasTexto.className = "field__input";
  inputAlergiasTexto.type = "text";
  inputAlergiasTexto.id = "alergias";
  inputAlergiasTexto.name = "alergias";
  inputAlergiasTexto.maxLength = 100;
  inputAlergiasTexto.setAttribute("aria-describedby", "error-alergias");

  const errorAlergias = document.createElement("span");
  errorAlergias.id = "error-alergias";
  errorAlergias.className = "form__error";
  errorAlergias.setAttribute("aria-live", "polite");

  controlAlergias.appendChild(inputAlergiasTexto);
  fieldAlergias.appendChild(labelAlergias2);
  fieldAlergias.appendChild(controlAlergias);
  fieldAlergias.appendChild(errorAlergias);

  // ---- Checkbox: condiciones ----
  const fieldCondiciones = document.createElement("div");
  fieldCondiciones.className = "field field--wide field--conditions";

  const checkboxCondiciones = document.createElement("div");
  checkboxCondiciones.className = "field__checkbox";

  const inputCondiciones = document.createElement("input");
  inputCondiciones.type = "checkbox";
  inputCondiciones.id = "condiciones";
  inputCondiciones.name = "condiciones";
  inputCondiciones.required = true;
  inputCondiciones.setAttribute("aria-describedby", "error-condiciones");

  const labelCondiciones = document.createElement("label");
  labelCondiciones.for = "condiciones";
  labelCondiciones.textContent = "Acepto las condiciones de uso";

  const errorCondiciones = document.createElement("span");
  errorCondiciones.id = "error-condiciones";
  errorCondiciones.className = "form__error";
  errorCondiciones.setAttribute("aria-live", "polite");

  checkboxCondiciones.appendChild(inputCondiciones);
  checkboxCondiciones.appendChild(labelCondiciones);
  fieldCondiciones.appendChild(checkboxCondiciones);
  fieldCondiciones.appendChild(errorCondiciones);

  // ---- Botón guardar ----
  const botonGuardar = document.createElement("button");
  botonGuardar.type = "submit";
  botonGuardar.id = "btn-guardar";
  botonGuardar.className = "button button--primary form__submit";
  botonGuardar.textContent = "Crear cuenta";

  const estado = document.createElement("p");
  estado.id = "estado-formulario";
  estado.className = "form__status";
  estado.setAttribute("role", "status");
  estado.setAttribute("aria-live", "polite");

  formulario.appendChild(fieldUsuario);
  formulario.appendChild(fieldFecha);
  formulario.appendChild(fieldEmail);
  formulario.appendChild(fieldPassword);
  formulario.appendChild(fieldRepetir);
  formulario.appendChild(fieldAlergiasToggle);
  formulario.appendChild(fieldAlergias);
  formulario.appendChild(fieldCondiciones);
  formulario.appendChild(botonGuardar);
  formulario.appendChild(estado);

  // Enlace login
  const enlaceLogin = document.createElement("p");
  enlaceLogin.className = "auth-card__link-text";
  enlaceLogin.innerHTML = "¿Ya tienes cuenta? <a href=\"/login\" class=\"auth-card__link\">Inicia sesión</a>";

  authCard.appendChild(h1);
  authCard.appendChild(subtitulo);
  authCard.appendChild(formulario);
  authCard.appendChild(enlaceLogin);

  main.appendChild(authCard);
  contenedor.appendChild(main);

  // ---------- Montar lógica del formulario ----------
  montarRegistroLogica(contenedor, parametros);

  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarRegistroLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
