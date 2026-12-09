# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos: Alejandro Barnes Marín

## Enlaces

- Repositorio:
- Página publicada (GitHub Pages):

## 1. Las 15 mejoras

Rellena una fila por cada mejora que apliques. En «Dónde» indica el fichero y el elemento (por ejemplo, `index.html`, etiqueta `<html>`). En «Por qué» explica el problema y a qué usuarios afecta, con tus palabras.

| Nº | Dónde | Qué he cambiado | Criterio WCAG (nº y nivel) | Por qué (problema y a quién ayuda) |
|----|-------|-----------------|----------------------------|-------------------------------------|
| 1 | `index.html`, etiqueta `<html>` | He añadido el atributo `lang="es"` en la apertura de `<html>`. | 3.1.1 Idioma de la página (A) | Sin indicar el idioma, el navegador y los lectores de pantalla como Orca o NVDA pueden leer el texto con pronunciación de otro idioma (por ejemplo inglés), dificultando la comprensión a personas ciegas o con baja visión. |
| 2 | `index.html`, etiqueta `<title>` | He cambiado `Document` por `Olivar de la Sierra · Aceite de oliva virgen extra de Córdoba`. | 2.4.2 Titulado de páginas (A) | El título genérico `Document` no indica en qué web estás ni qué vende la tienda. Un título concreto ayuda a personas con lector de pantalla (es lo primero que escuchan al cargar) y a cualquiera que tenga varias pestañas abiertas. |
| 3 | `index.html`, etiquetas `<img>` (logo, portada y 3 productos) | He sustituido `alt="logo.png"` por `alt="Olivar de la Sierra, volver al inicio"`, he dejado `alt=""` en `img/hero.jpg` por ser decorativa de fondo y he añadido `alt` descriptivo a las 3 botellas de aceite. | 1.1.1 Contenido no textual (A) | Antes el lector de pantalla leía el nombre de archivo del logo, metía ruido con el fondo decorativo y dejaba sin descripción las fotos de los productos. Ahora las personas ciegas saben qué producto ven y qué hace el enlace del logo. |
| 4 | `index.html`, estructura general (`<div>` de cabecera, menú, banner, principal y pie) | He sustituido los `<div>` estructurales por `<header>`, `<nav aria-label="Navegación principal">`, `<aside aria-label="Avisos y promociones">`, `<main id="contenido-principal">`, `<section>`, `<article>` y `<footer>`, y he conectado los enlaces del menú a las secciones reales (`#inicio`, `#aceites`, `#envios`, `#contacto`). | 1.3.1 Información y relaciones (A) | Si todo está hecho con `<div>`, la página no tiene puntos de referencia (landmarks). Al usar etiquetas semánticas nativas, las personas que usan lector de pantalla pueden saltar directamente al menú, al contenido principal o al pie sin recorrer todo de arriba abajo. |
| 5 | `index.html` y `styles/estilos.css`, encabezados | He cambiado `<div class="titulo-principal">` por `<h1>`, los tres `<h4 class="seccion__titulo">` por `<h2>` y los tres `<h2 class="producto__nombre">` por `<h3>`. | 1.3.1 Información y relaciones (A) | No había `<h1>` y los niveles saltaban de `<h4>` a `<h2>` al revés, rompiendo el esquema del documento. Con una jerarquía ordenada (`h1 > h2 > h3`), los usuarios de lector de pantalla entienden qué secciones hay y qué productos cuelgan de «Nuestros aceites». |
| 6 | `index.html` y `styles/estilos.css`, inicio del `<body>` | He añadido al principio del documento el enlace `<a class="saltar-contenido" href="#contenido-principal">Saltar al contenido principal</a>`, oculto visualmente hasta que recibe el foco del teclado. | 2.4.1 Evitar bloques (A) | Quien navega solo con teclado (personas con movilidad reducida o ciegas) tendría que pulsar Tab por todo el menú y el banner cada vez que entra en la página. Este enlace le permite ir directo al contenido con una pulsación. |
| 7 | `index.html` y `styles/estilos.css`, enlaces del hero y de los productos | He sustituido `haz clic aquí` por `catálogo completo de aceites` y he añadido texto oculto visualmente (`.sr-only`) a cada enlace `Más información` indicando el aceite concreto (por ejemplo, `Más información sobre Virgen Extra Sierra`). | 2.4.4 Propósito de los enlaces (en contexto) (A) | Si alguien con lector de pantalla abre la lista de enlaces de la página, antes escuchaba «haz clic aquí» y tres veces «Más información» sin saber a dónde llevaba cada uno. Ahora todos los enlaces se entienden solos fuera de su párrafo. |
| 8 | `styles/estilos.css`, colores de texto, enlaces, precios, botones, bordes y pie | He oscurecido el texto general (`#333333`), enlaces (`#4A5A1A`), menú (`#2B3318`), precios (`#875800`), bordes de inputs (`#767676`) y pie (`#444444`), y he puesto texto oscuro `#2B3318` sobre el amarillo `#F0B84A` de los botones manteniendo la paleta de marca. | 1.4.3 Contraste (mínimo) (AA) | Antes había 32 elementos por debajo del mínimo de 4,5:1 (el texto gris `#999999` daba 2,85:1 y el blanco sobre amarillo del botón apenas 1,77:1). Con tonos más oscuros se lee bien para personas con baja visión, daltonismo o en pantallas con reflejos. |
| 9 | `styles/estilos.css`, selector `:focus` | He eliminado la regla `*:focus { outline: none; }` y he añadido un foco claro con `:focus-visible` (`outline: 3px solid #2B3318; outline-offset: 2px;`, y amarillo `#F0B84A` sobre fondos oscuros). | 2.4.7 Foco visible (AA) | Al quitar el `outline`, quien usa teclado o dispositivos adaptados no sabía en qué enlace o campo estaba situado al pulsar Tab. Un contorno grueso y con alto contraste permite seguir la navegación en todo momento. |
| 10 | `index.html`, etiqueta `<meta name="viewport">` | He quitado `maximum-scale=1, user-scalable=no` dejando `<meta name="viewport" content="width=device-width, initial-scale=1">`. | 1.4.4 Cambio de tamaño del texto (AA) | Bloquear la escala impide que personas con baja visión puedan pellizcar la pantalla en el móvil o ampliar la página para leer cómodamente. |
| 11 | `styles/estilos.css`, contenedores fijos, tamaños de texto y media query | He sustituido los anchos fijos (`width: 1000px`, `520px`, `320px`) por `max-width` y `width: 100%`, he activado `flex-wrap: wrap` en cabecera y productos, he pasado las fuentes y `line-height` a `rem` y valores relativos, y he añadido una media query para apilar la caja del hero en pantallas estrechas. | 1.4.10 Reajuste del texto (AA) | Al ampliar al 200 % o al 400 % (320 px de ancho), antes aparecía scroll horizontal de 1000 px y el texto del hero se cortaba. Ahora todo se reajusta en una sola columna para personas con baja visión o usuarios de móvil. |
| 12 | `index.html` y `styles/estilos.css`, tabla de gastos de envío | He añadido `<caption>Tarifas y plazos de envío por zona</caption>`, he separado `<thead>` y `<tbody>`, y he cambiado los `<td>` de cabecera por `<th scope="col">` y los nombres de zona por `<th scope="row">`. | 1.3.1 Información y relaciones (A) | Una tabla hecha solo con `<td>` obliga a recordar de memoria a qué columna pertenece cada dato. Con `caption` y `th` con `scope`, el lector de pantalla anuncia el encabezado junto a cada celda (por ejemplo, «Baleares, Precio: 7,90 €»). |
| 13 | `index.html`, `styles/estilos.css` y `js/script.js`, botones de carrito y envío | He cambiado los cuatro `<div class="boton" onclick="...">` por `<button type="button">` (con el nombre del producto en `.sr-only`) y `<button type="submit">` conectado al evento `submit` del formulario. | 2.1.1 Teclado (A) | Los `<div>` con `onclick` no reciben foco con Tab, no se activan con Enter ni Espacio y el lector de pantalla los lee como texto normal. Al usar `<button>` nativo, funcionan con teclado y tecnologías de asistencia sin hacks. |
| 14 | `index.html` y `styles/estilos.css`, campos del formulario de contacto | He añadido etiquetas `<label for="...">` visibles a los cuatro campos, tipos `type="email"` y `type="tel"`, atributos `autocomplete`, el atributo nativo `required` en nombre y correo, y la nota inicial de campos obligatorios (`*`). | 3.3.2 Etiquetas o instrucciones (A) | Antes solo había `placeholder`, que desaparece al empezar a escribir y confunde a personas con problemas de memoria o atención, además de impedir pulsar en la etiqueta para enfocar el campo y no abrir el teclado de correo o teléfono en móvil. |
| 15 | `index.html`, `styles/estilos.css` y `js/script.js`, validación del formulario | He añadido `novalidate` al formulario, mensajes de error concretos bajo cada campo obligatorio vinculados con `aria-describedby` y `aria-invalid="true"`, comprobación de correo con `@` y dominio, foco automático al primer campo erróneo y aviso en texto (`Error: ...`) además del borde rojo `#B00020`. | 3.3.1 Identificación de errores (A) | Antes solo ponía el borde rojo (inútil para personas daltónicas o ciegas, infringiendo también 1.4.1 Uso del color) y lanzaba un `alert()` genérico sin decir qué fallaba ni validar si el correo tenía `@`. Ahora explica claramente qué falta y cómo corregirlo. |

## 2. Retos extra (opcional)

| Reto | Qué he hecho | Criterio WCAG | Por qué |
|------|--------------|---------------|---------|
| A | He añadido el botón `<button type="button" id="btn-pausa-banner" aria-pressed="false">Pausar avisos</button>` en el banner para pausar o reanudar la marquesina, y la media query `@media (prefers-reduced-motion: reduce)` en CSS para mostrar el texto fijo sin animación si el usuario tiene activada la reducción de movimiento. | 2.2.2 Pausar, detener, ocultar (A) | Un texto que se mueve sin parar durante más de 5 segundos distrae a personas con TDAH o dificultades cognitivas, dificulta la lectura a quien lee despacio y puede provocar mareos a personas con sensibilidad al movimiento. |
| B | He añadido regiones vivas con `role="status"` y `aria-live="polite"` para anunciar el producto añadido y el total del carrito (`#aviso-carrito`) y el resultado o los errores al enviar el formulario (`#estado-formulario`), eliminando los `alert()` bloqueantes. | 4.1.3 Mensajes de estado (AA) | Antes, al pulsar «Añadir al carrito», el número cambiaba en pantalla pero una persona ciega no recibía ningún aviso salvo que bajase a buscar el contador. Con `aria-live="polite"`, el lector de pantalla anuncia el cambio al momento sin mover el foco. |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse): **Lighthouse (pestaña Accesibilidad de Chrome DevTools)**, complementada con comprobación en el **Validador HTML del W3C** (0 errores y 0 advertencias tras los cambios).

- Resultado **antes** de mis cambios (nº de errores o puntuación): **58 / 100** en Accesibilidad. Lighthouse marcó **6 categorías de errores**:
  1. Falta de atributo `alt` en las 3 imágenes de producto (`image-alt`).
  2. Bloqueo de zoom en `<meta name="viewport">` con `user-scalable="no"` y `maximum-scale=1` (`meta-viewport`).
  3. Ausencia de punto de referencia principal `<main>` (`landmark-one-main`).
  4. Contraste insuficiente en 32 elementos de texto, enlaces, botones y pie (`color-contrast`).
  5. Falta de atributo `lang` en `<html>` (`html-has-lang`).
  6. Encabezados fuera de orden secuencial (`heading-order`, `<h4>` y `<h2>`).

  ![Auditoría Lighthouse antes](capturas/lighthouse-antes.png)

- Resultado **después** de mis cambios: **100 / 100** en Accesibilidad (**0 errores**, 28 auditorías aprobadas).

  ![Auditoría Lighthouse después](capturas/lighthouse-despues.png)

- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):

  Lighthouse solo detectó **6 de las 14 mejoras** (y algunas solo parcialmente). Los demás problemas los encontré revisando el código y probando la página con teclado, zoom y lector de pantalla, porque requieren criterio humano y contexto que un algoritmo no puede evaluar:

  1. **Título genérico `Document` (Mejora 2)**: lo vi en la pestaña del navegador y en `<head>`. Lighthouse no avisa porque solo comprueba que `<title>` exista y no esté vacío, no si describe la página.

  2. **`alt="logo.png"` y el `alt` innecesario de `hero.jpg` (parte de Mejora 3)**: los detecté leyendo el HTML y escuchando con Orca. Lighthouse solo comprueba si falta el atributo `alt`, pero no entiende que `"logo.png"` es un nombre de fichero ni que la imagen del hero es decorativa.

  3. **Falta de enlace «Saltar al contenido principal» (Mejora 6)**: lo vi al pulsar Tab desde el principio y tener que pasar siempre por el menú. Lighthouse no evalúa si hay skip link.

  4. **Enlaces poco descriptivos `haz clic aquí` y tres `Más información` repetidos (Mejora 7)**: los detecté leyendo el HTML y la lista de enlaces. Para la herramienta todos tienen texto, así que los da por válidos aunque fuera de contexto no digan nada.

  5. **Eliminación del foco con `*:focus { outline: none; }` (Mejora 9)**: al navegar con Tab era imposible ver dónde estaba el cursor y al mirar `estilos.css` apareció la regla en la línea 5. Las herramientas automáticas no prueban si el foco se ve al tabular.

  6. **Anchos fijos en píxeles que rompen el zoom al 200 % y 400 % (Mejora 11)**: al reducir la ventana a 320 px aparecía un scroll horizontal de 1000 px y el hero se cortaba. Lighthouse no simula reajuste de contenido ni ampliación de texto.

  7. **Tabla de envíos sin `<caption>`, `<thead>` ni `<th>` (Mejora 12)**: la vi al revisar el HTML y comprobar cómo leía Orca las celdas sin asociarlas a su columna. Una herramienta automática no distingue bien cuándo una tabla solo con `<td>` es realmente de datos.

  8. **Botones hechos con `<div class="boton" onclick="...">` (Mejora 13)**: al recorrer la web con Tab se saltaba los 3 botones de «Añadir al carrito» y el de «Enviar mensaje». Lighthouse no analiza eventos `onclick` en `<div>` para saber que pretenden ser botones.

  9. **Campos del formulario sin `<label>` (Mejora 14)**: Lighthouse no marcó error porque el `placeholder` le sirve de respaldo para el nombre accesible, pero al escribir dentro del campo la etiqueta desaparece y no había `<label>` ni tipos `email`/`tel`.

  10. **Validación solo por borde rojo, falta de comprobación de `@`, banner animado sin pausa y carrito sin `aria-live` (Mejora 15 y Retos A y B)**: solo salen al enviar el formulario con errores, observar la marquesina en movimiento y añadir productos con Orca activado.

## 4. Pruebas manuales

(Marca con una X lo que has comprobado y anota qué has visto.)

- [x] **Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):**

  Antes de las mejoras no se veía en qué elemento estaba el foco (`outline: none`), el primer Tab caía directamente en el logo sin poder saltar el menú, y los 4 botones (`Añadir al carrito` y `Enviar mensaje`) eran completamente inaccesibles porque eran `<div>`.

  Después de los cambios he recorrido los 22 controles interactivos con Tab y Mayús+Tab en el orden visual lógico; el primer Tab muestra «Saltar al contenido principal» con borde amarillo, todos los enlaces, botones y campos muestran un contorno visible de 3 px, el botón «Pausar avisos» funciona con Espacio y Enter, y los botones del carrito y del formulario responden bien con Enter y Espacio.

- [x] **Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px):**

  Antes, al poner la ventana a 320 px de ancho (o hacer zoom al 400 %), la página mantenía 1000 px fijos y obligaba a hacer scroll horizontal, las tarjetas se salían de pantalla y la caja del hero tapaba todo.

  Tras quitar los anchos fijos y pasar a diseño fluido con unidades `rem`, tanto al 200 % (640 px) como al 400 % (320 px) no aparece ninguna barra de desplazamiento horizontal (`scrollWidth` igual a `clientWidth`), la caja del hero se coloca limpiamente debajo de la imagen, los productos se apilan en columna y la tabla de envíos y el formulario se leen enteros sin recortes.

- [x] **Probar el formulario con errores (vacío y con un correo sin @):**

  Antes, al enviarlo vacío solo ponía un borde rojo fino y sacaba una alerta genérica («Hay errores en el formulario»), y si ponías un correo sin `@` lo daba por bueno.

  Ahora, al enviarlo vacío marca `aria-invalid="true"` en Nombre y Correo, mueve el foco al campo Nombre, muestra en rojo oscuro el texto concreto debajo de cada campo (`Error: escribe tu nombre...` y `Error: introduce tu correo electrónico.`) y anuncia el total de errores en `#estado-formulario`.

  Si relleno Nombre y escribo un correo sin `@` (por ejemplo `correo-sin-arroba`), quita el error de Nombre, lleva el foco a Correo y muestra `Error: introduce un correo válido con @ y dominio (por ejemplo, nombre@ejemplo.es).`. Al poner datos válidos envía, limpia el formulario y muestra el mensaje de confirmación.

- [x] **Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto:**

  Probado con **Orca en Linux** comparando el esqueleto inicial con la versión corregida:

  - **Título e idioma**: antes anunciaba «Document» sin idioma definido; ahora lee en español «Olivar de la Sierra · Aceite de oliva virgen extra de Córdoba» (Mejoras 1 y 2).

  - **Navegación y regiones**: antes no había puntos de referencia ni enlace de salto y el logo se leía como «logo.png, enlace»; ahora lo primero es «Saltar al contenido principal, enlace», luego la cabecera con «Olivar de la Sierra, volver al inicio, enlace», la región «Navegación principal» y la región principal `<main>` (Mejoras 3, 4 y 6).

  - **Imágenes**: antes leía la portada decorativa («Fotografía de un olivar...») y no daba descripción útil de las 3 botellas; ahora omite la imagen de fondo del hero y describe cada botella («Botella de aceite de oliva virgen extra Virgen Extra Sierra», etc.) (Mejora 3).

  - **Encabezados y enlaces**: antes el título principal se leía como texto plano y luego saltaba a «Nuestros aceites, encabezado nivel 4» seguido de «Virgen Extra Sierra, encabezado nivel 2», y los enlaces sonaban como «haz clic aquí» y tres «Más información» idénticos; ahora anuncia `h1` en el título principal, `h2` en las secciones y `h3` en cada aceite, y los enlaces dicen «catálogo completo de aceites» y «Más información sobre [nombre del aceite]» (Mejoras 5 y 7).

  - **Botones y carrito**: antes los «Añadir al carrito» y «Enviar mensaje» se leían como texto estático y no se podían pulsar con teclado, y al añadir un producto no sonaba nada; ahora Orca los anuncia como botones diferenciados («Añadir al carrito Virgen Extra Sierra, botón») y al pulsarlos lee en voz alta «Virgen Extra Sierra añadido al carrito. Total: 1 producto.» gracias a `aria-live="polite"` (Mejora 13 y Reto B).

  - **Tabla y formulario**: antes las celdas de envíos se leían sueltas sin saber si eran plazo o precio y los campos no avisaban de obligatoriedad ni errores concretos; ahora anuncia el título de la tabla y los encabezados de fila/columna, indica qué campos son obligatorios («Nombre, cuadro de texto, obligatorio») y lee los mensajes de error asociados al recibir el foco (Mejoras 12, 14 y 15).

## 5. Reflexión

1. **¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:**

   Creo que la combinación del **contraste de color** (Mejora 8) junto con el **diseño fluido para zoom y pantallas pequeñas** (Mejora 11), aunque si elijo una sola me quedo con el **contraste de color**.

   No solo ayuda a personas con baja visión, presbicia o daltonismo, sino también a cualquier persona que entre desde el móvil en la calle con sol, en un monitor con poco brillo o con la vista cansada. En la plantilla original casi todo el texto estaba en gris `#999999` y los botones amarillos tenían letras blancas casi ilegibles, así que arreglarlo mejora al instante la experiencia de prácticamente el 100 % de quienes visitan la tienda.

2. **¿Por qué un `<div onclick="...">` no equivale a un `<button>`? Pon al menos tres diferencias:**

   - **Acceso por teclado**: un `<button>` entra automáticamente en el orden de tabulación (`Tab`), mientras que un `<div>` no recibe foco salvo que le pongas manualmente `tabindex="0"`.

   - **Activación con teclas**: un `<button>` nativo se activa tanto con `Enter` como con la barra espaciadora (`Espacio`) sin código extra; un `<div>` con `onclick` solo responde al clic del ratón (habría que programar a mano eventos `keydown` para ambas teclas).

   - **Semántica para lectores de pantalla**: un `<button>` expone de forma nativa el rol de «botón» al árbol de accesibilidad para que Orca o NVDA avisen al usuario de que es pulsable, mientras que un `<div>` se anuncia como texto plano sin ninguna indicación interactiva (además de perder funciones nativas como `type="submit"` o el atributo `disabled`).

3. **¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?**

   Una herramienta automática como Lighthouse solo puede comprobar reglas objetivas en el código o en estilos calculados (si falta `lang`, si falta un `alt`, si el ratio de contraste es menor de 4,5:1 o si `viewport` bloquea el zoom).

   Sin embargo, **no entiende el significado ni usa la web como una persona**: no sabe si `alt="logo.png"` describe la imagen, si `<title>Document</title>` tiene sentido, si «haz clic aquí» se entiende fuera de contexto, si un `<div>` con `onclick` pretendía ser un botón, si al pulsar Tab se ve el foco, si al ampliar al 400 % el diseño se rompe o si un mensaje de error ayuda de verdad a corregir un fallo. Por eso sacar 100 en Lighthouse es un buen mínimo, pero nunca sustituye probar con teclado, zoom y lector de pantalla.

4. **¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?**

   Ahora mismo la página cumple **WCAG 2.1 nivel AA** en los aspectos evaluados de esta práctica (incluye todos los criterios de nivel A aplicados como `1.1.1`, `1.3.1`, `2.1.1`, `2.2.2`, `2.4.1`, `2.4.2`, `2.4.4`, `3.1.1`, `3.3.1`, `3.3.2` y los de nivel AA como `1.4.3`, `1.4.4`, `1.4.10`, `2.4.7` y `4.1.3`), pero no llegaría a AAA (por ejemplo, AAA exige contraste mínimo de 7:1 en todo el texto normal, incluido el precio `#875800` que está en 6,07:1).

   Para poder certificar formalmente el nivel AA en una web real, comprobaría además el espaciado de texto personalizado (`1.4.12`), el contraste de todos los estados hover/focus y bordes en modo de alto contraste de Windows, la navegación en otros navegadores y lectores de pantalla (NVDA en Windows, VoiceOver en macOS/iOS y TalkBack en Android), y haría pruebas reales con usuarios con discapacidad.
