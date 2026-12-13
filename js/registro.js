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
import { navegar } from "./router.js";

export function montar(contenedor, parametros) {
  const formulario = contenedor.querySelector("#form-registro");
  const titulo = contenedor.querySelector("#titulo-formulario");
  const botonGuardar = contenedor.querySelector("#btn-guardar");
  const usuario = contenedor.querySelector("#usuario");
  const email = contenedor.querySelector("#email");
  const password = contenedor.querySelector("#password");
  const repetirPassword = contenedor.querySelector("#repetir-password");
  const fechaNacimiento = contenedor.querySelector("#fecha-nacimiento");
  const condiciones = contenedor.querySelector("#condiciones");
  const estado = contenedor.querySelector("#estado-formulario");
  const tieneAlergias = contenedor.querySelector("#tiene-alergias");
  const campoAlergias = contenedor.querySelector("#campo-alergias");
  const alergias = contenedor.querySelector("#alergias");

  if (!formulario) {
    return;
  }

  const idEditar = parametros ? parametros.get("id") : null;

  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  if (fechaNacimiento) {
    fechaNacimiento.max = hoy.getFullYear() + "-" + mes + "-" + dia;
  }

  function actualizarCampoAlergias() {
    if (campoAlergias && alergias && tieneAlergias) {
      mostrarCampoAlergias(campoAlergias, alergias, tieneAlergias.checked);
    }
  }

  async function cargarUsuarioParaEditar() {
    if (idEditar === null) {
      return;
    }
    try {
      const usuarioGuardado = await obtenerPorId("usuarios", idEditar);
      if (usuarioGuardado !== null && usuario && email && fechaNacimiento && condiciones && tieneAlergias && alergias) {
        rellenarFormularioUsuario(
          { usuario, email, fechaNacimiento, condiciones, tieneAlergias, alergias },
          usuarioGuardado
        );
        actualizarCampoAlergias();
        if (titulo && botonGuardar) {
          activarModoEdicion(titulo, botonGuardar);
        }
      }
    } catch (error) {
      if (estado) {
        mostrarEstado(estado, "No se pudo cargar el usuario. Comprueba que el servidor está en marcha.");
      }
    }
  }

  cargarUsuarioParaEditar();

  const campos = [];

  if (usuario) {
    campos.push({ campo: usuario, validar: () => validarNomUsuario(usuario.value) });
  }
  if (email) {
    campos.push({ campo: email, validar: () => validarEmail(email.value) });
  }
  if (fechaNacimiento) {
    campos.push({ campo: fechaNacimiento, validar: () => validarFechaNacimiento(fechaNacimiento.value) });
  }
  if (alergias && tieneAlergias) {
    campos.push({ campo: alergias, validar: () => validarAlergias(alergias.value, tieneAlergias.checked) });
  }
  if (condiciones) {
    campos.push({ campo: condiciones, validar: () => validarCondiciones(condiciones.checked) });
  }

  // No se pide la contraseña al editar, y nunca se guarda.
  if (idEditar === null) {
    if (password && repetirPassword) {
      campos.push({ campo: password, validar: () => validarPassword(password.value) });
      campos.push({
        campo: repetirPassword,
        validar: () => validarRepetirPassword(password.value, repetirPassword.value)
      });

      password.addEventListener("input", () => {
        if (repetirPassword.dataset.tocado === "true") {
          mostrarError(repetirPassword, validarRepetirPassword(password.value, repetirPassword.value));
        }
      });
    }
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
        setTimeout(() => {
          navegar("/usuarios");
        }, 2000);
      } else {
        await crear("usuarios", datos);
        limpiarFormulario(formulario, campos);
        actualizarCampoAlergias();
        if (estado) {
          mostrarEstado(estado, "Usuario registrado correctamente.");
        }
        setTimeout(() => {
          navegar("/login");
        }, 2000);
      }
    } catch (error) {
      if (estado) {
        mostrarEstado(estado, "No se pudo guardar. Inténtalo de nuevo.");
      }
    }
  });

  tieneAlergias.addEventListener("change", actualizarCampoAlergias);

  formulario.addEventListener("input", () => {
    if (estado) {
      mostrarEstado(estado, "");
    }
  });
}

export function desmontar() {
  // Los listeners asociados a elementos dentro del contenedor se liberan
  // automáticamente cuando la vista vacía el contenedor al destruirla.
}
