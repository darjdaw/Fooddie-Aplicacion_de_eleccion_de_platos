import { obtenerTodos, crear, borrar, actualizar } from "./almacen.js";
import {
  vaciar,
  mostrarEstado,
  ocultar,
  pintarComandas,
  pintarMenuPlatos,
  abrirFichaPlato,
  mostrarAyuda,
  pintarOpcionesTipo
} from "./ui.js";
import { leerSesion } from "./sesion.js";

// ---------- Vista: Organizar pedido ----------
// Se monta desde js/views/pedido.js pasando el contenedor DOM.
// Dentro del contenedor se buscan los elementos por id.

export function montar(contenedor) {
  const botonAnadirPlato = contenedor.querySelector("#btn-anadir-plato");
  const selectorPlatos = contenedor.querySelector("#selector-platos");
  const contenedorComandas = contenedor.querySelector("#listado-comandas");
  const estado = contenedor.querySelector("#estado-pedido");
  const botonAyuda = contenedor.querySelector("#btn-ayuda");
  const panelAyuda = contenedor.querySelector("#panel-ayuda");
  const buscador = contenedor.querySelector("#buscador-platos");
  const filtroTipo = contenedor.querySelector("#filtro-tipo");
  const orden = contenedor.querySelector("#orden-platos");

  if (!botonAnadirPlato || !selectorPlatos || !contenedorComandas || !estado) {
    return;
  }

  let comandas = [];
  // Comensales de la columna lateral: llegan de comensales.js.
  let comensales = [];

  function pintarPedido() {
    pintarComandas(contenedorComandas, comandas, abrirFichaPlato, eliminarDelPedido, {
      comensales,
      alAsignar: asignarPlato
    });
    // comensales.js recalcula platos y precios de cada comensal y del grupo.
    document.dispatchEvent(new CustomEvent("platos-cambiados", { detail: comandas }));
  }

  async function cargarComandas() {
    mostrarEstado(estado, "Cargando pedido...");

    try {
      comandas = await obtenerTodos("comandas");
    } catch (error) {
      mostrarEstado(estado, "No se pudo cargar el pedido. Comprueba que el servidor está en marcha.");
      return;
    }

    mostrarEstado(estado, "");
    pintarPedido();
  }

  async function anadirAlPedido(plato) {
    const sesion = leerSesion();

    if (sesion === null) {
      mostrarEstado(estado, "Inicia sesión para añadir platos al pedido.");
      return;
    }

    try {
      // No se envía id: lo genera json-server.
      const nuevaComanda = await crear("comandas", {
        plato,
        cantidad: 1,
        usuarioId: sesion.id,
        nombreUsuario: sesion.usuario,
        esCompartido: false
      });

      comandas.push(nuevaComanda);
      mostrarEstado(estado, "");
      pintarPedido();
      vaciar(selectorPlatos);
    } catch (error) {
      mostrarEstado(estado, "No se pudo añadir el plato. Inténtalo de nuevo.");
    }
  }

  async function eliminarDelPedido(comanda) {
    const sesion = leerSesion();

    if (sesion === null) {
      mostrarEstado(estado, "Inicia sesión para quitar platos del pedido.");
      return;
    }

    try {
      await borrar("comandas", comanda.id);
    } catch (error) {
      mostrarEstado(estado, "No se pudo eliminar el plato. Inténtalo de nuevo.");
      return;
    }

    comandas = comandas.filter((otra) => otra.id !== comanda.id);
    pintarPedido();
    // El aviso va en la zona de estado (role="status"): el lector de pantalla
    // lo anuncia aunque el botón pulsado ya no exista.
    mostrarEstado(estado, comanda.plato.nombre + " eliminado del pedido.");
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
      const actualizado = await actualizar("comandas", elemento.id, cambios);
      comandas = comandas.map((otro) => (otro.id === actualizado.id ? actualizado : otro));
    } catch (error) {
      mostrarEstado(estado, "No se pudo cambiar el comensal del plato. Inténtalo de nuevo.");
      return;
    }

    mostrarEstado(estado, "");
    pintarPedido();
    // La tarjeta se ha vuelto a pintar: el foco vuelve a su píldora, que
    // ya anuncia el comensal nuevo.
    const pildora = contenedor.querySelector('[aria-controls="comensal-plato-' + elemento.id + '"]');
    if (pildora !== null) {
      pildora.focus();
    }
  }

  document.addEventListener("comensales-cambiados", (evento) => {
    comensales = evento.detail;
    pintarPedido();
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
    pintarMenuPlatos(selectorPlatos, platos, anadirAlPedido, leerSesion() !== null);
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
  buscador.addEventListener("input", cargarPlatos);
  filtroTipo.addEventListener("change", cargarPlatos);
  orden.addEventListener("change", cargarPlatos);

  // Cerrar el selector de platos al hacer clic fuera de él
  document.addEventListener("click", (evento) => {
    if (selectorPlatos.firstChild && !selectorPlatos.contains(evento.target) && !botonAnadirPlato.contains(evento.target)) {
      vaciar(selectorPlatos);
    }
  });

  document.addEventListener("sesion-cambiada", () => {
    if (selectorPlatos.firstChild) {
      cargarPlatos();
    }
  });

  // Si se llega desde el buscador de la cabecera (organizar-pedido.html?q=pizza),
  // se abre el menú de platos ya filtrado con ese texto.
  function aplicarBusquedaDeLaCabecera() {
    const texto = new URLSearchParams(window.location.search).get("q");

    if (texto === null || texto.trim() === "") {
      return;
    }

    buscador.value = texto.trim();
    cargarPlatos();
    buscador.focus();
  }

  cargarTipos();
  cargarComandas();
  aplicarBusquedaDeLaCabecera();
}

export function desmontar() {
  // Los listeners asociados a elementos dentro del contenedor se liberan
  // automáticamente cuando la vista vacía el contenedor al destruirla.
}
