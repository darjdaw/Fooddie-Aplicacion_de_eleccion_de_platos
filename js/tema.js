const CLAVE = "fooddie-tema";
const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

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
      // Navegador sin almacenamiento: se ignora y se usa el tema del sistema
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

   sistemaOscuro.addEventListener("change", () => pintarBotonTema(boton));
}
