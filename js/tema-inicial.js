// ==========================================================================
//   tema-inicial.js
//   Se carga en el <head> como script normal (no módulo), antes que el CSS,
//   para poner el tema guardado ANTES de pintar la página: así no hay un
//   destello del modo claro al entrar en modo oscuro.
//   Sin tema guardado no hace nada y la página sigue al sistema.
// ==========================================================================

(function () {
   let tema = null;

   try {
      tema = localStorage.getItem("fooddie-tema");
   } catch (error) {
      // Navegador sin almacenamiento: se queda el tema del sistema
   }

   if (tema === "light" || tema === "dark") {
      document.documentElement.dataset.theme = tema;
   }
})();
