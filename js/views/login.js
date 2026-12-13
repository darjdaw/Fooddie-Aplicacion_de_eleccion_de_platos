// js/views/login.js - Vista de inicio de sesión (SPA)
// Inyecta el HTML del formulario de login y monta su lógica.

import { montar as montarLoginLogica, desmontar as desmontarLoginLogica } from "../login.js";
import { navegar, obtenerRutaOrigen } from "../router.js";

let estaMontado = false;

export function init(contenedor) {
  // ---------- Cabecera de autenticación ----------
  const main = document.createElement("main");
  main.className = "auth__main container grid";

  const authCard = document.createElement("div");
  authCard.className = "auth-card auth-card--split";

  const intro = document.createElement("div");
  intro.className = "auth-card__intro";

  const h1 = document.createElement("h1");
  h1.className = "auth-card__title";
  h1.innerHTML = "Bienvenido<br>a Fooddie";

  const subtitulo = document.createElement("p");
  subtitulo.className = "auth-card__subtitle";
  subtitulo.textContent = "Organizad el pedido del grupo, sortead qué comer y repartid la cuenta sin discusiones.";

  intro.appendChild(h1);
  intro.appendChild(subtitulo);

  const body = document.createElement("div");
  body.className = "auth-card__body";

  const formulario = document.createElement("form");
  formulario.id = "form-login";
  formulario.className = "form";
  formulario.setAttribute("novalidate", "");

  // Campo usuario
  const fieldUsuario = document.createElement("div");
  fieldUsuario.className = "field field--pill";

  const labelUsuario = document.createElement("label");
  labelUsuario.for = "usuario";
  labelUsuario.className = "visually-hidden";
  labelUsuario.textContent = "Nombre de usuario";

  const controlUsuario = document.createElement("div");
  controlUsuario.className = "field__control";

  const iconUsuario = document.createElement("span");
  iconUsuario.className = "field__icon field__icon--user";
  iconUsuario.setAttribute("aria-hidden", "true");

  const inputUsuario = document.createElement("input");
  inputUsuario.type = "text";
  inputUsuario.id = "usuario";
  inputUsuario.className = "field__input field__input--pill";
  inputUsuario.placeholder = "Nombre de usuario";
  inputUsuario.autocomplete = "username";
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

  // Campo email
  const fieldEmail = document.createElement("div");
  fieldEmail.className = "field field--pill";

  const labelEmail = document.createElement("label");
  labelEmail.for = "email";
  labelEmail.className = "visually-hidden";
  labelEmail.textContent = "Correo electrónico";

  const controlEmail = document.createElement("div");
  controlEmail.className = "field__control";

  const iconEmail = document.createElement("span");
  iconEmail.className = "field__icon field__icon--email";
  iconEmail.setAttribute("aria-hidden", "true");

  const inputEmail = document.createElement("input");
  inputEmail.type = "email";
  inputEmail.id = "email";
  inputEmail.className = "field__input field__input--pill";
  inputEmail.placeholder = "Correo electrónico";
  inputEmail.autocomplete = "email";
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

  // Estado
  const estado = document.createElement("p");
  estado.id = "estado-login";
  estado.className = "form__error";
  estado.setAttribute("role", "alert");

  // Botón
  const boton = document.createElement("button");
  boton.type = "submit";
  boton.className = "button button--primary form__submit";
  boton.textContent = "Acceder";

  formulario.appendChild(fieldUsuario);
  formulario.appendChild(fieldEmail);
  formulario.appendChild(estado);
  formulario.appendChild(boton);

  // Enlace registro
  const enlaceRegistro = document.createElement("p");
  enlaceRegistro.className = "auth-card__link-text";
  enlaceRegistro.innerHTML = "¿No tienes cuenta? <a href=\"/registro\" class=\"auth-card__link\">Regístrate</a>";

  body.appendChild(formulario);
  body.appendChild(enlaceRegistro);

  authCard.appendChild(intro);
  authCard.appendChild(body);

  main.appendChild(authCard);

  contenedor.appendChild(main);

  // ---------- Montar lógica del formulario ----------
  montarLoginLogica(contenedor, () => {
    setTimeout(() => {
      const destino = obtenerRutaOrigen();
      navegar(destino);
    }, 2000);
  });

  estaMontado = true;
}

export function destroy(contenedor) {
  if (estaMontado) {
    desmontarLoginLogica();
    estaMontado = false;
  }
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
