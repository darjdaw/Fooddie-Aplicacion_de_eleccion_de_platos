Documentación de uso de IA en el proyecto

# DIW

### Usuario con diversidad funcional
    Planteame un perfil de uso de una persona con diversidad funcional usando una aplicacion de organizacion de pedidos de comida en grupo. Edad, tipo de diversidad
    funcional y plantea brevemente desafíos que esta persona tendrá que afrontar a usar una aplicación móvil sea cual sea su objetivo.

### Tabla restricciones
    Prompt:  Las restricciones, que son los límites con los que tienes que trabajar: los tecnológicos (los del proyecto que coordinamos con DWEC y DWES),
    los de tiempo y los que imponen tus propias personas, como los dispositivos que usan, la conexión a internet que tienen o las tecnologías de apoyo que necesitan.
    Incluye también al menos una restricción ambiental, por ejemplo un peso máximo por página pensado para la persona que tiene peor conexión.
    
    Plantéame una plantilla de restricciones en base a estos criterios, de forma breve y sin entrar en mucho detalle, siendo posible analizarla en menos de 1 minuto 


### Modo oscuro
     Prompt: Usando como referencia la variable que he creado de la pantalla principal en modo oscuro, compárala con la versión original y define las variables para us reutilización.


### Reset, estilos de etiquetas, objetos
Escribe el reset, los estilos de las etiquetas y los objetos (contenedor, pila, cuadrícula). A que se refiere con eso? redactame un ejemplo y comparámelo con estas pantallas (Captura de pantalla de una pantalla principal)

### Carpeta de imágenes en la raíz (img/)
    Prompt: Vamos a mover entonces primero la localización de la carpeta de imágenes. Documéntalo en el changelog.

    Cambio: la Órbita 3 pide la estructura mi-aplicacion/img/ en la raíz, y las imágenes estaban en src/img/.
    - Se mueve la carpeta con git mv src/img img (se conserva el historial de cada imagen) y desaparece src/.
    - Se cambian todas las rutas src/img/ por img/ en los HTML (index, contacto, decidir-comida, mensajes,
      mis-colecciones, organizar-pedido, usuarios), en db.json (imagenUrl de los platos) y en los iconos
      de scss/components/_field.scss (url("../img/...")).
    - Se recompila css/main.css con npm run sass.
    - Comprobado: no queda ninguna ruta src/img y ninguna pantalla da errores 404 de imágenes.
    Uso de IA: Claude ha hecho el cambio de rutas y la comprobación; el código lo he revisado y subido yo.

# DWEC

### Entidades plato y comanda

Q: 
como plantearias luego la implementacion de esta clase plato en la gestion de orden del pedido? 
ahi se podria pedir varias veces el plato, y habria que determinar quien lo pide, cantidad, si es compartido no. 
Como lo deberia hacer, creeando otra entidad que herede de plato? 
A: 
No conviene usar herencia (extends Plato) en este caso, sino composición (crear una clase separada que contenga una referencia al Plato).
Si heredaras de Plato, estarías duplicando todos los datos del producto (nombre, foto, descripción, restaurante) cada vez que un usuario distinto lo pida o cambie la cantidad. 
En cambio, al separar el catálogo (Plato) de la línea del pedido (Comanda), mantienes los datos limpios y evitas inconsistencias si el precio o el nombre del plato cambian.

Entidad Comanda como instancia de plato, como aparecería representada al añadir un plato a un pedido, pudiendo ser añadido mas de una vez y asignándole comensales.

### id de plato y uso de Mongo

Q: 
Explicame la conectividad de la id del plato en detalle como se ha planteado en la clase.
class Plato {
   constructor({ id, nombre, descripcion, imagenUrl, precio, tipo, sitio, etiquetas = [] }) {
      this.id = id; String
      this.nombre = nombre; String
      this.descripcion = descripcion; String
      this.imagenUrl = imagenUrl; String
      this.precio = precio; Number
      this.tipo = tipo; String
      this.sitio = sitio; String
      this.etiquetas = etiquetas; String array
   }
}
Para uso en una base de datos NoSQL (MongoDB). Como enlazo las id de plato a las id generadas en Mongo?

A:
Para conectar tu clase Plato (donde manejas una propiedad this.id de tipo String) con las claves nativas generadas por MongoDB (que usa _id de tipo ObjectId), 
necesitas establecer un puente de conversión en ambas direcciones: cuando los datos viajan de MongoDB hacia tu aplicación (lectura) y cuando viajan de tu aplicación hacia MongoDB (escritura).
El problema técnico: this.id (String) vs _id (ObjectId)
En tu frontend o lógica de negocio de Fooddie, tu clase espera recibir un campo llamado id como texto plano ("673e1a2b4f1a2c001c8e4b1a"). Sin embargo, MongoDB tiene dos particularidades:
   Nombre del campo: MongoDB siempre nombra a su clave primaria _id (con guion bajo).
   Tipo de dato: En la base de datos no es un texto, sino un objeto binario especial llamado ObjectId. Cuando viaja por red en formato JSON (desde una API REST), ese ObjectId se serializa automáticamente a un String, 
   pero sigue conservando el nombre de propiedad _id.



