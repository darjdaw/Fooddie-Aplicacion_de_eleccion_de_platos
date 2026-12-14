import { validarNomUsuario, validarEmail } from "./validacion.js";
import { activarValidacion, validarTodos } from "./formularios.js";
import { obtenerTodos } from "./almacen.js";
import { mostrarEstado } from "./ui.js";
import { guardarSesion } from "./sesion.js";

export function montar(contenedor, onExito) {
  const formulario = contenedor.querySelector("#form-login");
  const usuario = contenedor.querySelector("#usuario");
  const email = contenedor.querySelector("#email");
  const estado = contenedor.querySelector("#estado-login");

  if (!formulario || !usuario || !email || !estado) {
    return;
  }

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
      mostrarEstado(estado, "Sesión iniciada correctamente.");

      if (typeof onExito === "function") {
        onExito();
      } else {
        history.pushState(null, "", "/");
        document.dispatchEvent(new CustomEvent("sesion-cambiada"));
      }
    } catch (error) {
      mostrarEstado(estado, "No se pudo comprobar el acceso. Comprueba que el servidor está en marcha.");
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
