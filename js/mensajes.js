// ---------- Vista: Mensajes enviados ----------
// Se monta desde js/views/mensajes.js pasando el contenedor DOM.

import { obtenerTodos, borrar } from "./almacen.js";

export function montar(contenedor) {
  const lista = contenedor.querySelector("#lista-mensajes");
  const estado = contenedor.querySelector("#estado-lista");

  if (!lista || !estado) {
    return;
  }

  const MOTIVOS = {
    "error-precio-info": "Reportar error en precio o info",
    "incidencia-reparto": "Incidencia con un reparto de gastos",
    "otro": "Otro"
  };

  async function mostrarMensajes() {
    lista.textContent = "";
    estado.textContent = "Cargando mensajes...";

    let mensajes;
    try {
      mensajes = await obtenerTodos("mensajes");
    } catch (error) {
      estado.textContent = "No se pudieron cargar los mensajes. Comprueba que el servidor está en marcha.";
      return;
    }

    estado.textContent = "";

    if (mensajes.length === 0) {
      const vacio = document.createElement("li");
      vacio.textContent = "Todavía no has enviado ningún mensaje.";
      lista.appendChild(vacio);
      return;
    }

    mensajes.forEach((mensaje) => {
      const fila = document.createElement("li");

      const cabecera = document.createElement("p");
      cabecera.textContent = mensaje.nombre + " (" + mensaje.email + ") · "
         + MOTIVOS[mensaje.motivo] + " · " + mensaje.fechaEnvio;

      const texto = document.createElement("p");
      texto.textContent = mensaje.mensaje;

      const botonBorrar = document.createElement("button");
      botonBorrar.type = "button";
      botonBorrar.textContent = "Borrar";
      botonBorrar.dataset.accion = "borrar";
      botonBorrar.dataset.id = mensaje.id;

      fila.appendChild(cabecera);
      fila.appendChild(texto);
      fila.appendChild(botonBorrar);
      lista.appendChild(fila);
    });
  }

  lista.addEventListener("click", async (evento) => {
    const boton = evento.target.closest("button");

    if (boton === null || boton.dataset.accion !== "borrar") {
      return;
    }

    const confirmado = confirm("¿Estás seguro de que quieres borrar este mensaje?");

    if (confirmado) {
      try {
        await borrar("mensajes", boton.dataset.id);
        await mostrarMensajes();
      } catch (error) {
        estado.textContent = "No se pudo borrar el mensaje. Inténtalo de nuevo.";
      }
    }
  });

  mostrarMensajes();
}

export function desmontar() {
  // Los listeners asociados a elementos dentro del contenedor se liberan
  // automáticamente cuando la vista vacía el contenedor al destruirla.
}
