// js/views/home.js - Vista de inicio de Fooddie (SPA)
// Construye el DOM con document.createElement, como se ha hecho en el proyecto.

export function init(contenedor) {
  // Título oculto de accesibilidad
  const h1 = document.createElement("h1");
  h1.className = "visually-hidden";
  h1.textContent = "Fooddie: decidid qué comer en grupo";
  contenedor.appendChild(h1);

  // ---------- Sección: Descubre lo nuevo en comida ----------
  const sectionDiscovery = document.createElement("section");
  sectionDiscovery.className = "section section--discovery";

  const h2Desc = document.createElement("h2");
  h2Desc.className = "section__title";
  h2Desc.textContent = "Descubre lo nuevo en comida";
  sectionDiscovery.appendChild(h2Desc);

  const cardGridDesc = document.createElement("div");
  cardGridDesc.className = "card-grid";

  const platosDestacados = [
    {
      imagen: "img/fotos/11.jpg",
      titulo: "Ramen Tonkotsu Especial",
      texto: "Ramen Ramon estrena caldo de cerdo cocinado a fuego lento, con fideos artesanales, huevo marinado y chashu."
    },
    {
      imagen: "img/fotos/5.jpg",
      titulo: "Smash Burger Doble Bacon",
      texto: "Lo nuevo de Burger Queen: doble carne madurada a la plancha, cheddar fundido y bacon crujiente."
    },
    {
      imagen: "img/fotos/6.jpg",
      titulo: "Tacos al Pastor",
      texto: "Tres tortillas de maíz de Cantina Norte con cerdo adobado, piña asada, cilantro y cebolla."
    },
    {
      imagen: "img/fotos/3.jpg",
      titulo: "Poke Bowl de Salmón y Mango",
      texto: "Aloha Bowl suma a su carta un bowl de arroz de sushi con salmón marinado, aguacate, mango y sésamo."
    }
  ];

  platosDestacados.forEach((plato) => {
    const article = document.createElement("article");
    article.className = "food-card";

    const img = document.createElement("img");
    img.className = "food-card__media";
    img.src = plato.imagen;
    img.alt = "";
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "food-card__body";

    const h3 = document.createElement("h3");
    h3.className = "food-card__title";
    h3.textContent = plato.titulo;

    const p = document.createElement("p");
    p.className = "food-card__text";
    p.textContent = plato.texto;

    body.appendChild(h3);
    body.appendChild(p);
    article.appendChild(img);
    article.appendChild(body);
    cardGridDesc.appendChild(article);
  });

  sectionDiscovery.appendChild(cardGridDesc);
  contenedor.appendChild(sectionDiscovery);

  // ---------- Sección: Acciones rápidas ----------
  const sectionAcciones = document.createElement("section");
  sectionAcciones.className = "section section--actions";
  sectionAcciones.setAttribute("aria-labelledby", "titulo-acciones");

  const h2Acciones = document.createElement("h2");
  h2Acciones.id = "titulo-acciones";
  h2Acciones.className = "visually-hidden";
  h2Acciones.textContent = "¿Qué queréis hacer?";
  sectionAcciones.appendChild(h2Acciones);

  const actionGrid = document.createElement("div");
  actionGrid.className = "action-grid";

  const acciones = [
    {
      imagen: "img/fotos/14.jpg",
      titulo: "ORGANIZAR<br>PEDIDO",
      caption: "Repartid la cuenta sin hacer cuentas",
      href: "/pedido"
    },
    {
      imagen: "img/fotos/17.jpg",
      titulo: "DECIDIR<br>COMIDA",
      caption: "Que el dado decida por el grupo",
      href: "/sorteo"
    },
    {
      imagen: "img/fotos/15.jpg",
      titulo: "MIS<br>COLECCIONES",
      caption: "Tus platos y sitios favoritos",
      href: "/colecciones"
    }
  ];

  acciones.forEach((accion) => {
    const enlace = document.createElement("a");
    enlace.className = "action-card";
    enlace.href = accion.href;

    const media = document.createElement("div");
    media.className = "action-card__media";

    const img = document.createElement("img");
    img.className = "action-card__img";
    img.src = accion.imagen;
    img.alt = "";

    const h3 = document.createElement("h3");
    h3.className = "action-card__title";
    h3.innerHTML = accion.titulo;

    media.appendChild(img);
    media.appendChild(h3);

    const caption = document.createElement("span");
    caption.className = "action-card__caption";
    caption.textContent = accion.caption;

    enlace.appendChild(media);
    enlace.appendChild(caption);
    actionGrid.appendChild(enlace);
  });

  sectionAcciones.appendChild(actionGrid);
  contenedor.appendChild(sectionAcciones);

  // ---------- Sección: Colecciones comunitarias ----------
  const sectionColecciones = document.createElement("section");
  sectionColecciones.className = "section section--collections";

  const h2Colec = document.createElement("h2");
  h2Colec.className = "section__title";
  h2Colec.textContent = "Colecciones destacadas de la comunidad";
  sectionColecciones.appendChild(h2Colec);

  const cardGridColec = document.createElement("div");
  cardGridColec.className = "card-grid";

  const colecciones = [
    {
      imagen: "img/fotos/13.jpg",
      titulo: "Noche de pizza",
      texto: "Las pizzas y entrantes italianos que más se repiten cuando quedamos en casa. 12 platos de 3 sitios."
    },
    {
      imagen: "img/fotos/4.jpg",
      titulo: "Cena ligera",
      texto: "Pokes, ensaladas y bowls para quien no quiere acabar la noche pesado. 9 platos de 4 sitios."
    },
    {
      imagen: "img/fotos/16.jpg",
      titulo: "Picoteo para compartir",
      texto: "Brochetas, nachos, gyozas y salsas: todo lo que va al centro de la mesa. 15 platos de 5 sitios."
    },
    {
      imagen: "img/fotos/9.jpg",
      titulo: "Brunch de domingo",
      texto: "Tostadas, huevos y zumos para las mañanas en grupo después de una noche larga. 10 platos de 3 sitios."
    }
  ];

  colecciones.forEach((coleccion) => {
    const article = document.createElement("article");
    article.className = "food-card";

    const img = document.createElement("img");
    img.className = "food-card__media";
    img.src = coleccion.imagen;
    img.alt = "";
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "food-card__body";

    const h3 = document.createElement("h3");
    h3.className = "food-card__title";
    h3.textContent = coleccion.titulo;

    const p = document.createElement("p");
    p.className = "food-card__text";
    p.textContent = coleccion.texto;

    body.appendChild(h3);
    body.appendChild(p);
    article.appendChild(img);
    article.appendChild(body);
    cardGridColec.appendChild(article);
  });

  sectionColecciones.appendChild(cardGridColec);
  contenedor.appendChild(sectionColecciones);
}

export function destroy(contenedor) {
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
