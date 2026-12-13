// js/views/colecciones.js - Vista de Mis colecciones (SPA)
// Inyecta el HTML de la pantalla de colecciones.

let estaMontado = false;

export function init(contenedor) {
  const main = document.createElement("main");
  main.className = "page-main container stack stack--page";

  // ---------- Sección: Tus colecciones ----------
  const seccionTusColecciones = document.createElement("section");
  seccionTusColecciones.setAttribute("aria-labelledby", "titulo-tus-colecciones");

  const headingGroup = document.createElement("div");
  headingGroup.className = "section__heading-group";

  const h1 = document.createElement("h1");
  h1.id = "titulo-tus-colecciones";
  h1.className = "section__title section__title--left";
  h1.textContent = "Tus colecciones";

  const subtitulo = document.createElement("p");
  subtitulo.className = "section__subtitle";
  subtitulo.textContent = "Guarda tus platos y sitios favoritos en colecciones y usadlas para sortear qué pedís.";

  headingGroup.appendChild(h1);
  headingGroup.appendChild(subtitulo);

  const collectionGrid = document.createElement("div");
  collectionGrid.className = "collection-grid";

  const coleccionesTuyas = [
    {
      imagen: "img/fotos/5.jpg",
      titulo: "Hamburguesas",
      tags: "#hamburguesa #rápida #bacon"
    },
    {
      imagen: "img/fotos/13.jpg",
      titulo: "Noches de pizza",
      tags: "#pizza #compartir #italiana"
    },
    {
      imagen: "img/fotos/7.jpg",
      titulo: "Italiano de siempre",
      tags: "#pasta #pizza #trufa"
    },
    {
      imagen: "img/fotos/16.jpg",
      titulo: "Para picar",
      tags: "#entrante #compartir #picante"
    }
  ];

  coleccionesTuyas.forEach((coleccion) => {
    const article = document.createElement("article");
    article.className = "collection-card";

    const img = document.createElement("img");
    img.className = "collection-card__img";
    img.src = coleccion.imagen;
    img.alt = "";
    img.loading = "lazy";

    const h3 = document.createElement("h3");
    h3.className = "collection-card__title";
    h3.textContent = coleccion.titulo;

    const tags = document.createElement("p");
    tags.className = "collection-card__tags";
    tags.textContent = coleccion.tags;

    article.appendChild(img);
    article.appendChild(h3);
    article.appendChild(tags);
    collectionGrid.appendChild(article);
  });

  const btnCrear = document.createElement("button");
  btnCrear.type = "button";
  btnCrear.className = "add-card";
  btnCrear.setAttribute("aria-label", "Crear una colección nueva");

  const iconoCrear = document.createElement("img");
  iconoCrear.src = "img/btn-add.svg";
  iconoCrear.alt = "";
  iconoCrear.className = "add-card__icon";
  btnCrear.appendChild(iconoCrear);

  collectionGrid.appendChild(btnCrear);

  seccionTusColecciones.appendChild(headingGroup);
  seccionTusColecciones.appendChild(collectionGrid);

  // ---------- Sección: Colecciones de la comunidad ----------
  const seccionComunidad = document.createElement("section");
  seccionComunidad.setAttribute("aria-labelledby", "titulo-comunidad");

  const headerComunidad = document.createElement("div");
  headerComunidad.className = "section__header";

  const headingGroupComunidad = document.createElement("div");
  headingGroupComunidad.className = "section__heading-group";

  const h2Comunidad = document.createElement("h2");
  h2Comunidad.id = "titulo-comunidad";
  h2Comunidad.className = "section__title section__title--left";
  h2Comunidad.textContent = "Colecciones de la comunidad";

  const chipList = document.createElement("ul");
  chipList.className = "chip-list";
  chipList.setAttribute("aria-label", "Filtros activos");

  const chip = document.createElement("li");
  chip.className = "chip";
  chip.textContent = "#compartir";

  chipList.appendChild(chip);

  const filter = document.createElement("div");
  filter.className = "filter";

  const labelFiltro = document.createElement("label");
  labelFiltro.for = "filtro-comunidad";
  labelFiltro.className = "filter__label";
  labelFiltro.textContent = "Añadir filtro:";

  const inputFiltro = document.createElement("input");
  inputFiltro.type = "search";
  inputFiltro.id = "filtro-comunidad";
  inputFiltro.className = "filter__input";
  inputFiltro.placeholder = "Buscar...";

  filter.appendChild(labelFiltro);
  filter.appendChild(inputFiltro);

  headerComunidad.appendChild(headingGroupComunidad);
  headerComunidad.appendChild(filter);

  headingGroupComunidad.appendChild(h2Comunidad);
  headingGroupComunidad.appendChild(chipList);

  const cardGridComunidad = document.createElement("div");
  cardGridComunidad.className = "card-grid";

  const coleccionesComunidad = [
    {
      imagen: "img/fotos/14.jpg",
      titulo: "Cena de amigos",
      texto: "Platos para pedir al centro y que nadie se quede con hambre. 14 platos de 4 sitios."
    },
    {
      imagen: "img/fotos/17.jpg",
      titulo: "Tapas de siempre",
      texto: "Croquetas, aceitunas, montaditos y otras tapas para picar sin prisa. 18 platos de 6 sitios."
    },
    {
      imagen: "img/fotos/16.jpg",
      titulo: "Barbacoa del sábado",
      texto: "Brochetas, costillas y salsas para cuando apetece algo a la brasa. 11 platos de 3 sitios."
    },
    {
      imagen: "img/fotos/10.jpg",
      titulo: "Ensaladas de verano",
      texto: "Ensaladas frescas y completas para los días de calor. 8 platos de 3 sitios."
    }
  ];

  coleccionesComunidad.forEach((coleccion) => {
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
    cardGridComunidad.appendChild(article);
  });

  seccionComunidad.appendChild(headerComunidad);
  seccionComunidad.appendChild(cardGridComunidad);

  main.appendChild(seccionTusColecciones);
  main.appendChild(seccionComunidad);

  contenedor.appendChild(main);

  estaMontado = true;
}

export function destroy(contenedor) {
  estaMontado = false;
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}
