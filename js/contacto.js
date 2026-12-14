// ---------- Vista: Formulario de contacto ----------
// Se monta desde js/views/contacto.js pasando el contenedor DOM.

import {
  validarNombre,
  validarEmail,
  validarMotivo,
  validarMensaje
} from "./validacion.js";
import { activarValidacion, validarTodos, limpiarFormulario } from "./formularios.js";
import { mostrarEstado, mostrarContador } from "./ui.js";
import { crear } from "./almacen.js";
import { escribirCookie, leerCookie } from "./cookies.js";

export function montar(contenedor) {
  const formulario = contenedor.querySelector("#form-contacto");
  const nombre = contenedor.querySelector("#nombre");
  const email = contenedor.querySelector("#email");
  const motivo = contenedor.querySelector("#motivo");
  const mensaje = contenedor.querySelector("#mensaje");
  const contador = contenedor.querySelector("#contador-mensaje");
  const estado = contenedor.querySelector("#estado-formulario");

  if (!formulario || !nombre || !email || !motivo || !mensaje || !contador || !estado) {
    return;
  }

  const minimo = mensaje.minLength;
  const maximo = mensaje.maxLength;

  // Cookie: nombre y correo del ultimo envio.
  const nombreGuardado = leerCookie("contacto_nombre");
  const emailGuardado = leerCookie("contacto_email");

  if (nombreGuardado !== null) {
    nombre.value = nombreGuardado;
  }

  if (emailGuardado !== null) {
    email.value = emailGuardado;
  }

  function actualizarContador() {
    mostrarContador(contador, mensaje.value.length, minimo, maximo);
  }

  mensaje.addEventListener("input", actualizarContador);

  actualizarContador();

  const campos = [
    { campo: nombre, validar: () => validarNombre(nombre.value) },
    { campo: email, validar: () => validarEmail(email.value) },
    { campo: motivo, validar: () => validarMotivo(motivo.value) },
    { campo: mensaje, validar: () => validarMensaje(mensaje.value, minimo, maximo) }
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

    // Fecha de envío en formato ISO (AAAA-MM-DD).
    const fechaEnvio = new Date().toISOString().slice(0, 10);

    try {
      await crear("mensajes", {
        nombre: nombre.value,
        email: email.value,
        motivo: motivo.value,
        mensaje: mensaje.value,
        fechaEnvio: fechaEnvio
      });

      // Recordamos nombre y correo durante 30 días.
      escribirCookie("contacto_nombre", nombre.value, 30);
      escribirCookie("contacto_email", email.value, 30);

      limpiarFormulario(formulario, campos);
      actualizarContador();
      mostrarEstado(estado, "Mensaje enviado correctamente.");
    } catch (error) {
      mostrarEstado(estado, "No se pudo enviar el mensaje. Inténtalo de nuevo.");
    }
  });

  formulario.addEventListener("input", () => {
    mostrarEstado(estado, "");
  });
}

export function desmontar() {
  // Los listeners asociados a elementos dentro del contenedor se liberan
  // automáticamente cuando la vista vacía el contenedor al destruirla.
}
