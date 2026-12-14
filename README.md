# Fooddie - Aplicación de gestión de platos y reparto de costes.

## [GitHub Pages de Fooddie](https://darjdaw.github.io/Fooddie-Aplicacion_de_eleccion_de_platos/)

Decidir dónde comer en grupo y dividir la cuenta al final suelen ser los dos momentos más tediosos de cualquier reunión. **Fooddie** soluciona ambos problemas mediante colecciones personalizables de platos/lugares y dos dinámicas colaborativas diseñadas para grupos de comensales.

Esta es una herramienta de gestión, organización y cálculo; no realiza venta directa.

#### [Sección de Diseño de Interfaces Web](#diseño-interfaces-web)
#### [Sección Desarrollo Web en Entorno Cliente](#desarrollo-web-en-entorno-cliente)

## Propuesta de Valor

**Fooddie** transforma el eterno dilema de "¿Qué pedimos?" y la frustración del **análisis-parálisis** en un juego rápido, colaborativo y sin fricciones.

Frente a la parálisis por indecisión y la inercia de pedir siempre lo mismo por comodidad, nuestra aplicación actúa como un facilitador social estructurado:

#### Adiós al Análisis-Parálisis:

Centraliza las opciones en colecciones ordenadas y filtrables (`tema-*`, `plato-*`, `sitio-*`). Cuando el grupo se bloquea, el **Sorteo de Platos (el "dado")** toma la decisión por vosotros de forma lúdica y justa, eliminando la carga mental de decidir.

#### Rompe la monotonía:

Te anima a explorar y alternar entre tus platos guardados o propuestas nuevas, sacándote de la rutina de pedir siempre el mismo plato por inercia.

#### Consenso sin discusiones:

Permite que cada comensal aporte su sugerencia al grupo en segundos, democratizando la elección del lugar o la temática de la comida.

#### Cuentas claras desde el minuto uno:

Una vez decidido el plan, olvídate de las matemáticas complejas al final. El Reparto de Gastos automatiza de forma transparente lo que consume cada uno frente a lo que se comparte (como unos entrantes o una botella al centro), calculando la cifra exacta que debe pagar cada comensal sin malentendidos ni discusiones posteriores.

## El MVP de Fooddie

En el MVP se van a abordar 2 funcionalidades principales de la aplicación web en este proyecto.

### Modo A: Sorteo de Platos / Lugares

Cuando el grupo aún no sabe qué comer: 
- Cada comensal propone una opción (un tema, un plato genérico o un establecimiento concreto).
- Lanzamiento de "Dado": El sistema selecciona de forma aleatoria una de las propuestas del grupo para tomar la decisión final sin discusiones.

### Modo B: Reparto de Gastos (División de Cuenta)

Una vez que el grupo ya está comiendo o ha decidido el pedido:  
- Cuentas individuales: Cada comensal añade los artículos que ha consumido de forma personal.
- Cuenta conjunta: Espacio común para añadir artículos compartidos (ej. *nachos al centro, botella de agua grande*), cuyo costo se divide equitativamente entre todos los integrantes.
- Desglose transparente: Cálculo automático de `Gasto Individual + Parte Proporcional Conjunta`, mostrando la cifra exacta que debe pagar cada persona.

## Funcionalidades que no estan en MVP

### Gestión de Colecciones y Etiquetado - **Listas personalizadas:**

Crea y organiza tus propias colecciones de platos, comidas o restaurantes favoritos. **Sistema de etiquetas (Tags):** Filtra tus listas rápidamente utilizando prefijos y categorías: `tema-*` (ej. `tema-asiático`, `tema-vegano`) `plato-*` (ej. `plato-pizza`, `plato-hamburguesa`) `sitio-*` (ej. `sitio-bar_paco`)

# Diseño Interfaces Web

Diseñar consiste en solucionar un problema de una manera concreta. La parte estética es importante, pero cuando no resuelve ningún problema se queda en simple decoración. Diseño de Interfaces Web forma parte de un campo más amplio, el **diseño de producto digital**, que se ocupa de pensar y construir aplicaciones y webs que resuelvan problemas reales de las personas que las usan.

Diseño de Interfaces Web se ocupa sobre todo de una parte de esa disciplina, la que tiene que ver con la experiencia de uso y con la interfaz (es decir, con todo lo que la persona ve y toca en la pantalla), y abarca desde la investigación con usuarios hasta la maquetación del diseño con código. Las decisiones de negocio y buena parte de la arquitectura técnica del proyecto se trabajan en los módulos con los que nos coordinamos (DAW, DWEC y DWES).

#### El trabajo de esta asignatura se estructura en Órbitas. El seguimiento del trabajo realizado en cada una de estas órbitas se puede consultar en [BRIEF.md](docs/BRIEF.md)

## Órbita 1 - Conocer a las personas

En esta primera órbita todavía no nos ocupamos del aspecto de la aplicación. Antes de decidir cómo se ve, cualquier producto digital tiene que responder a unas preguntas básicas, como quién lo va a usar, qué problema tiene esa persona y qué pasos dará dentro de la aplicación para resolverlo. Se va a investigar cómo contestarlas con datos reales, hablando con gente que vive ese problema, con lo que se averigüa la estructura de tu proyecto.

## Órbita 2 - Fundar el sistema visual

En esta órbita se decide su aspecto, es decir, los colores, las tipografías, los iconos, los espacios entre elementos y la forma de los botones y las tarjetas, y para hacerlo con criterio se aprende antes cómo lee una persona una pantalla y qué patrones de interfaz ya conoce.

## Órbita 3 - Maquetar para dar forma

Maquetación en HTML y Sass de la aplicación: las pantallas del Happy Path diseñadas en la Órbita 2 y las que se necesiten para las funcionalidades que se añadan con Javascript en DWEC. Con tokens de Figma convertidos en propiedades personalizadas.

# Desarrollo Web en Entorno Cliente

El proyecto está construido sobre el stack **MERN** (**M**ongoDB, **E**xpress.js, **R**eact, **N**ode.js), poniendo un énfasis especial en la arquitectura y la experiencia de usuario dentro del **entorno cliente**:

- **Interfaz Reactiva (React):** Construcción de una *Single Page Application* (SPA) modular basada en componentes reutilizables (tarjetas de platos, listas dinámicas, selector de grupos y calculadora de cuentas).
- **Gestión de Estado y Reactividad:** Actualización en tiempo real de los filtros por etiquetas (`tema-`, `plato-`, `sitio-`), resultado del lanzamiento del dado y el recálculo instantáneo del desglose de gastos individuales y conjuntos sin recargar la página.
- **Comunicación Asíncrona (API REST):** Consumo eficiente de los endpoints desarrollados en **Node.js / Express** para sincronizar las propuestas de cada comensal dentro del grupo y persistir las colecciones de platos en **MongoDB**.

## Hito 1 - Proyecto preparado, menú, listado y detalle

### Backlog:

| Funcionalidad | Prioridad | Estado |
| :--- | :---: | :---: |
| Como comensal, quiero añadir platos a la orden asignándoles etiquetas para filtrarlos fácilmente. | Alta | Hecho |
| Como comensal, quiero adjudicar los platos añadidos a un usuario concreto o a una cuenta en común. | Muy Alta | Pendiente |
| Como comensal, quiero que el precio de los platos y el total a pagar por cada persona se actualice automáticamente. | Muy Alta | Pendiente |
| Como usuario, quiero poder crear una "sesión" (orden de comida) indicando si es a domicilio o en establecimiento, para iniciar un pedido grupal. | Alta | Pendiente |
| Como creador de la sesión, quiero poder añadir comensales a la orden de comida para organizar el pedido de forma colaborativa. | Alta | Pendiente |
| Como usuario, quiero consultar, editar y borrar usuarios registrados. | Alta | Hecho |
| Como usuario, quiero enviar consultas, sugerencias o incidencias mediante un formulario de contacto. | Alta | Hecho |
| Como usuario, quiero poder crear una cuenta e iniciar sesión para acceder a mis pedidos y guardar mi información. | Alta | Hecho |
| Como comensal, quiero poder usar etiquetas para proponer restaurantes o temáticas de comida dentro de la sesión. | Media | Pendiente |
| Como comensal, quiero poder realizar un sorteo aleatorio entre las opciones propuestas para decidir dónde o qué pedir. | Media | Hecho |
| Como usuario, quiero poder crear mis propias colecciones de platos (listas de deseados o favoritos) para agilizar futuros pedidos. | Baja | Pendiente |
| Como usuario, quiero poder explorar y navegar por colecciones de platos creadas por otros usuarios para descubrir nuevas opciones. | Baja | Pendiente |
| Como usuario, poder indicar mis alergias y que queden reflejadas en mi perfil para evitar problemas al hacer pedidos | Baja | Hecho |
| Como comensal, quiero buscar, filtrar por tipo y ordenar los platos para encontrar rápido lo que quiero pedir. | Alta | Hecho |
| Como usuario, quiero ver mi nombre en la cabecera y poder cerrar sesión, para saber con qué cuenta estoy usando la app. | Media | Hecho |
| Como usuario, quiero que la app me avise cuando los datos están cargando o cuando el servidor falla, para saber qué está pasando. | Alta | Hecho |
| Como usuario, quiero consultar una ayuda dentro de la pantalla de pedido para saber cómo usarla. | Baja | Hecho |

### **Mapa de pantallas:**

Que vistas tiene la app y que datos muestra cada una.

```text
Fooddie
├── 1. Acceso / Autenticación (Login)
│   ├── Encabezado de bienvenida ("BIENVENIDO A FOODDIE" + texto descriptivo)
│   ├── Formulario de acceso (usuario, contraseña, aviso de error, botón "ACCEDER")
│   ├── Opciones adicionales (3 bloques de color rojo, azul y naranja, sello decorativo)
│   └── Enlace a registro ("¿No tienes cuenta? Regístrate")
│
└── 2. Menú Principal (Hub)
    ├── [Global] Barra Superior (Header)
    │   ├── Logo de Fooddie
    │   ├── Barra de búsqueda redondeada
    │   ├── Acciones rápidas (compartir, historial, avisos, modo nocturno)
    │   └── Perfil ("Bienvenido/a, usuario", menú hamburguesa, foto de perfil)
    │
    ├── Novedades ("Descubre lo nuevo en comida (tag)")
    │   ├── Carrusel de 4 tarjetas (imagen, título, descripción)
    │   └── Controles laterales (anterior / siguiente)
    │
    ├── Accesos Directos Principales
    │   ├── 2.1. Organizar Pedido
    │   │   ├── Columna izquierda — PLATOS (lista con foto, título, "tipo-*", "sitio-*", cantidad)
    │   │   ├── Columna derecha — COMENSALES
    │   │   │   ├── Resumen GRUPO (PLATOS:, PRECIO TOTAL, PRECIO POR PERSONA)
    │   │   │   ├── Desglose por comensal (USER 1, USER 2, USER 3: PLATOS:, PRECIO INDIVIDUAL, PRECIO + GRUPO, botón ✕)
    │   │   │   └── Gestión de grupo (botón + añadir comensal, código del grupo)
    │   │   ├── Acción central (botón + añadir elementos)
    │   │   └── Sugerencias ("Quizás te interese" — 4 tarjetas)
    │   │
    │   ├── 2.2. Decidir Comida
    │   │   ├── Columna izquierda — Ideas y Sorteo ("AÑADE IDEAS Y HACED SORTEO" + subtítulo)
    │   │   │   └── Tarjetas de ideas (imagen, título, descripción, contador)
    │   │   ├── Columna derecha — COMENSALES (participantes, eliminar, + añadir, código del grupo)
    │   │   ├── Acción central (botón +)
    │   │   └── Sugerencias ("Quizás te interese" — 4 tarjetas)
    │   │
    │   └── 2.3. Mis Colecciones
    │       ├── MIS COLECCIONES (título, subtítulo descriptivo)
    │       │   ├── Cuadrícula "Colección n" (etiqueta-1 a etiqueta-4, botón "ver más")
    │       │   └── Tarjeta crear colección (icono +)
    │       └── Colecciones de la Comunidad
    │           ├── Filtros (etiqueta activa "etiqueta 1", selector "añadir filtro:" + buscador)
    │           └── Fila de 4 tarjetas de colecciones
    │
    ├── Comunidad ("Colecciones destacadas de la comunidad" — cuadrícula de 4 tarjetas)
    │
    └── [Global] Pie de Página (Footer)
        ├── Enlace "Política de cookies"
        └── Aviso de copyright ("© 2026 Cádiz")
```

## Hito 2 - formularios, validación y guardado

[Actualizaciones en Backlog](###backlog:)

### **Mapa de validación**

#### Formulario de registro

| Campo | Regla | Mensaje de error |
| :--- | :--- | :--- |
| Nombre de usuario | Obligatorio, mínimo 3 caracteres (sin contar espacios de los extremos), máximo 20 (`maxlength`) | El nombre de usuario debe tener al menos 3 caracteres |
| Correo electrónico | Obligatorio, formato válido con expresión regular, máximo 100 (`maxlength`) | El correo electrónico es obligatorio / El correo electrónico no es válido, comprueba los caracteres y el formato |
| Contraseña | Mínimo 8 caracteres, una mayúscula y un número. No se pide al editar y no se guarda | La contraseña debe tener al menos 8 caracteres / ...al menos una letra mayúscula / ...al menos un número |
| Repetir contraseña | No vacío y coincide con la contraseña | Repite la contraseña / Las contraseñas no coinciden |
| Fecha de nacimiento | Obligatoria, no futura (el `max` del campo se pone con la fecha de hoy) y edad mínima de 14 años | La fecha de nacimiento es obligatoria / ...no puede ser futura / Debes tener al menos 14 años para registrarte |
| Alergias | Solo obligatorio si la casilla «Tengo alergias o intolerancias» está marcada | Necesitas indicar qué alergias tienes |
| Condiciones | La casilla debe estar marcada | Debes aceptar las condiciones para continuar |

#### Formulario de contacto

| Campo | Regla | Mensaje de error |
| :--- | :--- | :--- |
| Nombre | Mínimo 2 caracteres, máximo 50 (`maxlength`) | El nombre debe tener al menos 2 caracteres |
| Correo electrónico | Igual que en el registro | Igual que en el registro |
| Motivo | Hay que elegir una opción distinta de «Elige un motivo» | Elige un motivo de contacto |
| Mensaje | Entre 10 y 500 caracteres. Los límites se leen de `minlength` y `maxlength` del HTML | El mensaje debe tener al menos 10 caracteres / El mensaje no puede superar los 500 caracteres |

### Qué se ha hecho

- **Capa de datos (`almacen.js`):** módulo con `obtenerTodos`, `obtenerPorId`, `crear`, `actualizar` y `borrar`. Es el único archivo que toca `localStorage`. Cada colección (`usuarios`, `mensajes`) se guarda como un array de objetos con el prefijo `fooddie_`.
- **Validación (`validacion.js`):** cada función recibe un valor y devuelve el mensaje de error o `null`. Los dos formularios usan las mismas funciones.
- **Formulario de registro:** nombre de usuario, correo, contraseña, repetir contraseña, fecha de nacimiento, alergias (opcional) y aceptación de condiciones. El mismo formulario sirve para crear y para editar.
- **Vista «Usuarios»:** lista los usuarios registrados con botones para editar y borrar.
- **Formulario de contacto:** nombre, correo, motivo y mensaje con contador de caracteres. Recuerda nombre y correo del último envío en una cookie.
- **Vista «Mensajes enviados»:** lista los mensajes con un botón para borrar cada uno.
- **Comportamiento común (`formularios.js`):** los campos se validan al salir de ellos y, una vez tocados, mientras se escribe. Los errores aparecen junto a cada campo con `aria-invalid` y `aria-describedby`. Al enviar se muestran todos los errores y el foco va al primer campo con error.

### Decisiones tomadas

- **La contraseña no se guarda.** Se valida en el formulario, pero nunca entra en el objeto que se almacena, porque no se debe guardar en claro en el navegador. Por eso tampoco se pide al editar un usuario.
- **Edad mínima de 14 años.** Es la edad a partir de la cual en España se puede consentir el tratamiento de datos personales. Está en una constante (`EDAD_MINIMA`) y se cambia en un solo sitio.
- **Páginas separadas.** Cada formulario y cada vista es una página HTML, igual que en el resto del proyecto.
- **Delegación de eventos.** Hay un único `click` en cada lista que decide la acción con `data-accion` y `data-id`. No hay `onclick` en el HTML.

### Qué me ha costado más

- **Todo lo referente a alergias:**  los `import` y `export` necesarios entre archivos, y las llamadas a las funciones con los valores correctos. Fue lo más complejo del hito.
- **El borrado con delegación:** conseguir que los botones se pintaran y funcionaran con un único `click` en la lista me costó bastante.

## Hito 3 - Servidor de datos, búsqueda y sesión

### Puesta en marcha

Requisitos: Node.js y la extensión Live Server de VS Code.

1. Instalar las dependencias: `npm install`
2. En una terminal, arrancar la API falsa: `npm run api` (sirve `db.json` en `http://localhost:3000`).
3. En VS Code, abrir la web con Live Server (botón «Go Live»).

La API y la web son procesos distintos y hay que tener los dos en marcha. Para que Live Server no recargue la página cada vez que json-server escribe en `db.json`, el proyecto incluye `.vscode/settings.json` con ese fichero en la lista de ignorados.

Usuario de ejemplo para iniciar sesión: nombre de usuario `Ana` y correo `ana@ejemplo.es` (el filtro distingue mayúsculas).

### 1. Datos asíncronos frente a datos en el código

**Qué ganamos.** Los datos ya no están dentro del código. Al estar en `db.json`, para añadir o cambiar un plato no hay que tocar ningún `.js`, lo que evita errores. Además, los datos se comparten entre páginas: un usuario registrado en `registro.html` aparece después en `usuarios.html`, y una comanda añadida sigue ahí al recargar. Y delegamos parte del trabajo en el servidor: en la búsqueda de platos, `?q=pizza` devuelve solo los que coinciden, sin traerlos todos para filtrar en el navegador.

**Qué perdemos.** Los datos no llegan al instante: hay que esperar a que el servidor responda y avisar al usuario con un «Cargando...». Pueden no llegar y dar errores que antes no existían (servidor apagado, un 404, un 500). Y el código es más complejo, con `async`, `await` y `try/catch` en casi todas las funciones. Un ejemplo real: json-server guardaba el usuario, pero Live Server recargaba la página al cambiar `db.json` y el mensaje de confirmación desaparecía antes de verse. Lo resolvimos ignorando `db.json` en `.vscode/settings.json`.

**Qué cambió en la app.** `almacen.js` dejó de leer y escribir en `localStorage` y pasó a usar `fetch` con `await`. Las funciones que lo usan (listados, borrado y envío de formularios) pasaron a ser `async`. Cada listado tiene tres estados visibles: cargando, lista vacía y error. Los formularios solo se vacían si el guardado ha ido bien; si falla, conservan lo escrito. Y `datos.js` desapareció: los platos y las comandas se piden a `/platos` y `/comandas`.

```js
// Antes (hito 2): síncrono
const usuarios = obtenerTodos("usuarios");

// Ahora (hito 3): hay que esperar y puede fallar
let usuarios;
try {
   usuarios = await obtenerTodos("usuarios");
} catch (error) {
   mostrarEstado(estado, "No se pudieron cargar los usuarios. Comprueba que el servidor está en marcha.");
   return;
}
```

### 2. Por qué `fetch` con `async/await`

Con `XMLHttpRequest` hay que anidar funciones dentro de funciones, hay mucho código repetitivo y el resultado llega a una función aparte, no al sitio donde se hace la petición. Con `fetch` y `.then()` el código es más corto, pero cuesta seguir el flujo cuando hay muchos pasos, decisiones o un `return` a medias. Con `async/await` el código se lee de arriba abajo, en el orden en que ocurren las cosas, y los errores se capturan con el mismo `try/catch` de siempre.

Un ejemplo es el borrado de usuarios en `usuarios.js`: hay dos pasos (borrar y volver a cargar la lista) y, si cualquiera de los dos falla, el error acaba en un único `catch`, sin repetir el control de errores en cada paso.

```js
try {
   await borrar("usuarios", id);
   await cargarUsuarios();
} catch (error) {
   mostrarEstado(estado, "No se pudo borrar el usuario. Inténtalo de nuevo.");
}
```

También es útil en `almacen.js`: `fetch` no da error con un 404 o un 500, así que `peticion` comprueba `respuesta.ok` y lanza el error nosotros mismos, en dos líneas justo antes de usar la respuesta.

### 3. Qué protege y qué no nuestro inicio de sesión simulado

**Qué protege.** La sesión comprueba, preguntándoselo al servidor, que existe un usuario con ese nombre y ese correo. Cambia lo que ve el usuario: la cabecera muestra su nombre y el botón de cerrar sesión (o el enlace de iniciar sesión), y los botones «Añadir» del menú de platos solo se activan con la sesión iniciada. Con eso evita errores de uso, como añadir platos al pedido sin que queden a nombre de nadie.

**Qué no protege.** Los datos: ocultar o desactivar un botón no protege nada. Lo comprobamos haciendo un `fetch` con `POST` a `/comandas` desde la consola del navegador con el botón desactivado, y json-server creó la comanda igualmente. La sesión se puede falsificar, porque `sessionStorage` se puede editar desde las herramientas del navegador y basta con escribir una clave `sesion` con otro usuario para que la web crea que hemos entrado como él. No hay contraseña, y los datos son públicos: cualquiera puede abrir `http://localhost:3000/usuarios`, leer todos los correos y entrar con un nombre y su correo.

**Qué haría falta en una app real.** Que la autenticación la hiciera el servidor y no el navegador, con contraseñas guardadas cifradas. Que el servidor creara tokens o cookies de sesión imposibles de falsificar y los comprobara en cada petición. Que el servidor decidiera qué puede hacer cada usuario (por ejemplo, rechazar el borrado de algo que no es suyo). Y que la conexión fuera cifrada (HTTPS).

### 4. Una petición real y el fichero de texto

La búsqueda de platos es un `GET` en el que todo viaja en la URL y no hay cuerpo. Con un texto, un tipo y una ordenación, la petición es:

```text
GET http://localhost:3000/platos?q=pizza&tipo=Italiana&_sort=precio&_order=desc
```

`q` es el texto, `tipo` el filtro y `_sort` y `_order` la ordenación; los montamos con `URLSearchParams` en `pedido.js`. La respuesta llega en formato JSON, una lista de platos, y se lee con `response.json()`.

```js
const parametros = new URLSearchParams();
parametros.set("q", texto);
parametros.set("tipo", filtroTipo.value);
platos = await obtenerTodos("platos", parametros);
```

Al guardar, la lógica se invierte: en un `POST` a `/usuarios` la URL solo dice a qué colección van los datos y los datos viajan en el cuerpo, como JSON (`JSON.stringify`) y con la cabecera `Content-Type: application/json`. La respuesta es el usuario creado en JSON, ya con su `id` (estado 201). Los criterios de búsqueda viajan en la URL y los datos que guardamos viajan en el cuerpo.

El fichero `ayuda.txt` es distinto: no hay criterios ni datos que enviar, así que la petición es un `GET` a `ayuda.txt` sin parámetros ni cuerpo. Lo que llega es texto plano, sin estructura que consultar, y por eso se lee con `response.text()` en lugar de `response.json()`, y se muestra tal cual en la página.

```js
const respuesta = await fetch("ayuda.txt");
mostrarAyuda(panelAyuda, await respuesta.text());
```


### Uso de IA.

- Lectura del proyecto: si podía leer repositorios locales y archivos .zip o .rar, y la revisión de la estructura de Fooddie.
- Validaciones: Corrección de su error de sintaxis y el cambio de "" a null.
- Registro: registro.html, el guardado sin contraseña y los errores de carga de registro.js.
- Contacto: contacto.html sin teléfono, el cambio de motivos y el guardado.
- Vistas: «Usuarios» con edición y «Mensajes enviados».
- Validación en el formulario: errores junto a cada campo, la cookie del contacto y el vaciado del formulario tras guardar.
- Borrar: delegación de eventos.
- Alergias: el bloque de HTML roto, la validación y el guardado.
- Revisiones del proyecto: varias pasadas con distintos zips para buscar y corregir errores.
- Preguntas de concepto y te explicó Promise, await, CORS, PUT y PATCH, sessionStorage y delegación de eventos.
- Diseñó pasar todo el pintado a ui.js, crear pedido.js (que sustituye a features/), mover el menú a main.js y eliminar datos.js, menu.js.

## Hito 4 - Conversión a Single Page Application (SPA)

La aplicación se ha convertido de una estructura multipágina (varios archivos `.html`) a una **Single Page Application** con un único `index.html` que actúa como shell. La navegación entre vistas no recarga la página; la URL acompaña al cambio de ruta y, si se recarga o se pega la dirección, se sigue en la misma vista.

### Qué hace ahora la app como SPA

- Un único `index.html` con `<header>` y `<footer>` fijos, y un `<main id="app">` donde se inyecta cada vista dinámicamente.
- Enrutador propio con History API (`pushState`/`popstate`) sin dependencias nuevas (`js/router.js`).
- Estado en memoria: la sesión, el tema y los datos cargados se mantienen al navegar entre vistas.
- Las vistas que requieren sesión (`/pedido`, `/sorteo`, `/usuarios`, `/mensajes`, `/contacto`) redirigen a `/login` si no hay sesión válida y vuelven a la vista de origen tras iniciar sesión.
- Todas las vistas se montan con `document.createElement` y exponen `init(contenedor)` / `destroy(contenedor)`.
- Se conserva el CSS existente de `scss/` y `css/main.css` y se mantiene `json-server` como backend durante el desarrollo.

### Mapa de rutas

| Ruta | Vista | ¿Pide sesión? |
|---|---|---|
| `/` | Inicio | No |
| `/login` | Iniciar sesión | No |
| `/registro` | Crear cuenta | No |
| `/pedido` | Organizar pedido | Sí |
| `/sorteo` | Decidir comida / sorteo | Sí |
| `/usuarios` | Listado de usuarios | Sí |
| `/mensajes` | Mensajes enviados | Sí |
| `/contacto` | Formulario de contacto | Sí |
| `/colecciones` | Mis colecciones | No |

Nota: `componentes.html` se mantiene como vitrina de diseño CSS aislada, fuera del flujo principal de la SPA.
