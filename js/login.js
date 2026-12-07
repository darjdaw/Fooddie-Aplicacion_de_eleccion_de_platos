import { validarNomUsuario, validarEmail } from "./validacion.js";
import { activarValidacion, validarTodos } from "./formularios.js";
import { obtenerTodos } from "./almacen.js";
import { mostrarEstado } from "./ui.js";
import { guardarSesion } from "./sesion.js";

const formulario = document.getElementById("form-login");
const usuario = document.getElementById("usuario");
const email = document.getElementById("email");
const estado = document.getElementById("estado-login");

const campos = [
   { campo: usuario, validar: () => validarNomUsuario(usuario.value) },
   { campo: email, validar: () => validarEmail(email.value) }
];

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

   const parametros = new URLSearchParams();
   parametros.set("usuario", usuario.value.trim());
   parametros.set("email", email.value.trim());

   mostrarEstado(estado, "Comprobando acceso...");

   try {
      const coincidencias = await obtenerTodos("usuarios", parametros);

      if (coincidencias.length === 0) {
         mostrarEstado(estado, "Usuario o correo incorrectos.");
         return;
      }

      guardarSesion(coincidencias[0]);
      window.location.href = "index.html";
   } catch (error) {
      mostrarEstado(estado, "No se pudo comprobar el acceso. Comprueba que el servidor está en marcha.");
   }
});

formulario.addEventListener("input", () => {
   mostrarEstado(estado, "");
});