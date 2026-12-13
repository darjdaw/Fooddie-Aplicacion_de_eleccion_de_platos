// ui.js: todo lo que se pinta en pantalla. Los demás módulos piden los datos
// y deciden qué mostrar; aquí se construye el DOM.

// ---------- Utilidades generales ----------

export function vaciar(elemento) {
   while (elemento.firstChild) {
      elemento.removeChild(elemento.firstChild);
   }
}

export function mostrarEstado(elemento, texto) {
   elemento.textContent = texto;
}

export function ocultar(elemento) {
   elemento.hidden = true;
}

// ---------- Formularios ----------

export function mostrarError(campo, mensaje) {
   const spanError = document.getElementById("error-" + campo.id);

   if (mensaje === null) {
      spanError.textContent = "";
      campo.setAttribute("aria-invalid", "false");
   } else {
      spanError.textContent = mensaje;
      campo.setAttribute("aria-invalid", "true");
   }
}

export function mostrarContador(elemento, escritos, minimo, maximo) {
   elemento.textContent = escritos + " / " + maximo + " caracteres (mínimo " + minimo + ")";
}

export function mostrarCampoAlergias(campoAlergias, alergias, marcado) {
   campoAlergias.hidden = !marcado;
   alergias.required = marcado;

   if (!marcado) {
      alergias.value = "";
      mostrarError(alergias, null);
   }
}

export function rellenarFormularioUsuario(elementos, usuarioGuardado) {
   elementos.usuario.value = usuarioGuardado.usuario;
   elementos.email.value = usuarioGuardado.email;
   elementos.fechaNacimiento.value = usuarioGuardado.fechaNacimiento;
   elementos.condiciones.checked = usuarioGuardado.condiciones;
   elementos.tieneAlergias.checked = usuarioGuardado.tieneAlergias === true;
   elementos.alergias.value = usuarioGuardado.alergias || "";
}

export function activarModoEdicion(titulo, botonGuardar) {
   titulo.textContent = "Editar usuario";
   botonGuardar.textContent = "Guardar cambios";
}

// ---------- Usuarios ----------

function crearBoton(texto, accion, id) {
   const boton = document.createElement("button");
   boton.type = "button";
   boton.textContent = texto;
   boton.dataset.accion = accion;
   boton.dataset.id = id;
   return boton;
}

export function pintarUsuarios(lista, usuarios) {
   vaciar(lista);

   if (usuarios.length === 0) {
      const vacio = document.createElement("li");
      vacio.textContent = "Todavía no hay usuarios registrados.";
      lista.appendChild(vacio);
      return;
   }

   usuarios.forEach((usuario) => {
      const fila = document.createElement("li");

      const datos = document.createElement("span");
      datos.textContent = usuario.usuario + " · " + usuario.email + " · " + usuario.fechaNacimiento;

      fila.appendChild(datos);
      fila.appendChild(crearBoton("Editar", "editar", usuario.id));
      fila.appendChild(crearBoton("Borrar", "borrar", usuario.id));
      lista.appendChild(fila);
   });
}

// ---------- Mensajes ----------

export function pintarMensajes(lista, mensajes, motivos) {
   vaciar(lista);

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
         + motivos[mensaje.motivo] + " · " + mensaje.fechaEnvio;

      const texto = document.createElement("p");
      texto.textContent = mensaje.mensaje;

      fila.appendChild(cabecera);
      fila.appendChild(texto);
      fila.appendChild(crearBoton("Borrar", "borrar", mensaje.id));
      lista.appendChild(fila);
   });
}

// ---------- Pedido ----------

export function pintarComandas(contenedor, comandas, alMostrarMas, alEliminar) {
   vaciar(contenedor);

   if (comandas.length === 0) {
      const vacio = document.createElement("p");
      vacio.textContent = "Todavía no hay platos en el pedido.";
      contenedor.appendChild(vacio);
      return;
   }

   comandas.forEach((comanda) => {
      const { plato } = comanda;
      const tarjeta = document.createElement("article");
      tarjeta.className = "order-card";

      const media = document.createElement("div");
      media.className = "order-card__media";
      if (plato.imagenUrl) {
         const imagen = document.createElement("img");
         imagen.className = "order-card__img";
         imagen.src = plato.imagenUrl;
         imagen.alt = "";
         media.appendChild(imagen);
      }

      const cuerpo = document.createElement("div");
      cuerpo.className = "order-card__body";

      const titulo = document.createElement("h2");
      titulo.className = "order-card__title";
      titulo.textContent = plato.nombre;

      const meta = document.createElement("p");
      meta.className = "order-card__meta";
      meta.textContent = [plato.tipo, plato.sitio].filter(Boolean).join(" · ");

      const usuario = document.createElement("p");
      usuario.className = "order-card__meta";
      const destino = comanda.esCompartido ? "Grupo" : (comanda.nombreUsuario || comanda.usuarioId);
      usuario.textContent = "Para: " + destino;

      const botonMas = document.createElement("button");
      botonMas.type = "button";
      botonMas.className = "order-card__toggle";
      botonMas.textContent = "Mostrar más";
      botonMas.addEventListener("click", () => alMostrarMas(comanda));

      // Botón de eliminar: reutiliza el componente button (variantes
      // --secondary y --small). El aria-label dice qué plato se quita.
      const botonEliminar = document.createElement("button");
      botonEliminar.type = "button";
      botonEliminar.className = "button button--secondary button--small";
      botonEliminar.textContent = "Eliminar";
      botonEliminar.setAttribute("aria-label", "Eliminar " + plato.nombre + " del pedido");
      botonEliminar.addEventListener("click", () => alEliminar(comanda));

      const cantidad = document.createElement("p");
      cantidad.className = "order-card__quantity";
      cantidad.setAttribute("aria-label", "Cantidad: " + comanda.cantidad);
      cantidad.textContent = "x" + comanda.cantidad;

      cuerpo.appendChild(titulo);
      cuerpo.appendChild(meta);
      cuerpo.appendChild(usuario);
      cuerpo.appendChild(botonMas);
      cuerpo.appendChild(botonEliminar);
      tarjeta.appendChild(media);
      tarjeta.appendChild(cuerpo);
      tarjeta.appendChild(cantidad);
      contenedor.appendChild(tarjeta);
   });
}

export function pintarMenuPlatos(selector, platos, alAnadir, puedeAnadir) {
   vaciar(selector);

   if (platos.length === 0) {
      selector.textContent = "No se ha encontrado ningún plato con esos criterios.";
      return;
   }

   const lista = document.createElement("ul");
   lista.className = "dish-selector__list";

   platos.forEach((plato) => {
      const item = document.createElement("li");
      item.className = "dish-selector__item";

      const nombre = document.createElement("span");
      nombre.className = "dish-selector__name";
      nombre.textContent = plato.nombre;

      const botonSeleccionar = document.createElement("button");
      botonSeleccionar.type = "button";
      botonSeleccionar.className = "button button--small";
      botonSeleccionar.textContent = "Añadir";
      botonSeleccionar.disabled = !puedeAnadir;
      botonSeleccionar.title = puedeAnadir ? "" : "Inicia sesión para añadir platos";
      botonSeleccionar.addEventListener("click", () => alAnadir(plato));

      item.appendChild(nombre);
      item.appendChild(botonSeleccionar);
      lista.appendChild(item);
   });

   selector.appendChild(lista);
}

export function pintarOpcionesTipo(select, platos) {
   const tipos = [...new Set(platos.map((plato) => plato.tipo))].sort();

   tipos.forEach((tipo) => {
      const opcion = document.createElement("option");
      opcion.value = tipo;
      opcion.textContent = tipo;
      select.appendChild(opcion);
   });
}

export function abrirFichaPlato(comanda) {
   const fichaAnterior = document.getElementById("ficha-plato-overlay");
   if (fichaAnterior) {
      fichaAnterior.remove();
   }

   const { plato } = comanda;

   const overlay = document.createElement("div");
   overlay.id = "ficha-plato-overlay";
   overlay.className = "modal";

   const ficha = document.createElement("article");
   ficha.className = "dish-detail";
   ficha.setAttribute("role", "dialog");
   ficha.setAttribute("aria-modal", "true");
   ficha.setAttribute("aria-labelledby", "ficha-plato-titulo");

   const botonCerrar = document.createElement("button");
   botonCerrar.type = "button";
   botonCerrar.className = "dish-detail__close";
   botonCerrar.textContent = "×";
   botonCerrar.setAttribute("aria-label", "Cerrar ficha del plato");
   botonCerrar.addEventListener("click", () => overlay.remove());

   ficha.appendChild(botonCerrar);

   if (plato.imagenUrl) {
      const imagen = document.createElement("img");
      imagen.className = "dish-detail__img";
      imagen.src = plato.imagenUrl;
      imagen.alt = plato.nombre;
      ficha.appendChild(imagen);
   }

   const nombre = document.createElement("h2");
   nombre.className = "dish-detail__title";
   nombre.id = "ficha-plato-titulo";
   nombre.textContent = plato.nombre;

   const sitioYTipo = document.createElement("p");
   sitioYTipo.className = "dish-detail__meta";
   sitioYTipo.textContent = plato.sitio + " · " + plato.tipo;

   const precio = document.createElement("p");
   precio.className = "dish-detail__price";
   precio.textContent = "Precio: " + Number(plato.precio).toFixed(2) + " €";

   const descripcion = document.createElement("p");
   descripcion.className = "dish-detail__text";
   descripcion.textContent = plato.descripcion;

   ficha.appendChild(nombre);
   ficha.appendChild(sitioYTipo);
   ficha.appendChild(precio);
   ficha.appendChild(descripcion);

   if (Array.isArray(plato.etiquetas) && plato.etiquetas.some((etiqueta) => etiqueta)) {
      const contenedorEtiquetas = document.createElement("div");
      contenedorEtiquetas.className = "dish-detail__tags";

      plato.etiquetas.forEach((etiqueta) => {
         if (etiqueta) {
            const chip = document.createElement("span");
            chip.className = "chip";
            chip.textContent = "#" + etiqueta;
            contenedorEtiquetas.appendChild(chip);
         }
      });

      ficha.appendChild(contenedorEtiquetas);
   }

   overlay.appendChild(ficha);
   document.body.appendChild(overlay);
   botonCerrar.focus();
}

export function alternarMenu(boton, menu) {
   menu.hidden = !menu.hidden;
   boton.setAttribute("aria-expanded", !menu.hidden);
}

// ---------- Ayuda ----------

export function mostrarAyuda(panel, texto) {
   panel.hidden = false;
   panel.textContent = texto;
}

export function pintarSesion(sesion) {
   const texto = document.querySelector(".header__welcome");

   if (texto === null) {
      return;
   }

   let botonSalir = document.getElementById("btn-cerrar-sesion");
   let enlaceEntrar = document.getElementById("enlace-iniciar-sesion");

   if (sesion === null) {
      texto.textContent = "No has iniciado sesión";

      if (botonSalir !== null) {
         botonSalir.remove();
      }

      if (enlaceEntrar === null) {
         enlaceEntrar = document.createElement("a");
         enlaceEntrar.id = "enlace-iniciar-sesion";
         enlaceEntrar.className = "header__session";
         enlaceEntrar.href = "login-screen.html";
         enlaceEntrar.textContent = "Iniciar sesión";
         texto.after(enlaceEntrar);
      }
      return;
   }

   texto.textContent = "Bienvenido, " + sesion.usuario;

   if (enlaceEntrar !== null) {
      enlaceEntrar.remove();
   }

   if (botonSalir === null) {
      botonSalir = document.createElement("button");
      botonSalir.type = "button";
      botonSalir.id = "btn-cerrar-sesion";
      botonSalir.className = "header__session";
      botonSalir.textContent = "Cerrar sesión";
      texto.after(botonSalir);
   }
}