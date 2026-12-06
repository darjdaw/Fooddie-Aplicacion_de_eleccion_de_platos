import { obtenerTodos, crear } from "./almacen.js";
import {
   vaciar,
   mostrarEstado,
   ocultar,
   pintarComandas,
   pintarMenuPlatos,
   abrirFichaPlato,
   mostrarAyuda
} from "./ui.js";

const botonAnadirPlato = document.getElementById("btn-anadir-plato");
const selectorPlatos = document.getElementById("selector-platos");
const contenedorComandas = document.getElementById("listado-comandas");
const estado = document.getElementById("estado-pedido");
const botonAyuda = document.getElementById("btn-ayuda");
const panelAyuda = document.getElementById("panel-ayuda");

let comandas = [];

async function cargarComandas() {
   mostrarEstado(estado, "Cargando pedido...");

   try {
      comandas = await obtenerTodos("comandas");
   } catch (error) {
      mostrarEstado(estado, "No se pudo cargar el pedido. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarComandas(contenedorComandas, comandas, abrirFichaPlato);
}

async function anadirAlPedido(plato) {
   try {
      // No se envía id: lo genera json-server.
      const nuevaComanda = await crear("comandas", {
         plato,
         cantidad: 1,
         usuarioId: "user_1",
         esCompartido: false
      });

      comandas.push(nuevaComanda);
      mostrarEstado(estado, "");
      pintarComandas(contenedorComandas, comandas, abrirFichaPlato);
      vaciar(selectorPlatos);
   } catch (error) {
      mostrarEstado(estado, "No se pudo añadir el plato. Inténtalo de nuevo.");
   }
}

async function alternarMenuPlatos() {
   if (selectorPlatos.firstChild) {
      vaciar(selectorPlatos);
      return;
   }

   mostrarEstado(estado, "Cargando platos...");

   let platos;
   try {
      platos = await obtenerTodos("platos");
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los platos. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarMenuPlatos(selectorPlatos, platos, anadirAlPedido);
}

// Fichero de texto: se lee con response.text(), no con response.json().
async function alternarAyuda() {
   if (!panelAyuda.hidden) {
      ocultar(panelAyuda);
      return;
   }

   mostrarAyuda(panelAyuda, "Cargando ayuda...");

   try {
      const respuesta = await fetch("ayuda.txt");

      if (!respuesta.ok) {
         throw new Error("Error " + respuesta.status + " al cargar ayuda.txt");
      }

      mostrarAyuda(panelAyuda, await respuesta.text());
   } catch (error) {
      mostrarAyuda(panelAyuda, "No se pudo cargar la ayuda.");
   }
}

botonAnadirPlato.addEventListener("click", alternarMenuPlatos);
botonAyuda.addEventListener("click", alternarAyuda);

cargarComandas();
