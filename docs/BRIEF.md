# Brief del proyecto: Fooddie

En éste proyecto vamos a plantear la construcción de una aplicación Web o aplicación para dispositivos móviles en la que gran variedad de usuarios puedan encontrar una manera fácil de escoger que comida a domicilio o a qué establecimiento acudir en grupo. 
No se pretende crear una plataforma de pedido a domicilio ni un agente IA que recomiende platos, nos apoyamos directamente en el concepto de tener una plataforma para crear listas de deseo y colecciones de comida con diferentes temas para ponerlas en común con otros usuarios y ya sea por propia conciliación o por hacer un pequeño sorteo con las opciones propuestas, se pueda decidir que tomar.

Se considerará el diseño como funcional si tras realizar un pequeño prototipo y ponerlo a prueba como plantearemos posteriormente en este documento encontramos satisfactoria la experiencia del usuario, proponiendo un flujo y diseños intuitivos y que se adapten a las necesidades de potenciales usuarios.

# Órbita 1: Conocer a las personas

## El problema que resuelve la aplicación
<!---
El problema que resuelve tu aplicación, contado desde el punto de vista de tus personas y respaldado por la investigación. Para comprobar si está bien planteado, imagina que no tienes ninguno de los datos que has recogido y vuelve a leer la frase. Si sigue pareciendo igual de convincente, es probable que describa un problema que has supuesto, porque los problemas que se descubren investigando vienen siempre acompañados de datos.
-->
El análisis-parálisis al pensar que comer cuando estas fuera o vas a pedir para llevar con tus amigos/familiares. El hecho de que salgas y siempre te pidas lo mismo de comer.

## El alcance
<!---
El alcance, es decir, qué entra en esta versión y qué se queda fuera. Ya lo decidiste al definir el MVP, así que en el brief solo tienes que recogerlo.
--->
Por el momento, el MVP va a englobar las funcionalidades de asignación de costes por comensal y de sorteo de temas o platos para poner de acuerdo a los usuarios de la aplicación.
Algunas funcionalidades como la creación de colecciones de comida (básicamente, gestión de etiquetas) o la exploración de estas, no estarán implementadas en el MVP.

## Las personas
<!---
Las personas, con un enlace a cada ficha y una línea que resuma quién es cada una y qué papel tiene en el diseño.
--->
[Enlace a FigJam](https://www.figma.com/board/g1oVTlD5MZU38cBQuDMn8h/Foodapp-FigJam?node-id=0-1&t=XVWRDXXDSCulieWB-1)

## Los criterios de éxito
<!---
Los criterios de éxito, que indican cómo sabrás si el diseño funciona. En este módulo se escriben como frases que se puedan comprobar sobre tus personas, por ejemplo "Lucía puede reservar una pista para el jueves sin ayuda y en menos de un minuto" o "Manuel puede completar la misma reserva con la letra ampliada al 200 % sin que ningún botón se salga de la pantalla". Estos criterios servirán de guion para las pruebas de la Órbita 5, de modo que al escribirlos ahora estás preparando tú mismo la forma en que se evaluará tu diseño (RA6-e, RA6-f).
--->
Los usuario podrán gestionar pedidos y gastos de forma rápida e intuitiva, así como tomar decisiones en grupo de forma satisfactoria y sin distracciones.

## Las restricciones
<!---
Las restricciones, que son los límites con los que tienes que trabajar: los tecnológicos (los del proyecto que coordinamos con DWEC y DWES), los de tiempo y los que imponen tus propias personas, como los dispositivos que usan, la conexión a internet que tienen o las tecnologías de apoyo que necesitan. Incluye también al menos una restricción ambiental, por ejemplo un peso máximo por página pensado para la persona que tiene peor conexión. Así aplicas desde el principio el criterio 2.4 de las Web Sustainability Guidelines, que pide integrar la sostenibilidad en todas las etapas del proceso de diseño, y tendrás una referencia concreta cuando empieces a maquetar en la Órbita 3.
--->
| Categoría | Restricción clave | Límite / Criterio |
| :--- | :--- | :--- |
| **Tecnológica** *(DWEC / DWES)* | Stack y compatibilidad | JS vanilla/Stack MERN. |
| | Arquitectura de API | Comunicación mediante **REST/JSON (MongoDB)**. Sin dependencias externas no aprobadas. |
| **Usuario** *(Personas)* | Dispositivos y soporte | Sensible a responsive (*Mobile-first* a Escritorio). Interfaz adaptable a **lectores de pantalla** y **magnificación**, **plantear text to speech como posibilidad pero sin implementación real**. |
| | Accesibilidad | **Navegación 100% por teclado**. Sin gestos táctiles complejos ni avisos exclusivamente sonoros. |
| **Ambiental** *(Red y Entorno)* | Peso de página *(Performance Budget)* | **Máximo 2 MB por vista** (imágenes optimizadas y minificación) para conexiones débiles (3G). |
| | Tiempos de carga | **FCP < 2 segundos** con throttling de red activado. |

# Órbita 2: sistema visual de [nombre de tu aplicación]

## Enlaces

| Qué | Enlace |
|---|---|
| Mockup + Estilos Web |[Mockup Web](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=5027-344) |
| Prototipo Web |[Prototipo Web](https://www.figma.com/proto/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=5027-347&p=f&t=Gu6GuNdfFW6TfJat-0&scaling=scale-down&content-scaling=fixed&page-id=5027%3A344&starting-point-node-id=5027%3A347)|

## Dónde está cada cosa en Figma

| Entregable | Página y sección del archivo |
|---|---|
| Inventario de decisiones |  |
| Wireframes rediseñados con sus notas | [Wireframe](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=0-1&p=f&t=Gu6GuNdfFW6TfJat-0) |
| Componentes | Componentes web | [En la página de componentes del mockup web](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=5027-344&p=f&t=Gu6GuNdfFW6TfJat-0) 
| Mockups del happy path | Web | [Mockup de la web] (https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=5027-344&p=f&t=Gu6GuNdfFW6TfJat-0)
| Pantalla principal en el segundo ancho | x |
| Pantallas en modo oscuro | [Usar variable Dark Mode en el menú de variables](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=5027-344&p=f&t=fB6Uj0cOClbnog6F-0) |
| Guía de estilo | Página de manual de la Web | [Manual de identidad visual en Figma](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=3044-56&p=f&t=Gu6GuNdfFW6TfJat-0)

## Lista de comprobación de Figma

- [x] Variables en dos colecciones (primitivos y semánticos), con alias, modos claro y oscuro, ámbito, descripción y sintaxis de código.
- [x] Estilos de texto, efecto y retícula vinculados a las variables.
- [~] Componentes con Auto layout, variables, propiedades y variantes de estado.
- [~] Mockups construidos enteros con Auto layout y espacios sacados de variables.
- [ ] Pantalla principal en un segundo ancho, con los mismos componentes.
- [x] Modo oscuro aplicado con el selector de modo.
- [x] Prototipo que recorre el happy path completo.
- [x] Prueba 1 superada: al cambiar `color/primary`, cambian todas las pantallas a la vez.
- [x] Prueba 2 superada: con todos los mockups en modo oscuro, nada desaparece contra el fondo.

## Resumen de decisiones

### Rediseño de los wireframes
Sobre todo la pantalla de login, se han ajustado algunos menús desplegables y se han ajustado los espacios entre elementos de la página.

### Color
Definidos en la [guía de estilos](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=3044-56&p=f&t=Gu6GuNdfFW6TfJat-0).

### Tipografía
Definidos en la [guía de estilos](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=3044-56&p=f&t=Gu6GuNdfFW6TfJat-0).

### Espaciado y retícula
Definidos en la [guía de estilos](https://www.figma.com/design/bECq10MRgdyF5GqBcu4VmR/MockupWeb-7-11?node-id=3044-56&p=f&t=Gu6GuNdfFW6TfJat-0).

### Componentes
En el apartado componentes.

### Responsive y modo oscuro
ALgunos elementos al usar padding, se ha tenidoq ue corregir todo su tamañó, distribución en general de los elementos en la página de login.

## Uso de IA
Asistencia en la definición del formato de token semánticos y a la hora de realizar el modo oscuro. Se realizó una variación a mano de una pantalla del modo oscuro y se le pidió al agente de Figma que asignara las variables . El detalle está en el [CHANGELOG.md](CHANGELOG.md).

## Lo que ha quedado pendiente
Uso de estilos de espaciado, mockup de la APP, mejor nomenclatura de los componentes.


# Órbita 3: maquetación de Fooddie

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | https://darjdaw.github.io/Fooddie-Aplicacion_de_eleccion_de_platos/ |
| Página de componentes | https://darjdaw.github.io/Fooddie-Aplicacion_de_eleccion_de_platos/componentes.html |

## Decisiones

**Sass.** He organizado la hoja con ITCSS: hay una carpeta por capa (`settings`, `tools`, `generic`, `elements`, `objects`, `components` y `utilities`) y un parcial por cada cosa. `scss/main.scss` lo junta todo en un solo `css/main.css`. El orden lo fijo con `@layer settings, generic, elements, objects, components, utilities;` y cargo cada capa con `meta.load-css()`, así que gana la capa y no tengo que pelearme con la especificidad ni usar `!important`. Los componentes se reúnen en `components/_index.scss` con `@forward`.

Además de los parciales uso:
- **Mixins** (`tools/_mixins.scss`):
  - `focus-ring`, para que el foco se vea igual en todo.
  - `hover`, `focus-visible` y `active`. Cada uno escribe la pseudoclase real y también el atributo `data-state`, que uso en componentes.html para enseñar el estado fijo. Así el estado de muestra es la misma regla que el de verdad.
  - `from($bp, $contenedor)`. Es mobile-first y crea una media query o, si le paso un nombre de contenedor, una container query.
- **Variables de Sass** solo para los breakpoints (`settings/_breakpoints.scss`), porque `var()` no funciona dentro de `@media` ni de `@container`. Todo lo demás son propiedades personalizadas, para que cambien con el modo oscuro.

No he necesitado funciones, bucles ni mapas, porque los tokens ya están escritos uno a uno como en Figma.

**Del sistema al código.** Cada variable de Figma es una propiedad personalizada en `scss/settings/_tokens.scss`, en tres niveles:
- primitivos con el valor (`--red-500`, `--space-4`…);
- semánticos que apuntan a un primitivo con `light-dark()` (`--color-primary`…);
- tokens de componente dentro de cada componente (`--button-bg`, `--order-card-border`…).

Ningún componente usa un primitivo de color directamente.

Al maquetar me faltaron tokens y he tenido que crearlos:
- Para el contraste, el error y los campos: `--color-primary-strong`, `--color-primary-hover`, `--color-on-primary-strong`, `--color-error-container`, `--color-on-error-container`, `--color-error-fixed`, `--color-field-pill`, `--color-on-field-pill`, `--color-link`, `--color-title` y `--color-quantity`.
- Para el menú desplegable: `--color-menu-shadow`, `--color-on-menu-shadow`, `--color-menu-focus`, `--color-on-menu-focus` y `--elevation-menu`.
- Para la tipografía: `--font-size-64` y `--font-size-display`, `--font-size-card-title` y `--font-size-action-title` (con sus alturas de línea), y el peso `--font-weight-300` para los títulos ligeros.
- Para el responsive: `--size-8`, `--size-20` y `--grid-gutter`, que es fluido.
- Para el patrón del fondo: `--opacity-6`, `--opacity-pattern`, `--size-pattern` y `--z-behind`, con su primitivo `--z-index-minus-1`.
- Para las capas: `--z-raised`, `--z-dropdown` y `--z-modal`.

Me sobraban y los he borrado:
- `--gray-300`, `--radius-0`, `--radius-4`, `--radius-card` y `--elevation-none`;
- `--font-size-over-image-body` y `--line-height-over-image-body`;
- las opacidades de desactivado de `add-button`, `field` e `icon-button`, porque esos estados no existen en la aplicación;
- el componente `color-block`.

**Componentes.** Están todos en componentes.html, cada uno en modo claro y en modo oscuro. Uso nombres BEM y tokens de componente para las variantes y los estados.

| Componente | Variantes | Estados |
|---|---|---|
| `header` (con `header__search`) | — | buscador plegado o abierto en móvil |
| `search` | — | hover, foco |
| `search-toggle` | — | hover, abierto (`aria-expanded`), foco |
| `icon-button` | `--menu`, `--theme` | hover, active, foco, abierto (`aria-expanded`), pulsado (`aria-pressed`) |
| `menu` | — | hover, foco, página actual (`aria-current`) |
| `footer` | — | — |
| `section` | `section__title--left`, `section__title--small` | — |
| `food-card` | — | hover (zoom de la foto) |
| `action-card` | — | hover, active, foco |
| `add-button` | `--small`, `--large` | hover, active, foco |
| `button` | `--primary`, `--secondary`, `--small` | hover, active, foco, desactivado |
| `field` | `--pill`, `--wide`, `--centered` | desactivado, error (`aria-invalid`) |
| `form` | `--two-columns` | mensaje de error |
| `filter`, `filter-bar` | — | hover, foco |
| `status`, `help-panel` | — | — |
| `order-card` | `--text-only` | hover, foco |
| `owner-menu` | — | hover, foco, abierto, opción elegida (`aria-current`) |
| `dish-selector`, `diners`, `diner`, `diner-picker` | — | — |
| `close-button` | — | hover, foco |
| `modal`, `dish-detail` | — | hover y foco del botón de cerrar |
| `chip`, `chip-list` | — | — |
| `collection-card`, `add-card` | — | hover, active, foco |
| `auth`, `auth-card` | `--narrow`, `--split` | hover y foco de los enlaces |
| `user-grid` | — | — |
| `back-to-top` | `--demo` (solo para la guía) | hover, active, foco |
| `showcase` | — | componente solo para componentes.html |

Las rejillas son componentes de maquetación: `card-grid`, `action-grid`, `order-layout`, `order-grid` y `collection-grid`. Los objetos son `container`, `stack`, `grid` (con `--auto`) y `cluster`.

**Diseño adaptable.** Todo es Flexbox y Grid, sin alturas fijas, y el margen y el hueco de la retícula son fluidos (`clamp()` y `min()`). Lo he escrito mobile-first: el estilo base es el de móvil y los breakpoints solo añaden. Van en rem, así que con la letra al 200 % el diseño se apila antes, que es lo que busco.

| Breakpoint | Ancho | Qué cambia | Persona y dispositivo |
|---|---|---|---|
| `$bp-xs` | 30rem (480px) | usuarios: 2 por fila | [CONFIRMAR: persona de FigJam y su dispositivo] |
| `$bp-sm` | 40rem (640px) | cabecera en una fila con todo visible; se oculta el botón de volver arriba | [CONFIRMAR] |
| `$bp-md` | 48rem (768px) | usuarios: 3 por fila | [CONFIRMAR] |
| `$bp-lg` | 60rem (960px) | login y registro en dos mitades; comensales al lado de los platos | [CONFIRMAR] |
| `$bp-xl` | 72rem (1152px) | usuarios en las columnas 4 a 9 de la retícula | [CONFIRMAR] |
| `$bp-2xl` | 80rem (1280px) | registro en 4 columnas y login en 6 | [CONFIRMAR] |

Casi todos los cambios son **container queries**, porque dependen del sitio que tiene el componente y no de la pantalla:
- `header`: en móvil todo va en una línea, se ocultan los iconos extra y el buscador se pliega tras la lupa.
- `auth-card`: las dos mitades, y el título que se mide en `cqi`.
- `order-layout`: la columna de comensales.
- `user-grid`: las columnas.
- `action-card`: el título se ajusta con `cqi`.

Solo `back-to-top` usa una media query, porque es un botón fijo a la ventana.

Lo he probado de 320 a 1440 px, con los menús abiertos y con la letra al 200 %, y no hay scroll horizontal en ninguna pantalla.

**Modo oscuro.** Todos los colores semánticos usan `light-dark()`, así que sigue la preferencia del sistema. El botón de la luna (`js/tema.js`) pone `data-theme` en `<html>`, y `js/tema-inicial.js` lo aplica antes de pintar para que no parpadee.

Al revisar las pantallas en oscuro cambié:
- El rojo principal pasa a `red-350` (5,98:1 sobre el fondo). Su hover sube a `red-200`, porque `red-900` no se veía.
- La superficie elevada es `turquoise-900`, más clara que el fondo azul noche. No uso negro puro.
- Los títulos de sección van en blanco y el texto secundario del panel de login en mostaza.
- La sombra paralela pasa a roja, y la del menú a mostaza, porque la turquesa era del mismo color que el menú.
- El texto del buscador pasa a `red-900` (de 2,99:1 a 9,43:1). El campo píldora y los mensajes de error se quedan iguales en los dos modos para no depender del fondo.
- El foco es mostaza en oscuro.

He apuntado al lado de cada token el contraste que da. La aplicación respeta `prefers-reduced-motion`: sin desplazamiento suave, sin transiciones y sin zoom en las fotos.

## Uso de IA y pendientes

He usado Claude como ayudante de maquetación. Le pedía cambios pequeños, uno cada vez (estilos de login y registro, colores, tarjetas, comensales, responsive, componentes.html…). Él me devolvía cada cambio en un zip con el parche y una explicación, y yo lo revisaba en el navegador antes de subirlo. También le he pedido que compruebe los contrastes y el responsive. El detalle de cada petición está en el [CHANGELOG.md](docs/CHANGELOG.md).

Pendiente:
- Llevar a Figma los tokens nuevos y borrar los que he quitado.