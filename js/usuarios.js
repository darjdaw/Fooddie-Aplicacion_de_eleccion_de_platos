import { obtenerTodos, borrar } from "./almacen.js";
import { vaciar, mostrarEstado, pintarUsuarios } from "./ui.js";

const lista = document.getElementById("lista-usuarios");
const estado = document.getElementById("estado-lista");

async function cargarUsuarios() {
   vaciar(lista);
   mostrarEstado(estado, "Cargando usuarios...");

   let usuarios;
   try {
      usuarios = await obtenerTodos("usuarios");
   } catch (error) {
      mostrarEstado(estado, "No se pudieron cargar los usuarios. Comprueba que el servidor está en marcha.");
      return;
   }

   mostrarEstado(estado, "");
   pintarUsuarios(lista, usuarios);
}

lista.addEventListener("click", async (evento) => {
   const boton = evento.target.closest("button");

   if (boton === null || !lista.contains(boton)) {
      return;
   }

   const id = boton.dataset.id;
   const accion = boton.dataset.accion;

   if (accion === "editar") {
      window.location.href = "registro.html?id=" + id;
   } else if (accion === "borrar") {
      const confirmado = confirm("¿Estás seguro de que quieres borrar este usuario?");

      if (confirmado) {
         try {
            await borrar("usuarios", id);
            await cargarUsuarios();
         } catch (error) {
            mostrarEstado(estado, "No se pudo borrar el usuario. Inténtalo de nuevo.");
         }
      }
   }
});

cargarUsuarios();
