// ==========================================================================
//   tema.js
//   Botón de modo oscuro de la cabecera (.icon-button--theme).
//   El color sale de light-dark() en los tokens: aquí solo se cambia
//   data-theme en <html>, que fija color-scheme (ver _tokens.scss).
//   aria-pressed="true" quiere decir «modo oscuro activado».
// ==========================================================================

const CLAVE = "fooddie-tema";
const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

// Tema que se ve ahora: el elegido o, si no hay, el del sistema
function temaActual() {
   const elegido = document.documentElement.dataset.theme;

   if (elegido === "light" || elegido === "dark") {
      return elegido;
   }

   return sistemaOscuro.matches ? "dark" : "light";
}

function pintarBotonTema(boton) {
   const oscuro = temaActual() === "dark";
   boton.setAttribute("aria-pressed", oscuro ? "true" : "false");
}

function guardarTema(tema) {
   try {
      localStorage.setItem(CLAVE, tema);
   } catch (error) {
      // Sin almacenamiento el cambio dura hasta recargar
   }
}

export function iniciarTema() {
   const boton = document.querySelector(".icon-button--theme");

   if (boton === null) {
      return;
   }

   pintarBotonTema(boton);

   boton.addEventListener("click", () => {
      const nuevo = temaActual() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nuevo;
      guardarTema(nuevo);
      pintarBotonTema(boton);
   });

   // Si la persona no ha elegido y cambia el tema del sistema, el botón lo sigue
   sistemaOscuro.addEventListener("change", () => pintarBotonTema(boton));
}
