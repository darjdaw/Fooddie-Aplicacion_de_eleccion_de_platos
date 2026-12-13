// Decidir comida: añadir ideas al sorteo.
// Funciona igual que Organizar pedido (pedido.js), pero guarda en la
// colección "ideas" de json-server en lugar de en "comandas".
import { obtenerTodos, crear, borrar, actualizar } from "./almacen.js";
import {
   vaciar,
   mostrarEstado,
   pintarComandas,
   pintarMenuPlatos,
   abrirFichaPlato,
   pintarOpcionesTipo
} from "./ui.js";
import { leerSesion } from "./sesion.js";

const botonAnadirIdea = document.getElementById("btn-anadir-idea");
const selectorPlatos = document.getElementById("selector-platos");
const contenedorIdeas = document.getElementById("listado-ideas");
const estado = document.getElementById("estado-sorteo");
const buscador = document.getElementById("buscador-platos");
const filtroTipo = document.getElementById("filtro-tipo");
const orden = document.getElementById("orden-platos");

const TEXTOS_SORTEO = {
   vacio: "Todavía no hay ideas en el sorteo. Añade la primera con el botón +.",
   lista: "del sorteo",
   mostrarCantidad: false
};

let ideas = [];
// Comensales de la columna lateral: llegan de comensales.js.
let comensales = [];

function pintarIdeas() {
   pintarComandas(contenedorIdeas, ideas, abrirFichaPlato, eliminarDelSorteo, {
      ...TEXTOS_SORTEO,
      comensales,
      alAsignar: asignarPlato
   });
   // comensales.js recalcula platos y precios de cada comensal y del grupo.
   document.dispatchEvent(new CustomEvent("platos-cambiados", { detail: ideas }));
}

async function cargarIdeas() {
   mostrarEstado(estado, "Cargando ideas...");

   try {
      ideas = await obtenerTodos("ideas");
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar las ideas. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarIdeas();
}

async function anadirAlSorteo(plato) {
   const sesion = leerSesion();

   if (sesion === null) {
      mostrarEstado(estado, "Inicia sesión para añadir ideas al sorteo.");
      return;
   }

   try {
      // No se envía id: lo genera json-server.
      const nuevaIdea = await crear("ideas", {
         plato,
         cantidad: 1,
         usuarioId: sesion.id,
         nombreUsuario: sesion.usuario,
         esCompartido: false
      });

      ideas.push(nuevaIdea);
      mostrarEstado(estado, "");
      pintarIdeas();
      vaciar(selectorPlatos);
   } catch (error) {
      mostrarEstado(estado, "No se pudo añadir la idea. Inténtalo de nuevo.");
   }
}

async function eliminarDelSorteo(idea) {
   const sesion = leerSesion();

   if (sesion === null) {
      mostrarEstado(estado, "Inicia sesión para quitar ideas del sorteo.");
      return;
   }

   try {
      await borrar("ideas", idea.id);
   } catch (error) {
      mostrarEstado(estado, "No se pudo eliminar la idea. Inténtalo de nuevo.");
      return;
   }

   ideas = ideas.filter((otra) => otra.id !== idea.id);
   pintarIdeas();
   mostrarEstado(estado, idea.plato.nombre + " eliminado del sorteo.");
}

// Cambia a quién se asigna un plato. destino null = Grupo (plato compartido).
async function asignarPlato(elemento, destino) {
   if (leerSesion() === null) {
      mostrarEstado(estado, "Inicia sesión para asignar platos.");
      return;
   }

   const cambios = destino === null
      ? { esCompartido: true }
      : { esCompartido: false, usuarioId: destino.usuarioId, nombreUsuario: destino.usuario };

   try {
      const actualizado = await actualizar("ideas", elemento.id, cambios);
      ideas = ideas.map((otro) => (otro.id === actualizado.id ? actualizado : otro));
   } catch (error) {
      mostrarEstado(estado, "No se pudo cambiar el comensal del plato. Inténtalo de nuevo.");
      return;
   }

   mostrarEstado(estado, "");
   pintarIdeas();
   // La tarjeta se ha vuelto a pintar: el foco vuelve a su píldora, que
   // ya anuncia el comensal nuevo.
   const pildora = document.querySelector('[aria-controls="comensal-plato-' + elemento.id + '"]');
   if (pildora !== null) {
      pildora.focus();
   }
}

document.addEventListener("comensales-cambiados", (evento) => {
   comensales = evento.detail;
   pintarIdeas();
});

async function cargarPlatos() {
   const parametros = new URLSearchParams();
   const texto = buscador.value.trim();

   if (texto) {
      parametros.set("q", texto);
   }

   if (filtroTipo.value) {
      parametros.set("tipo", filtroTipo.value);
   }

   if (orden.value) {
      const [campo, sentido] = orden.value.split("|");
      parametros.set("_sort", campo);
      parametros.set("_order", sentido);
   }

   mostrarEstado(estado, "Cargando platos...");

   let platos;
   try {
      platos = await obtenerTodos("platos", parametros);
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los platos. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarMenuPlatos(selectorPlatos, platos, anadirAlSorteo, leerSesion() !== null);
}

async function cargarTipos() {
   try {
      const todos = await obtenerTodos("platos");
      pintarOpcionesTipo(filtroTipo, todos);
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los tipos de plato.");
   }
}

async function alternarMenuPlatos() {
   if (selectorPlatos.firstChild) {
      vaciar(selectorPlatos);
      return;
   }

   await cargarPlatos();
}

botonAnadirIdea.addEventListener("click", alternarMenuPlatos);
buscador.addEventListener("input", cargarPlatos);
filtroTipo.addEventListener("change", cargarPlatos);
orden.addEventListener("change", cargarPlatos);

document.addEventListener("sesion-cambiada", () => {
   if (selectorPlatos.firstChild) {
      cargarPlatos();
   }
});

cargarTipos();
cargarIdeas();
