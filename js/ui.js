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

function crearBoton(texto, accion, id, clase) {
   const boton = document.createElement("button");
   boton.type = "button";
   boton.textContent = texto;
   if (clase) {
      boton.className = clase;
   }
   boton.dataset.accion = accion;
   boton.dataset.id = id;
   return boton;
}

// "1999-12-12" → "12/12/1999"
function fechaLegible(iso) {
   const [anio, mes, dia] = String(iso || "").split("-");
   return dia && mes && anio ? dia + "/" + mes + "/" + anio : "Sin fecha";
}

function crearDato(texto) {
   const dato = document.createElement("p");
   dato.className = "order-card__meta";
   dato.textContent = texto;
   return dato;
}

// Cada usuario es una order-card sin imagen (order-card--text-only):
// nombre, correo, fecha y alergias; Editar en la esquina inferior y el ✕
// (close-button) arriba para borrar, como en los platos.
export function pintarUsuarios(lista, usuarios) {
   vaciar(lista);

   if (usuarios.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "user-grid__empty";
      vacio.textContent = "Todavía no hay usuarios registrados.";
      lista.appendChild(vacio);
      return;
   }

   usuarios.forEach((usuario) => {
      const fila = document.createElement("li");
      fila.className = "user-grid__item";
      const tarjeta = document.createElement("article");
      tarjeta.className = "order-card order-card--text-only";

      const cuerpo = document.createElement("div");
      cuerpo.className = "order-card__body";

      const nombre = document.createElement("h2");
      nombre.className = "order-card__title";
      nombre.textContent = usuario.usuario;

      cuerpo.appendChild(nombre);
      cuerpo.appendChild(crearDato(usuario.email));
      cuerpo.appendChild(crearDato("Nacimiento: " + fechaLegible(usuario.fechaNacimiento)));
      cuerpo.appendChild(crearDato("Alergias: " + (usuario.tieneAlergias && usuario.alergias ? usuario.alergias : "ninguna")));

      const esquina = document.createElement("div");
      esquina.className = "order-card__corner";
      const editar = crearBoton("Editar", "editar", usuario.id, "button button--secondary button--small");
      editar.setAttribute("aria-label", "Editar a " + usuario.usuario);
      esquina.appendChild(editar);

      const borrar = crearBoton("✕", "borrar", usuario.id, "close-button order-card__close");
      borrar.setAttribute("aria-label", "Borrar a " + usuario.usuario);

      tarjeta.appendChild(cuerpo);
      tarjeta.appendChild(esquina);
      tarjeta.appendChild(borrar);
      fila.appendChild(tarjeta);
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

// Textos por defecto: los de Organizar pedido. Decidir comida pasa los suyos
// ("del sorteo") en el último parámetro, así las dos pantallas comparten la tarjeta.
const TEXTOS_PEDIDO = {
   vacio: "Todavía no hay platos en el pedido.",
   lista: "del pedido",
   mostrarCantidad: true,
   // Comensales a los que se puede asignar un plato (además de "Grupo")
   comensales: [],
   alAsignar: null
};

// ---------- Píldora de comensal (owner-menu) ----------
// Patrón de divulgación: botón con aria-expanded + lista de botones.
// Solo puede haber un desplegable abierto; se cierra con Escape, al elegir
// o al pulsar fuera.

let menuAbierto = null;

function cerrarMenuComensal(devolverFoco) {
   if (menuAbierto === null) {
      return;
   }

   const { boton, lista } = menuAbierto;
   lista.hidden = true;
   boton.setAttribute("aria-expanded", "false");
   if (devolverFoco) {
      boton.focus();
   }
   menuAbierto = null;
}

document.addEventListener("click", (evento) => {
   if (menuAbierto !== null && !menuAbierto.raiz.contains(evento.target)) {
      cerrarMenuComensal(false);
   }
});

document.addEventListener("keydown", (evento) => {
   if (evento.key === "Escape" && menuAbierto !== null) {
      cerrarMenuComensal(true);
   }
});

function crearMenuComensal(comanda, comensales, alAsignar) {
   const nombreActual = comanda.esCompartido ? "Grupo" : (comanda.nombreUsuario || String(comanda.usuarioId));
   const idLista = "comensal-plato-" + comanda.id;

   const raiz = document.createElement("div");
   raiz.className = "owner-menu";

   const boton = document.createElement("button");
   boton.type = "button";
   boton.className = "owner-menu__toggle";
   boton.setAttribute("aria-expanded", "false");
   boton.setAttribute("aria-controls", idLista);
   // El nombre visible va primero en el nombre accesible (WCAG 2.5.3)
   boton.setAttribute("aria-label", nombreActual + ": cambiar a quién se asigna " + comanda.plato.nombre);

   const textoBoton = document.createElement("span");
   textoBoton.textContent = nombreActual;
   const flecha = document.createElement("span");
   flecha.setAttribute("aria-hidden", "true");
   flecha.textContent = "▾";
   boton.appendChild(textoBoton);
   boton.appendChild(flecha);

   const lista = document.createElement("ul");
   lista.className = "owner-menu__list";
   lista.id = idLista;
   lista.hidden = true;

   // "Grupo" siempre está; después, los comensales de la lista.
   const opciones = [{ nombre: "Grupo", destino: null, elegida: Boolean(comanda.esCompartido) }].concat(
      comensales.map((comensal) => ({
         nombre: comensal.usuario,
         destino: comensal,
         elegida: !comanda.esCompartido && String(comensal.usuarioId) === String(comanda.usuarioId)
      }))
   );

   opciones.forEach((opcion) => {
      const item = document.createElement("li");
      const botonOpcion = document.createElement("button");
      botonOpcion.type = "button";
      botonOpcion.className = "owner-menu__option";
      botonOpcion.textContent = opcion.nombre;
      if (opcion.elegida) {
         botonOpcion.setAttribute("aria-current", "true");
      }
      botonOpcion.addEventListener("click", () => {
         cerrarMenuComensal(true);
         if (!opcion.elegida && alAsignar) {
            alAsignar(comanda, opcion.destino);
         }
      });
      item.appendChild(botonOpcion);
      lista.appendChild(item);
   });

   boton.addEventListener("click", () => {
      const estabaAbierto = menuAbierto !== null && menuAbierto.lista === lista;
      cerrarMenuComensal(false);

      if (!estabaAbierto) {
         lista.hidden = false;
         boton.setAttribute("aria-expanded", "true");
         menuAbierto = { raiz, boton, lista };
         lista.querySelector("button").focus();
      }
   });

   raiz.appendChild(boton);
   raiz.appendChild(lista);
   return raiz;
}

export function pintarComandas(contenedor, comandas, alMostrarMas, alEliminar, textos = {}) {
   const { vacio: textoVacio, lista, mostrarCantidad, comensales, alAsignar } = { ...TEXTOS_PEDIDO, ...textos };
   menuAbierto = null;
   vaciar(contenedor);

   if (comandas.length === 0) {
      const vacio = document.createElement("p");
      vacio.textContent = textoVacio;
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

      const botonMas = document.createElement("button");
      botonMas.type = "button";
      botonMas.className = "order-card__toggle";
      botonMas.textContent = "Mostrar más";
      botonMas.addEventListener("click", () => alMostrarMas(comanda));

      // Botón de eliminar: el componente close-button (✕), el mismo que
      // quita comensales. El aria-label dice qué plato se quita.
      const botonEliminar = document.createElement("button");
      botonEliminar.type = "button";
      botonEliminar.className = "close-button order-card__close";
      botonEliminar.textContent = "✕";
      botonEliminar.setAttribute("aria-label", "Eliminar " + plato.nombre + " " + lista);
      botonEliminar.addEventListener("click", () => alEliminar(comanda));

      const cantidad = document.createElement("p");
      cantidad.className = "order-card__quantity";
      cantidad.setAttribute("aria-label", "Cantidad: " + comanda.cantidad);
      cantidad.textContent = "x" + comanda.cantidad;

      cuerpo.appendChild(titulo);
      cuerpo.appendChild(meta);
      cuerpo.appendChild(botonMas);
      tarjeta.appendChild(media);
      tarjeta.appendChild(cuerpo);
      // Esquina inferior derecha: cantidad (si se muestra) y píldora del comensal
      const esquina = document.createElement("div");
      esquina.className = "order-card__corner";
      if (mostrarCantidad) {
         esquina.appendChild(cantidad);
      }
      esquina.appendChild(crearMenuComensal(comanda, comensales, alAsignar));
      tarjeta.appendChild(esquina);
      tarjeta.appendChild(botonEliminar);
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
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.title = puedeAnadir ? "" : "Inicia sesión para añadir platos";

      const nombre = document.createElement("span");
      nombre.className = "dish-selector__name";
      nombre.textContent = plato.nombre;

      function seleccionarPlato() {
         if (puedeAnadir) {
            alAnadir(plato);
         }
      }

      item.addEventListener("click", seleccionarPlato);
      item.addEventListener("keydown", (evento) => {
         if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            seleccionarPlato();
         }
      });

      item.appendChild(nombre);
      lista.appendChild(item);
   });

   selector.appendChild(lista);
}

// ---------- Comensales ----------

const formatoEuros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

function euros(cantidad) {
   return cantidad === null ? "—" : formatoEuros.format(cantidad);
}

// Líneas de datos (platos y precios) bajo el nombre de un comensal o del grupo.
function pintarLineas(lista, lineas) {
   vaciar(lista);

   lineas.forEach((texto) => {
      const linea = document.createElement("li");
      linea.textContent = texto;
      lista.appendChild(linea);
   });
}

export function pintarResumenGrupo(lista, grupo) {
   pintarLineas(lista, [
      "Platos: " + grupo.platos,
      "Precio total: " + euros(grupo.total),
      "Precio por persona: " + euros(grupo.porPersona)
   ]);
}

// Lista de comensales de la columna lateral. Cada uno lleva su ✕ (close-button)
// con un aria-label que dice a quién se quita y de dónde ("del pedido", "del sorteo").
export function pintarComensales(lista, comensales, alQuitar, destino, resumenes) {
   vaciar(lista);

   if (comensales.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "diners__empty";
      vacio.textContent = "Todavía no hay comensales. Añádelos con el botón +.";
      lista.appendChild(vacio);
      return;
   }

   comensales.forEach((comensal) => {
      const fila = document.createElement("li");
      fila.className = "diner";

      const datos = document.createElement("div");
      datos.className = "diner__data";

      const nombre = document.createElement("h3");
      nombre.className = "diner__name";
      nombre.textContent = comensal.usuario;

      const botonQuitar = document.createElement("button");
      botonQuitar.type = "button";
      botonQuitar.className = "close-button";
      botonQuitar.textContent = "✕";
      botonQuitar.setAttribute("aria-label", "Quitar a " + comensal.usuario + " " + destino);
      botonQuitar.addEventListener("click", () => alQuitar(comensal));

      const lineas = document.createElement("ul");
      lineas.className = "diner__lines";
      const resumen = resumenes.get(comensal.id);
      pintarLineas(lineas, [
         "Platos: " + resumen.platos,
         "Precio individual: " + euros(resumen.individual),
         "Precio + grupo: " + euros(resumen.conGrupo)
      ]);

      datos.appendChild(nombre);
      datos.appendChild(lineas);
      fila.appendChild(datos);
      fila.appendChild(botonQuitar);
      lista.appendChild(fila);
   });
}

// Desplegable con los usuarios registrados que aún no son comensales.
export function pintarSelectorUsuarios(selector, usuarios, alAnadir, puedeAnadir) {
   vaciar(selector);

   if (usuarios.length === 0) {
      const aviso = document.createElement("p");
      aviso.className = "diner-picker__empty";
      aviso.textContent = "Todos los usuarios registrados ya están en la lista.";
      selector.appendChild(aviso);
      return;
   }

   const lista = document.createElement("ul");
   lista.className = "diner-picker__list";

   usuarios.forEach((usuario) => {
      const item = document.createElement("li");
      item.className = "diner-picker__item";

      const nombre = document.createElement("span");
      nombre.className = "diner-picker__name";
      nombre.textContent = usuario.usuario;

      const botonAnadir = document.createElement("button");
      botonAnadir.type = "button";
      botonAnadir.className = "button button--small";
      botonAnadir.textContent = "Añadir";
      botonAnadir.setAttribute("aria-label", "Añadir a " + usuario.usuario);
      botonAnadir.disabled = !puedeAnadir;
      botonAnadir.title = puedeAnadir ? "" : "Inicia sesión para añadir comensales";
      botonAnadir.addEventListener("click", () => alAnadir(usuario));

      item.appendChild(nombre);
      item.appendChild(botonAnadir);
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
         enlaceEntrar.href = "/login";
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