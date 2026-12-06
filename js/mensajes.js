import { obtenerTodos, borrar } from "./almacen.js";
import { vaciar, mostrarEstado, pintarMensajes } from "./ui.js";

const lista = document.getElementById("lista-mensajes");
const estado = document.getElementById("estado-lista");

const MOTIVOS = {
   "error-precio-info": "Reportar error en precio o info",
   "incidencia-reparto": "Incidencia con un reparto de gastos",
   "otro": "Otro"
};

async function cargarMensajes() {
   vaciar(lista);
   mostrarEstado(estado, "Cargando mensajes...");

   let mensajes;
   try {
      mensajes = await obtenerTodos("mensajes");
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los mensajes. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarMensajes(lista, mensajes, MOTIVOS);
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
         await cargarMensajes();
      } catch (error) {
         mostrarEstado(estado, "No se pudo borrar el mensaje. Inténtalo de nuevo.");
      }
   }
});

cargarMensajes();
