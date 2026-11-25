# Pautas de uso de Bricks (resumen de zeroheight)

Resumen de las páginas del styleguide «Bricks Design System» (id 101309) que ya se consultaron al
generar pantallas. `bricks-mapper` lo lee **antes** de ir a zeroheight y solo abre allí la página
de un componente que no esté aquí. Al cerrar cada pantalla, el orquestador añade las pautas nuevas
que devuelva el mapeador (sección «New guidelines» de su plan).

La API (props, valores, eventos) no sale de aquí sino del catálogo; ante un conflicto manda el
catálogo. Páginas leídas el 10/11/2026.

Incluye: Typography, Layout, Button, Input Text, Tag, Header, Sidenav, Tabs, Avatar, Breadcrumbs, Contenido, Icon Button, Divider, Text Area, Badge.

## Typography

Página de zeroheight `4139505`.

**Visión general.** Los estilos de texto sirven para mantener un estándar en la jerarquía visual de los contenidos de texto de las interfaces que realizamos.
Los estilos de texto se deben respetar, en su mayoría de veces, sin embargo, como su propio nombre lo indica, sirven para Títulos, Subtítulos y Body.
Si se tuviera la necesidad de usarlo en componentes o para otro tipo de jerarquía de información, se puede usar otra combinación de Design Tokens y documentarlo.

## Layout

Página de zeroheight `4139508`.

**Visión general.** El uso de Grids es esencial para todo lo que diseñamos. Estos nos permiten tener organización y estructura en todo lo que hacemos.

**Casos de uso.** Los Breakpoint permiten adaptar la presentación de los componentes de la interfaz a diferentes tamaños de pantalla y dispositivos, para garantizar una experiencia de usuario coherente y óptima.
*Breakpoint Desktop*
*Breakpoint Tablet*
*Breakpoint Mobile*

**Casos de uso.** Hacemos el uso de los Breakpoints según el contexto en el que se desee visualizar las etiquetas de las opciones del menú. En su forma contraida y su forma expandida.
*Caso de uso de grilla de dashboard contraído*
*Caso de uso de grilla de dasboard expandido*

## Button

Página de zeroheight `4139509`.

**Visión General.** Es un elemento de interfaz de usuario que permite al usuario interactuar desencadenando una acción.

**Tipos.** Refieren a la importancia de la acción que representan los botones.
Como lo son:
1. Button Primary
2. Button Secondary
3. Button Tertiary

**Estados.** Los estados de los botones pueden variar dependiendo de diversos factores, como la interacción del usuario, la acción que se está realizando en la plataforma, o el resultado de una operación previa.
Para ello se definen los siguientes estados:
1. Default
2. Hover
3. Pressed
4. Focus
5. Loading
6. Disable

**Tamaños.** Las dimensiones aseguran que los botones se ajusten y se integren de manera coherente en el diseño general de la interfaz de usuario.
Para ello se definen dimensiones:
1. Extra Small
2. Small
3. Medium
4. Large

**Uso adecuado.** * Tamaño de botón manipulable coherentemente
* Se dispone de tamaños mínimos para los botones
* Mantener siempre los espacios de padding establecidos
* Si en caso hubiese más de un botón mantener la coherencia del tamaño

**Pautas.** El texto es el elemento más importante de un botón, ya que comunica la acción que el usuario realizará al interactuar con él. 
Los botones deben ser claros y predecibles. Utilice un lenguaje activo que refleje la acción. Recomendamos utilizar la fórmula (verbo) + (sustantivo); sin embargo hay casos comunes o por contexto, que no necesitan sustantivo: “Guardar”, “Cerrar”, “Cancelar, “Agregar”, “Comprar” o “Eliminar”.
Utilice mayúsculas y minúsculas (capitalización tipo oración), no es necesario un punto final.
*Siga las pautas mencionadas en la sección de* *[Estilo de redacción](https://zeroheight.com/682e87486/p/127f18-content/b/408dcd)**.*
Ícono (opcional): El componente puede contener un recurso de tamaño medium (24x24px) ya sea seleccionado de la librería Global icons o  diseñado internamente, en este último caso, siguiendo las [pautas ](https://bricks.cpsaa.com.pe/682e87486/p/73e02f-icons/b/148e86)establecidas por Bricks. El icon debe ser contextual y complementar el mensaje del texto.

## Input Text

Página de zeroheight `4267808`.

**Pautas.** **Sobre el Label**
* Debe ser claro y conciso.
* Escriba el texto de manera directa sin ningún tipo de puntuación.
**Sobre el Placeholder**
* Escriba el texto de manera directa sin puntuación.
**Sobre el helper text**
Si es necesario, asegúrese de mostrar un texto de orientación que explique la forma correcta de llenar.
*Utilice mayúsculas y minúsculas (capitalización tipo oración).*

**Visión General.** Es un elemento de interfaz de usuario que permite al usuario ingresar texto.

**Estados.** Los estados de los inputs pueden variar dependiendo de los siguientes factores, como la interacción del usuario o el resultado de una operación previa.
Para ello se definen los siguientes estados:
1. Default
2. Hover
3. Focused
4. Filled
5. Disabled
6. Error
7. Completed

**Tamaños.** Las dimensiones aseguran que el input se ajuste y se integre de manera coherente en el diseño general de la interfaz de usuario.
Para ello se definen dimensiones:
1. Large
2. Medium
3. Small
4. XSmall

**Uso adecuado.** * Tamaño de input manipulable coherentemente
* Mantener distancia propuesta
* Mantener siempre los espacios de padding establecidos

## Tag

Página de zeroheight `4435417`.

**Visión General.** Componente que permite al usuario etiquetar y categorizar elementos.

**Tipos.** Los tipos de los tag varían para alertar o acentuar un elemento.
Como lo son:
1. Critical
2. Warning
3. Success
4. Informative
5. Extra option

**Uso adecuado.** * Mantener siempre la altura y el ancho establecido

**Pautas.** Utilice la menor cantidad de palabras posible para describir cada Tag.
*Utilice mayúsculas y minúsculas (capitalización tipo oración), no es necesario un punto final.*

## Header

Página de zeroheight `4619735`.

**Pautas.** Recomendamos que cada marca de Pacasmayo utilice el logotipo o nombre en su sitio web.
**Sobre las secciones**
* Utilice *labels* claros y breves, evite abreviaturas y términos desconocidos para el usuario.
* Las secciones  se organizarán de izquierda a derecha, en orden descendente de prioridad.
* Evite estructurar según la organización empresarial. Piense en el usuario, realice estudios y finalmente, refleje esos resultados en una arquitectura que facilite la navegación.

**Visión general.** Su objetivo principal es proporcionar una identificación clara de la compañía y permitir una navegación fácil dentro del contenido

**Tipos.** Los tipos de Header varian dependiendo de las necesidades de la página, para ello se definen los siguientes tipos:
1. Dashboard
2. Landing
3. Landing actions
4. Landing two actions
5. Landing custom
6. Landing actions custom
7. Landing two actions custom

**Estados.** Los estados del Header varia de acuerdo a la acción realizada.
1. Default
2. Hover
3. Pressing

**Uso adecuado.** * Mantener siempre los espacios de padding establecidos
**Flexibilidad**
Este componente es altamente flexible en cuanto a cambios de fondo de color, adaptándose a tus necesidades. 
Sin embargo, es importante tener en cuenta que cualquier fondo de color que elijas debe cumplir con rigurosos criterios de accesibilidad y contraste, que podrás encontrar en la siguiente [guía.](https://brickspacasmayo.zeroheight.com/styleguide/s/101309/p/197f6e-accesibility/b/54cdc3)

## Sidenav

Página de zeroheight `4652124`.

**Pautas.** Escriba cada item del Sidenav de forma clara y concisa, sin ningún signo de puntuación. Se recomienda mantener los textos en un máximo de dos líneas, ya que estos al ocupar mucho espacio, afectarán la apariencia del componente en los diferentes tamaños de pantalla.
Para una mejor organización, puede optar por mostrar los elementos según la frecuencia de uso, importancia o según la arquitectura que facilitará la experiencia del usuario. Sea claro y directo con el hecho que desea comunicar.
Tenga cuidado con la nomenclatura escogida para los items que contengan otros elementos. Debe buscar un título adecuado, que ayude a las personas a predecir los elementos del grupo. 
**Íconos:** El componente contiene recursos de tamaño medium (24x24px), puede seleccionarlos de la librería Global icons o  diseñarlos previamente siguiendo las [pautas](https://bricks.cpsaa.com.pe/682e87486/p/73e02f-icons/b/148e86) establecidas por Bricks. El icon debe ser contextual y complementar el texto del item.
*Utilice mayúsculas y minúsculas (capitalización tipo oración).*

**Visión General.** Es un elemento de interfaz de usuario que proporciona una forma de navegación jerárquica en un diseño web o de aplicaciones.

**Tipos.** Los tipos de los Sidenav varían para visualizar texto o solo icon.
Como lo son:
1. Contracted
2. Expanded

**Estados.** Los estados de los átomos del Sidenav varían para mantener un constraste adecuado, tanto de color como de forma entre los diferentes items.
Para el tipo Contracted contamos con los siguientes estados:
1. Default
2. Active
3. Hover

**Uso adecuado.** * Mantener siempre los espacios de padding establecidos
* Mantener siempre los espacios de padding establecidos
* Si en caso hubiese submenú activar la variante

## Tabs

Página de zeroheight `4707185`.

**Pautas.** Redacte cada etiqueta de manera clara y concisa para que cada sección sea fácilmente identificable.
Se recomienda no usar más de tres palabras.
*Utilice mayúsculas y minúsculas (capitalización tipo oración), no es necesario un punto final.*

**Visión General.** Es  un elemento interactivo que se utiliza para organizar y mostrar contenido en diferentes pestañas, estas son como secciones separadas que se pueden seleccionar haciendo clic en ellas y muestran contenido relevante asociado.

**Estados.** Los estados de los Tabs pueden variar dependiendo de los siguientes factores, como la interacción del usuario o el resultado de una operación previa.
Para ello se definen los siguientes estados:
1. Disabled
2. Hover
3. Pressed
4. Focused
5. Disabled

**Tipos.** Refiere a los Tabs en horizontal, vertical, con y sin icono.

**Lineamientos.** * El componente tendrá por defecto, 10 items. De estos, solo 4 serán visibles inicialmente, mientras que los demás permanecerán ocultos y a disposición del diseñador para su uso según sea necesario.
* Cada item cuenta con un Badge, inicialmente oculto, a disponibilidad del diseñador.

**Uso adecuado.** * Mantener siempre los espacios de padding establecidos.
* Mantener siempre los espacios de padding establecidos.

## Avatar

Página de zeroheight `4780363`.

**Visión General.** Es una representación visual de un usuario, generalmente en forma de una pequeña imagen o icono.

**Tipos.** Los Avatar tienen diferentes  tipos como:
Como lo son
1. Icon
2. Label
3. Img

**Tamaños.** Se tienen 5 tamaños de cada tipo de Avatar, y pueden variar los colores, como lo tenemos a continuación.

**Uso adecuado.** * Mantener siempre la altura y el ancho establecido

**Pautas.** Se recomienda priorizar imágenes para representar personas, en caso de no estar disponible, el componente tiene la variante Icon, el cual cuenta con un recurso predeterminado de la librería Global icon. Como tercera opción, considere el uso del tipo Label para garantizar una representación visual efectiva en todas las circunstancias.

## Breadcrumbs

Página de zeroheight `4943829`.

**Pautas.** Los enlaces de todas las páginas deben ser concisos y transmitir de manera efectiva la ubicación o sección a la que dirigen.
Por defecto, la página actual no es un enlace interactivo.
Los items tienen un límite de 30 caracteres como máximo. El texto completo se mostrará con un componente [Tooltip](https://zeroheight.com/682e87486/p/056de5-tooltip/b/32e1a2) en el estado hover del elipsis.
**Ícono (opcional):** El componente puede contener un recurso de tamaño medium (16x16px) en el primer item, ya sea seleccionado de la librería Global icons o  diseñado internamente, en este último caso, siguiendo las [pautas](https://bricks.cpsaa.com.pe/682e87486/p/73e02f-icons/b/148e86) establecidas por Bricks. El icon debe ser contextual y complementar el mensaje del texto.
**Siga las pautas mencionadas en la sección de* *[Estilo de redacción](https://zeroheight.com/682e87486/p/127f18-content/b/408dcd)**.*

**Visión general.** Es un elemento que se utiliza para mostrar la ubicación actual del usuario dentro de la estructura de un sitio web o aplicación.

**Tipos.** El componente tiene dos presentaciones:
1. **Breadcrumbs default**
**2.Breadcrumbs with icon**

**Lineamientos.** * En Desktop, el componente acepta como máximo el uso de 5 items, en caso de contar con más, se utilizará el elipsis.
* En Mobile, el componente acepta como máximo el uso de 3 items, en caso de contar con más, se utilizará el elipsis.
* Los items tienen un límite de 30 caracteres como máximo.  El texto completo se mostrará con un **componente Tooltip** en el estado hover del elipsis.
* El texto utiliza mayúsculas y minúsculas.
* El primer item debe reenviar a la página de inicio.
* Todos los items son cliqueables, excepto el correspondiente a la página actual, el cual tiene un estilo en Bold.

## Contenido

Página de zeroheight `4974782`.

**Variantes de uso existentes.** * **X y @**
Forma que está quedando desfasada, debido a que su uso genera dificultades en los lectores de pantalla por ser impronunciable. Asimismo, las palabras con estas variantes, terminan siendo leídas como si estuvieran escritas con la letra “**o**”. 
`Ej: “Bienvenidxs” "Bienvenid@s"` **`->`** `“Bienvenid`**`O`**`s”`
* **O/a y os/as**
Al igual que la propuesta anterior, esta variante causa problemas debido su poca legibilidad al utilizar el slash “/” y al ser irreproducible por los lectores de pantalla, la accesibilidad de nuestro producto se ve afectada. Sin embargo, su uso puede ser aceptado en apartados donde se cuente con un mínimo de espacio.
 `Ej: "Bienvenido/a", "bienvenidos/as"`
* **e/es**
Si bien es una opción que está generando adeptos, actualmente todavía existe rechazo a su uso, considerándolo innecesario o un insulto a la lengua española*`1`*. Por estas razones y por la complicación de la traducción, no es una variante recomendable de usar.
`Ej: "Bienvenide", "bienvenides"`
* **Desdoblamiento: Todos y todas**
Es una opción de escritura binaria, sin embargo su gran desventaja es que genera una extensión de los textos y su uso repetido en un mismo párrafo puede ocasionar rechazo a la lectura.
`Ej: "Bienvenidos y bienvenidas"`

**Visión general.** Cada contenido que realicemos debe ser un reflejo de la voz y personalidad de Pacasmayo, teniendo en cuanta los valores y principios de la marca. 
Pacasmayo busca trascender en cada paso que realiza. Nuestro objetivo es que mediante un cuidadoso manejo de la voz y tono podamos crear emociones y propiciar el ambiente adecuado para generar una conexión real con nuestros distintos usuarios.
> **¿A quién va dirigido?**
> Las pautas y recomendaciones que dejamos a continuación han sido redactadas para cada persona que trabaje comunicándose con el usuario de Pacasmayo: product managers, developers, designers, marketers, etc.  Queremos mantener y transmitir nuestra esencia a través de todos los productos digitales.

## Icon Button

Página de zeroheight `5121120`.

**Pautas.** El icon es el elemento más importante del componente, ya que comunica la acción que el usuario realizará al interactuar con él.
El recurso debe ser del tamaño medium (24x24px) y debe ser seleccionado de la librería Global icons o  diseñado internamente, en este último caso, siguiendo las [pautas](https://bricks.cpsaa.com.pe/682e87486/p/73e02f-icons/b/148e86) establecidas por Bricks.

**Visión general.** El Icon button es un elemento de interfaz de usuario que permite al usuario interactuar desencadenando una acción.

**Uso adecuado.** * Mantener siempre la altura y el ancho establecido
* Mantener siempre la altura y el ancho establecido

## Divider

Página de zeroheight `5471358`.

**Visión general.** Elemento utilizado para separar o dividir secciones de contenido dentro de una interfaz de usuario.

**Tipos.** Se cuenta con dos presentaciones:1. Basic
2. Brand

**Uso adecuado.** * Mantener siempre la altura establecida.

## Text Area

Página de zeroheight `5703658`.

**Pautas.** **Sobre el Label**
* Debe ser claro y conciso.
* Escriba el texto de manera directa sin ningún tipo de puntuación.
* Describa qué se debe escribir (ej. “Descripción del proyecto”).
**Sobre el Placeholder**
* Escriba el texto de manera directa sin puntuación.
* Úsalo para dar un ejemplo breve (ej. “Escribe una breve descripción…”).
**Sobre el Helper text**
* Si es necesario, asegúrese de mostrar un texto de orientación que explique la forma correcta de llenar.
* Muestre reglas o restricciones si aplica (ej. “Máximo 180 caracteres”).
*Utilice mayúsculas y minúsculas (capitalización tipo oración).*

**Visión General.** Campo de texto utilizado para ingresar y editar varias líneas dentro de una interfaz.

**Estados.** Los estados del componente pueden variar dependiendo de los siguientes factores, como la interacción del usuario o el resultado de una operación previa.
Para ello se definen los siguientes estados:
1. Default
2. Hover
3. Focused
4. Filled
5. Disabled
6. Error
7. Completed

**Uso adecuado.** * Mantener siempre los espacios de padding establecidos.

**Lineamientos.** * Dentro de las variantes para los dispositivos Desktop, se incluye el icon de "Expanded", el cual permite al usuario que redimensione según su preferencia, respetando los tamaños mínimos indicados.
* El contador de caracteres es editable de acuerdo a necesidad.

## Badge

Página de zeroheight `5803826`.

**Visión General.** Es un componente tipo insignia que se utiliza para mostrar información adicional, generalmente de forma breve y concisa. Son útiles para destacar estatus, notificaciones y/o cantidades.

**Tipos.** Los tipos de Badge varían de acuerdo a su funcionamiento:
1. Notification
2. Status

## Date Picker

zeroheight `4738611`. Calendario interactivo. Tipos: Default y con calendario abierto (izquierda/derecha).
Tamaños: Large, Medium, Small, XSmall (más Inverse). Siempre con label claro y descriptivo, redacción
directa (sin interrogaciones) y formato día/mes/año; en rangos, fecha posterior a la actual.

## Input Select

zeroheight `4634800`. Más de 1 opción; 4 visibles y el resto con scroll; ancho mínimo 96 px; texto largo
con «…»; helper de 2 líneas como máximo. Label y placeholder concisos y sin puntuación; opciones
ordenadas alfabética o numéricamente; con 3 opciones o menos, valorar Radio button o Checkbox.

## Switch

zeroheight `5001156`. Tamaños Small y Medium. Para una respuesta inmediata, sin «Guardar». Texto en
capitalización tipo oración, sin puntuación y de 4 palabras o menos. Izquierda = desactivado,
derecha = activado. No cambiar los colores de Bricks.

## Alert

zeroheight `4678425`. Tipos: Warning, Critical, Success, Informative, Extra; con o sin título (máximo
2 líneas). El cuerpo crece hacia abajo; no fijar alto ni ancho. Flotante a 16 px de los bordes. Usar con
moderación y evitar títulos genéricos.
