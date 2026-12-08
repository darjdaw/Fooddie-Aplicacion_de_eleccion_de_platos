const CLAVE = "sesion";

export function guardarSesion(usuario) {
   sessionStorage.setItem(CLAVE, JSON.stringify({ id: usuario.id, usuario: usuario.usuario }));
}

export function leerSesion() {
   const texto = sessionStorage.getItem(CLAVE);

   if (texto === null) {
      return null;
   }

   try {
      return JSON.parse(texto);
   } catch (error) {
      return null;
   }
}

export function borrarSesion() {
   sessionStorage.removeItem(CLAVE);
}