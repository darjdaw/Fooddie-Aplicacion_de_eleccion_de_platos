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


### Página de componentes (componentes.html) a partir de los tokens (12 dic)
    Prompt: Vamos crear componentes.html con todos los componentes, sus
    variantes y sus estados en modo claro y oscuro, usando solo los objetos y componentes que ya hay.
    Después, varias peticiones cortas sobre lo que veía en la página, una por cambio, cada una en su zip.

    Respuesta: una página en la raíz con la misma plantilla que el resto de pantallas (header, page-main,
    footer). Todo sale de los tokens del proyecto.
    - Cada componente aparece dos veces, en un panel con data-theme="light" y otro con data-theme="dark".
      Como los colores semánticos usan light-dark(), fijar color-scheme en el panel pinta todo lo de
      dentro en ese modo. Para eso la regla de data-theme de settings/_tokens.scss deja de limitarse a :root.
    - Hover, foco y pulsado se ven fijos con el atributo data-state. Los mixins hover, focus-visible y
      active de tools/_mixins.scss escriben la pseudoclase y el atributo en la misma regla, así que lo que
      se ve es el estado real. Desactivado, error, abierto, activado y página actual usan los atributos de
      verdad (disabled, aria-invalid, aria-expanded, aria-pressed, aria-current).
    - Objetos: se enseñan container, stack, grid y el objeto nuevo cluster (fila que baja de línea).
      grid tiene la variante --auto para poner los dos modos lado a lado.
    - Componente nuevo showcase (solo para esta página): panel, nombre del modo, figura con su pie y
      marco para el menú desplegable, con sus propios tokens de componente.
    - Validada en el W3C (vnu) sin errores ni avisos.

    Cambios realizados (en el orden de las entregas):
    - Antes de la página, restos del bloque 3: el buscador lleva la mezcla BEM header__search, así la
      cabecera ya no da estilo a .search; _page.scss pasa a _page-main.scss; se quita .button--primary,
      que repetía .button (sin modificador es el botón principal).
    - stack: el hueco por defecto se declara en cada .stack; antes una pila dentro de .stack--page
      heredaba sus 80px.
    - Estados reales: se quitan de la página los que no existen en la aplicación (menú con un enlace
      marcado que parecía la página activa, desactivado de icon-button, add-button y campos,
      section__title--right) y su CSS y tokens. Se queda el foco de teclado: lo comprobé con Tab en
      cuatro pantallas y funciona en todo lo que se puede pulsar.
    - Menú hamburguesa (cambia en todas las pantallas):
      - Hover con el color principal: red-350 con texto gray-950 en oscuro (6,05:1); en claro red-900 con
        texto blanco (13,5:1), porque con red-500 ningún texto llega a 4,5:1.
      - Foco: red-900 en claro y mostaza en oscuro (6,0:1), además del anillo.
      - Sombra paralela mostaza en oscuro: la de antes era del mismo color que el menú y no se veía.

### Comensales, usuarios, responsive y botones de móvil (13 dic)
    Prompt: varias peticiones cortas, una por cambio y cada una en su zip. Las principales:
    "vamos a añadir ahora funcionalidad de añadir comensales, pudiendo agregar a los usuarios registrados",
    "vamos a darle estilo a la pantalla de usuarios", "claude hazme el responsive, sin fallos (pero no te
    flipes, poca cosa)", "en vista de movil vamos a ocultar la barra de busqueda y la vamos a hacer
    desplegable", "aplica una version muy muy poco opaca de este patron al background" e "implementa un
    boton fijo que vuelva la vista a la parte superior solo en vista movil".

    Cambios realizados (en el orden de las entregas):
    - Comensales en decidir comida y organizar pedido (js/comensales.js, colección comensales): se añaden
      usuarios registrados con un desplegable (diner-picker) y se quitan con la X. El Grupo es un comensal
      genérico que se queda con los platos compartidos; cada comensal ve sus platos, lo que le cuesta y
      su parte del grupo.
    - Pantalla de usuarios con tarjetas basadas en order-card (--text-only), máximo 3 columnas de span 2
      (user-grid, con container query) y el botón de registrar centrado debajo.
    - Cabecera en móvil: en una línea, sin compartir, historial ni avisos, y el buscador se pliega tras
    - Fondo con el patrón de formas rosas al 6 % (img/pattern.svg, pasado a vector desde la imagen).
      Primero iba como máscara y no se veía al abrir la página con file://; ahora es imagen de fondo.
    - Botón fijo para volver arriba solo en móvil (back-to-top): enlace a #top sin JS; el desplazamiento
      suave respeta prefers-reduced-motion.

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



