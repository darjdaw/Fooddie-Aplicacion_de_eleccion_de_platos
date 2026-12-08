import {
   validarNomUsuario,
   validarEmail,
   validarPassword,
   validarRepetirPassword,
   validarFechaNacimiento,
   validarCondiciones,
   validarAlergias
} from "./validacion.js";
import { activarValidacion, validarTodos, limpiarFormulario } from "./formularios.js";
import {
   mostrarError,
   mostrarEstado,
   mostrarCampoAlergias,
   rellenarFormularioUsuario,
   activarModoEdicion
} from "./ui.js";
import { crear, actualizar, obtenerPorId } from "./almacen.js";

const formulario = document.getElementById("form-registro");
const titulo = document.getElementById("titulo-formulario");
const botonGuardar = document.getElementById("btn-guardar");
const usuario = document.getElementById("usuario");
const email = document.getElementById("email");
const password = document.getElementById("password");
const repetirPassword = document.getElementById("repetir-password");
const fechaNacimiento = document.getElementById("fecha-nacimiento");
const condiciones = document.getElementById("condiciones");
const estado = document.getElementById("estado-formulario");
const tieneAlergias = document.getElementById("tiene-alergias");
const campoAlergias = document.getElementById("campo-alergias");
const alergias = document.getElementById("alergias");

const hoy = new Date();
const mes = String(hoy.getMonth() + 1).padStart(2, "0");
const dia = String(hoy.getDate()).padStart(2, "0");
fechaNacimiento.max = hoy.getFullYear() + "-" + mes + "-" + dia;

const parametros = new URLSearchParams(window.location.search);
const idEditar = parametros.get("id");

function actualizarCampoAlergias() {
   mostrarCampoAlergias(campoAlergias, alergias, tieneAlergias.checked);
}

if (idEditar !== null) {
   try {
      const usuarioGuardado = await obtenerPorId("usuarios", idEditar);

      if (usuarioGuardado !== null) {
         rellenarFormularioUsuario(
            { usuario, email, fechaNacimiento, condiciones, tieneAlergias, alergias },
            usuarioGuardado
         );
         actualizarCampoAlergias();
         activarModoEdicion(titulo, botonGuardar);
      }
   } catch (error) {
      mostrarEstado(estado, "No se pudo cargar el usuario. Comprueba que el servidor está en marcha.");
   }
}

const campos = [
   { campo: usuario, validar: () => validarNomUsuario(usuario.value) },
   { campo: email, validar: () => validarEmail(email.value) },
   { campo: fechaNacimiento, validar: () => validarFechaNacimiento(fechaNacimiento.value) },
   { campo: alergias, validar: () => validarAlergias(alergias.value, tieneAlergias.checked) },
   { campo: condiciones, validar: () => validarCondiciones(condiciones.checked) }
];

// No se pide la contraseña al editar, y nunca se guarda.
if (idEditar === null) {
   campos.push({ campo: password, validar: () => validarPassword(password.value) });
   campos.push({
      campo: repetirPassword,
      validar: () => validarRepetirPassword(password.value, repetirPassword.value)
   });

   // Al cambiar la contraseña se vuelve a validar el campo de repetirla
   password.addEventListener("input", () => {
      if (repetirPassword.dataset.tocado === "true") {
         mostrarError(repetirPassword, validarRepetirPassword(password.value, repetirPassword.value));
      }
   });
}

for (let i = 0; i < campos.length; i++) {
   activarValidacion(campos[i].campo, campos[i].validar);
}

formulario.addEventListener("submit", async (evento) => {
   evento.preventDefault();

   const primerError = validarTodos(campos);

   if (primerError !== null) {
      primerError.focus();
      return;
   }

   const datos = {
      usuario: usuario.value,
      email: email.value,
      fechaNacimiento: fechaNacimiento.value,
      condiciones: condiciones.checked,
      tieneAlergias: tieneAlergias.checked,
      alergias: alergias.value
   };

   try {
      if (idEditar !== null) {
         await actualizar("usuarios", idEditar, datos);
         window.location.href = "usuarios.html";
      } else {
         await crear("usuarios", datos);
         limpiarFormulario(formulario, campos);
         actualizarCampoAlergias();
         mostrarEstado(estado, "Usuario registrado correctamente.");
      }
   } catch (error) {
      mostrarEstado(estado, "No se pudo guardar. Inténtalo de nuevo.");
   }
});

tieneAlergias.addEventListener("change", actualizarCampoAlergias);

formulario.addEventListener("input", () => {
   mostrarEstado(estado, "");
});
