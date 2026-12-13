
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
