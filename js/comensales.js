// ---------- Vista: Comensales ----------
// Se monta desde js/views/pedido.js o js/views/sorteo.js pasando el contenedor DOM.

import { obtenerTodos, crear, borrar } from "./almacen.js";
import { vaciar, mostrarEstado, pintarComensales, pintarSelectorUsuarios, pintarResumenGrupo } from "./ui.js";
import { leerSesion } from "./sesion.js";

export function montar(contenedor) {
  const bloque = contenedor.querySelector(".diners[data-lista]");
  if (bloque === null) {
    return;
  }

  // ---------- Cálculos ----------
  // Cada plato cuesta precio × cantidad. Los del Grupo (esCompartido) se
  // reparten a partes iguales entre los comensales de la lista.
  function costeDe(plato) {
    return (Number(plato.plato.precio) || 0) * (Number(plato.cantidad) || 1);
  }

  function unidadesDe(plato) {
    return Number(plato.cantidad) || 1;
  }

  function sumar(lista, medida) {
    return lista.reduce((total, plato) => total + medida(plato), 0);
  }

  function calcularResumen(comensales, platos) {
    // "Grupo" es un comensal más, que siempre está: tiene los platos compartidos.
    const delGrupo = platos.filter((plato) => plato.esCompartido);
    const costeGrupo = sumar(delGrupo, costeDe);
    const parteDelGrupo = comensales.length > 0 ? costeGrupo / comensales.length : null;

    const porComensal = new Map();
    comensales.forEach((comensal) => {
      const suyos = platos.filter(
        (plato) => !plato.esCompartido && String(plato.usuarioId) === String(comensal.usuarioId)
      );
      const individual = sumar(suyos, costeDe);

      porComensal.set(comensal.id, {
        platos: sumar(suyos, unidadesDe),
        individual,
        conGrupo: individual + (parteDelGrupo || 0)
      });
    });

    return {
      porComensal,
      grupo: {
        platos: sumar(delGrupo, unidadesDe),
        total: costeGrupo,
        porPersona: parteDelGrupo
      }
    };
  }

  const nombreLista = bloque.dataset.lista;
  const destino = "del " + nombreLista;
  const listado = contenedor.querySelector("#listado-comensales");
  const botonAnadir = contenedor.querySelector("#btn-anadir-comensal");
  const selector = contenedor.querySelector("#selector-comensales");
  const estado = contenedor.querySelector("#estado-comensales");
  const resumenGrupo = contenedor.querySelector("#resumen-grupo");

  if (!listado || !botonAnadir || !selector || !estado || !resumenGrupo) {
    return;
  }

  let comensales = [];
  let platos = [];

  function avisarCambio() {
    document.dispatchEvent(new CustomEvent("comensales-cambiados", { detail: comensales }));
  }

  function pintar() {
    const resumen = calcularResumen(comensales, platos);
    pintarComensales(listado, comensales, quitarComensal, destino, resumen.porComensal);
    pintarResumenGrupo(resumenGrupo, resumen.grupo);
  }

  async function cargarComensales() {
    const parametros = new URLSearchParams({ lista: nombreLista });

    try {
      comensales = await obtenerTodos("comensales", parametros);
    } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los comensales. Comprueba que el servidor está en marcha.");
      return;
    }

    mostrarEstado(estado, "");
    pintar();
    avisarCambio();
  }

  async function mostrarUsuarios() {
    let usuarios;

    try {
      usuarios = await obtenerTodos("usuarios");
    } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los usuarios.");
      return;
    }
    const libres = usuarios.filter(
      (usuario) => !comensales.some((comensal) => String(comensal.usuarioId) === String(usuario.id))
    );

    mostrarEstado(estado, "");
    pintarSelectorUsuarios(selector, libres, anadirComensal, leerSesion() !== null);
  }

  async function alternarSelector() {
    if (selector.firstChild) {
      vaciar(selector);
      botonAnadir.setAttribute("aria-expanded", "false");
      return;
    }

    await mostrarUsuarios();
    botonAnadir.setAttribute("aria-expanded", "true");
  }

  async function anadirComensal(usuario) {
    if (leerSesion() === null) {
      mostrarEstado(estado, "Inicia sesión para añadir comensales.");
      return;
    }

    try {
      // No se envía id: lo genera json-server.
      const nuevo = await crear("comensales", {
        usuarioId: usuario.id,
        usuario: usuario.usuario,
        lista: nombreLista
      });
      comensales.push(nuevo);
    } catch (error) {
      mostrarEstado(estado, "No se pudo añadir el comensal. Inténtalo de nuevo.");
      return;
    }

    pintar();
    avisarCambio();
    vaciar(selector);
    botonAnadir.setAttribute("aria-expanded", "false");
    mostrarEstado(estado, "");
  }

  async function quitarComensal(comensal) {
    if (leerSesion() === null) {
      mostrarEstado(estado, "Inicia sesión para quitar comensales.");
      return;
    }

    try {
      await borrar("comensales", comensal.id);
    } catch (error) {
      mostrarEstado(estado, "No se pudo quitar el comensal. Inténtalo de nuevo.");
      return;
    }

    comensales = comensales.filter((otro) => otro.id !== comensal.id);
    pintar();
    avisarCambio();

    if (selector.firstChild) {
      mostrarUsuarios();
    }

    mostrarEstado(estado, comensal.usuario + " quitado " + destino + ".");
  }

  botonAnadir.addEventListener("click", alternarSelector);

  document.addEventListener("platos-cambiados", (evento) => {
    platos = evento.detail;
    pintar();
  });

  document.addEventListener("sesion-cambiada", () => {
    if (selector.firstChild) {
      mostrarUsuarios();
    }
  });

  cargarComensales();
}

export function desmontar() {
  // Los listeners asociados a elementos dentro del contenedor se liberan
  // automáticamente cuando la vista vacía el contenedor al destruirla.
}
