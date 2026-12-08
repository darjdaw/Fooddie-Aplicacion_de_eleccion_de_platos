const URL_API = "http://localhost:3000";

async function peticion(ruta, opciones, descripcion) {
   const respuesta = await fetch(URL_API + ruta, opciones);

   if (!respuesta.ok) {
      throw new Error("Error " + respuesta.status + " al " + descripcion);
   }

   return respuesta;
}

export async function obtenerTodos(coleccion, parametros) {
   const consulta = parametros ? "?" + parametros.toString() : "";
   const respuesta = await peticion("/" + coleccion + consulta, { method: "GET" }, "leer " + coleccion);

   return respuesta.json();
}

export async function obtenerPorId(coleccion, id) {
   const respuesta = await fetch(URL_API + "/" + coleccion + "/" + id);

   if (respuesta.status === 404) {
      return null;
   }

   if (!respuesta.ok) {
      throw new Error("Error " + respuesta.status + " al leer " + coleccion);
   }

   return respuesta.json();
}

export async function crear(coleccion, dato) {
   const respuesta = await peticion("/" + coleccion, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dato)
   }, "crear en " + coleccion);

   return respuesta.json();
}

export async function actualizar(coleccion, id, dato) {
   const respuesta = await peticion("/" + coleccion + "/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dato)
   }, "actualizar en " + coleccion);

   return respuesta.json();
}

export async function borrar(coleccion, id) {
   await peticion("/" + coleccion + "/" + id, { method: "DELETE" }, "borrar en " + coleccion);

   return true;
}
