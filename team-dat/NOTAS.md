# TEAM DAT – David Alzas Team · Landing — notas de trabajo

Notas para retomar el proyecto en una sesión nueva. El repositorio es público: aquí no va nada privado.

## Qué es

Variante de la landing con la **nueva marca de servicio de David: TEAM DAT – David Alzas Team** (pedida el 30-11-2026). Es una copia de `kaizen/` transformada: misma estructura, diseño y técnica; marca, textos y argumentos nuevos. La versión Kaizen sigue intacta en `kaizen/` por si David decide volver a ella.

- **Posicionamiento:** equipo de transformación física online, especializado en estética y composición corporal, para hombres de 25 a 45 años: perder grasa, ganar masa muscular, recomposición. El diferencial es el criterio profesional de David y la personalización real.
- **Concepto de marca:** «TEAM DAT – Un equipo. Una estrategia para cada persona.» Nunca presentarlo como un método cerrado e igual para todos.
- **Para quién, sobre todo:** personas **comprometidas** (pedido por David el 30-11-2026). Va en la etiqueta de la portada («Para hombres comprometidos de 25 a 45 años»), en la frase bajo «TEAM DAT no es para todo el mundo» y como primer punto de «Es para ti si…». Su Jotform ya pregunta del 1 al 5 por el compromiso.
- **Acción del visitante:** rellenar la solicitud (el mismo Jotform) → David contacta en menos de 48 h → llamada de valoración.
- **Carpeta:** `team-dat/` · se publica en Vercel en `/team-dat/` (misma rama y proyecto que Kaizen).
- **Vista previa privada (claude.ai):** https://claude.ai/artifact/HVj3xmyynsxtqaHjanavH5 · se actualiza con `python3 team-dat/src/build.py --artifact RUTA.html` y publicando ese archivo con las imágenes de `team-dat/assets`.

## TEAM DAT: decisiones de marca y contenido

| Tema | Decisión |
|---|---|
| Kaizen | Eliminado por completo de la página (textos, botones, dudas, metadatos, cinta, manifiesto con kanji). |
| Marcas | El **triángulo** y el **monograma DA** son la marca personal de David (el triángulo **no** es de Kaizen). Triángulo: cabecera junto a «TEAM DAT», sello del compromiso, pie y separador de la cinta. DA (redibujado en SVG a partir de `assets/logo-da.png`, coincide al 97 %): centro de la portada y pie. |
| Titular | Desde el 03-12-2026 (pedido por David): «Llevas años intentando perder grasa, pero tu barriga sigue ahí.» Composición: marca DA arriba y centrada (ya no entre palabras: no debe ir pegada a «barriga»), «Llevas años intentando perder grasa, pero» con contorno azul (`.ht1 em`) y «Tu barriga sigue ahí.» en grande (`.ht2`) con el trazo a mano bajo «sigue ahí.». En escritorio cada parte va en una línea; en móvil, dos y dos. El título es una columna flexible pegada abajo: la marca ocupa el espacio que sobra (máx. 15vw/240 px en escritorio, 34vw/190 px en móvil). Antes: «Tu físico, con una estrategia para ti.». |
| Mensajes | Dejar de entrenar sin dirección y de seguir dietas genéricas; estrategia según objetivo, punto de partida y agenda; seguimiento y ajustes; criterio profesional; transformación que se pueda mantener. Sin promesas milagro ni resultados garantizados. |
| Secciones | Misma estructura que Kaizen. «Qué significa Kaizen» pasa a «Nuestra filosofía» (`#filosofia`); «El mecanismo» pasa a «La diferencia» (plan genérico frente a tu estrategia); «Así funciona Kaizen» pasa a «Así trabajamos» (las cinco etapas de la montaña se mantienen, sin las etiquetas «Campo base», «Campamento I–III» y «Cumbre», que David pidió quitar el 01-12-2026). |
| Dudas | Nueva: «¿Sirve si quiero ganar músculo y no solo perder grasa?». |
| Dudas al final (03-12-2026) | Pedido por David: la sección de dudas (`#dudas`) pasa a ser la última, después de la reserva y de la frase de cierre, justo antes del pie. Lleva un botón «Reservar mi llamada» (`href="#reserva"`) bajo «¿Tienes otra duda?…» para volver al calendario. Arreglado de paso en móvil: el desplazamiento suave del navegador se cancelaba si algo cambiaba de tamaño por el camino (el calendario de Calendly encogía 38 px al cargarse) y el salto se quedaba ~400 px corto, también desde la barra fija «Quiero mi estrategia». Ahora el calendario reserva su altura real (602 px) y, sin Lenis, los saltos pasan por `smoothTo()`, que comprueba al terminar (`scrollend`) y completa el salto si hace falta. Pruebas: ambos saltos llegan a 76 px del borde (la cabecera). |
| Orden como la web actual (03-12-2026) | Pedido por David («sigue el orden de davidalzascoach.com», por ejemplo el compromiso). Orden: 1 Portada · 2 Historia («Sé lo que se siente», justo tras la portada) · 3 El problema (los lunes y «¿Te suena?») · 4 Cómo funciona (`#metodo`: «Empezamos por ti, no por un plan» y las cuatro tarjetas; su etiqueta pasa de «La diferencia» a «Cómo funciona») · 5 Filosofía · 6 Así trabajamos (el ascenso) · 7 La diferencia (`#diferencia`, sección nueva con la comparativa plan genérico frente a tu estrategia; título y entradilla tomados de la web actual: «No es otra dieta. Ni mucho menos otro reto.» / «La diferencia no está en la «intensidad»…») · 8 Resultados · 9 La mochila · 10 Para quién · 11 El compromiso (`#compromiso`, sección propia justo antes de la reserva: tarjeta centrada con sello, como «El compromiso Kaizen» de la web actual; el texto de David, con sus condiciones de 8 semanas, no cambia) · 12 Reserva · 13 Dudas. La mochila, Para quién y Dudas no existen en la web actual: van donde mejor encajan sin romper ese orden. Una prueba vigila el orden. |
| Texto bajo el titular (03-12-2026) | Pedido por David (la frase del gancho acabó siendo el titular, así que aquí ya no se repite): «Cada vez te cuesta más verte bien, sentirte cómodo con tu cuerpo y conseguir un físico que realmente te guste. **Necesitas un programa que funcione y que esté adaptado a ti.**» En móvil, el escenario de la portada crece para absorber el espacio sobrante (el hueco queda arriba, en el cielo, y no entre el titular y este texto). (corregido «a tí» → «a ti» y «sea adaptado» → «esté adaptado»). Primero se probó encima del título y David pidió ponerlo debajo. La oferta (entrenamiento y alimentación a medida, seguimiento 1 a 1) sigue explicada más abajo. El botón de la portada sigue visible sin bajar en 360-414 px, 768 px y portátiles de 1200×610 a 1920×950. |
| Titular en portátiles bajos (03-12-2026) | (Aplicado al titular anterior; el nuevo usa la misma idea: tamaños limitados por la altura del escenario, `min(8,4vw, 27 %)` el golpe y `min(3,3vw, 7,5 %)` el planteamiento, y una prueba en 8 tamaños.) El tamaño del titular dependía solo del ancho (13,5vw y 10,4vw) y en ventanas anchas y bajas (portátiles de 1366×768 con el navegador: ~1366×657) «PARA TI.» pisaba «FÍSICO,» (−16 px). Ahora el tamaño es el menor entre el ancho y la altura del escenario: `min(13,5vw, 36 % de --stage-h)` y `min(10,4vw, 28 %)`. En 1440×900 o más no cambia nada. Una prueba exige ≥ 12 px de aire en 1366×657, 1200×610 y 1440×760. Nota: la comprobación local de la vista previa sin `<!doctype html>` se ve en modo de compatibilidad (BackCompat) y descoloca el titular; la vista previa real de claude.ai sí lleva doctype (el servicio la envuelve al publicar). |
| Mejoras de diseño nocturnas (03-12-2026) | Inspiradas en referencias premium (Awwwards: «Whiteout · An Ascent», COACHEDBY® Club, La Huella; guías de conversión de coaches). 1) Foco de luz que sigue al ratón dentro de las tarjetas flotantes (¿Te suena?, El acompañamiento y La diferencia; `::after` con `z-index:-1` bajo el texto; solo con ratón). 2) Efecto magnético en todos los botones de acción de las secciones (`data-magnetic`; no en la cabecera ni en la barra fija del móvil). 3) El menú marca la sección en la que estás (`aria-current="location"`, línea azul). 4) Las dudas se abren con transición suave donde el navegador lo admite (`::details-content` + `interpolate-size`). 5) Testimonio real de Ivan junto a la reserva (`.voice`, el mismo texto de Resultados, e107 = e209: si se cambia uno, hay que cambiar el otro; una prueba lo vigila). 6) Icono SVG nítido (`assets/favicon.svg`) y `apple-touch-icon`. Propuestas que necesitan a David (no hechas): precio visible, vídeo suyo, más testimonios, WhatsApp. |
| Tipografías propias (03-12-2026) | Anton, Instrument Sans (variable 400-700) y JetBrains Mono 500, subconjunto latino, en `assets/fonts/` (licencia SIL OFL), con `@font-face` al principio de `styles.css` y `<link rel="preload" as="font">` en `build.py`. Ya no se usa Google Fonts: eliminaba el salto del titular al cambiar de letra (CLS 0,26 → 0 en escritorio; 0,16 → 0 en móvil), adelanta el contenido principal (LCP en móvil 4G lento 1,43 → 0,97 s) y evita enviar la IP de cada visita a Google (riesgo RGPD). Si se añade un carácter fuera del rango latino (p. ej. flechas →), se verá con la letra del sistema. |
| Auditoría nocturna (03-12-2026) | Revisión automática en 1440, 1024, 768, 390 y 360 px. Arreglado: «−50 kg» se salía de su tarjeta en móviles de 360-400 px (tarjetas de cifras iguales en móvil); pies de foto de la historia a 10 px (antes 8,5 px); altímetro a 10 px; zonas táctiles de 44 px en el logo y los enlaces del pie y del calendario (relleno + margen negativo, sin mover nada); enlace «Saltar al contenido» para teclado (el desplazamiento suave no lo intercepta); el H1 se leía «Tufísico… estrategiapara» para buscadores (espacios invisibles `.sp`); metadatos og:locale, og:site_name y tamaño/texto alternativo de la imagen; `assets/og.jpg` regenerada con `tools/og.js` desde la portada actual («comprometidos»). Contraste de todos los textos ≥ 4,5:1. Los avisos de consola restantes son de Calendly/Jotform o del navegador de pruebas. |
| Botones flotantes | Pedido por David el 03-12-2026: «Quiero mi estrategia», «Empezar» y demás botones de acción flotan a juego con las tarjetas: vaivén de 5 px (2,5 px el pequeño de la cabecera) a 3,5 s (la mitad del ritmo de las tarjetas), sombra azul «en el suelo» que se estrecha al subir (`::after`) y filo de luz arriba (`::before`). Usa la propiedad `translate` para no pisar el `transform` del botón magnético. Se para al pasar el ratón o con el foco del teclado, y no se mueve con movimiento reducido. En las pruebas, el botón se pulsa con `force: true` porque nunca está quieto. |
| La diferencia | Rehecha entera el 02-12-2026 (pedido de David: «ponlo de otra manera, el apartado entero»). Título «Empezamos por ti, no por un plan.». Sin gráfico (era abstracto, necesitaba aviso de «no son datos» y en móvil no se entendía) ni tabla tachada. Ahora: 1) «Cómo se construye tu estrategia», una suma en tarjetas: Tu objetivo + Tu punto de partida + Tu día a día = Tu estrategia (tarjeta azul con el triángulo); en tableta las tres arriba y el resultado debajo; en móvil apiladas con los signos entre ellas; 2) dos tarjetas «Un plan genérico» (✕) frente a «Tu estrategia en Team DAT» (✓). Los signos + y = son decorativos (`content: "+" / ""`, no se leen en voz alta). |
| Historia | Texto de David del 02-12-2026, palabra por palabra (volumen sucio de 65 a 95 kg, «¿Qué coño estoy haciendo?», formación continua, −25 kg y más músculo en 9 meses, criterio y estrategia adaptada a la persona). Ya no menciona el CPE de Fit Generation. Negritas en los kilos, el resultado y la forma de trabajar. |
| Fotos | Sin aspecto de copia pegada (sin papel, cinta ni giro), pedido por David el 01-12-2026. Resultados: antes y después juntos en una pieza redondeada con una flecha en medio y etiquetas en píldora («Después» en azul). Historia: tres fotos limpias que suben como escalones (Antes → En el camino → Hoy). |
| Retrato de David (26-12-2026) | David envió una foto profesional («ponla donde tú quieras»). Va en la Historia y no en la portada (la portada lleva el logotipo, ver «Portada»): es su historia de fundador y el retrato le pone cara antes del relato. Escritorio: texto a la izquierda, retrato grande a la derecha y las tres fotos debajo. Móvil: retrato, texto y las tres fotos. Pie editable «David Alzas · Fundador de Team DAT» (`e217`, `e218`). Foto real, solo recortada y reducida (`david-retrato-480/640/800/1000.webp`). El mismo día pidió cambiar la foto de «Hoy» por la suya del gimnasio (doble bíceps): recorte 3:4, caja `0,520,1197,2116` de la original. Pendiente de su aprobación para llevarlo a davidalzascoach.com. |
| Pruebas | Las mismas y reales: +50 clientes, −50 kg, casos de David, Ivan y Juan Pablo. La cita de David termina en «Por eso creé TEAM DAT.» |
| Formulario | El Jotform es el mismo que el de Kaizen; su pantalla de bienvenida lleva el triángulo, que encaja con la marca. |
| Reserva primero | Pedido por David el 02-12-2026: **primero se reserva la llamada en Calendly y después se rellena el formulario**, para que nadie deje la solicitud sin reservar. La tarjeta de `#aplicar` (`#reserva`) tiene dos pasos: 1) calendario de Calendly incrustado (`calendly.com/withdavidalzas/30min`, con `hide_event_type_details=1` para que no se vea el nombre del evento); 2) el Jotform, que **no se carga** hasta que Calendly avisa de la reserva (mensaje `calendly.event_scheduled`, solo si viene de `https://calendly.com`). La reserva se recuerda 14 días en el navegador (`localStorage`, clave `tdat-llamada-reservada`). Si el calendario se abre en otra pestaña, y solo entonces, aparece «continúa con tu solicitud». En la vista previa de claude.ai salen botones en el mismo orden. Los parámetros `utm_*` viajan a Calendly y a Jotform. |
| Presentación de la reserva | Pedido por David el 02-12-2026 con una captura de davidalzascoach.com: Calendly y el formulario van «como en la web actual». Marco oscuro redondeado (`.bezel`: 12 px de margen, radio 22/14 px, brillo azul suave), embebido alto y sin barras, círculo «Cargando…» mientras carga y nota pequeña centrada debajo. Los pasos 1·2 y la frase de introducción quedan encima, fuera del marco. Calendly gratuito no admite colores propios: su iframe lleva `filter: invert(.95) hue-rotate(180deg)` para quedar oscuro (las banderitas del prefijo salen con colores cambiados; con el plan Standard de Calendly se usarían colores reales). El script de Jotform sustituye el iframe por una copia: el círculo se quita con su aviso `formSettled`/`setHeight`, con la carga escuchada en el contenedor y, como red, a los 8 s. |
| Calendly (ajustes de David) | Evento «Llamada de valoración TEAM DAT» (renombrado desde «…Kaizen» el 02-12-2026 con el conector de Calendly, junto con la descripción), 30 min, por teléfono (David llama), reservas hasta 3 días vista, con 3 preguntas propias. El enlace no cambió. Idioma del evento cambiado a español el mismo día. |
| Jotform tras enviar | El formulario tiene activada una **redirección al terminar** (no se ve la dirección desde fuera; probablemente a Calendly, el orden antiguo). Con TEAM DAT publicada (04-12-2026) hay que cambiarla por la página de gracias, o la persona volvería a ver el calendario. Con el visto bueno de David, el 04-12-2026 se dejó escrito el contenido de la página de gracias: título «¡Solicitud recibida!» y texto «Gracias por reservar tu llamada. Antes de la llamada te escribiré por WhatsApp al número que me has dado, y después te llamaré a la hora que elegiste. Si necesitas cambiar la hora, usa el enlace del correo de confirmación de Calendly. David · TEAM DAT» (David avisa por WhatsApp antes de cada llamada; el conector solo admite título y subtítulo, por eso la firma va al final del texto). El conector de Jotform no puede cambiar la redirección: lo hace David en el editor del formulario, Configuración → Página de agradecimiento → «Mostrar una página de agradecimiento». La web antigua enlazaba el mismo formulario con su dirección de equipo (`form.jotform.com/team/260648253649062/asesorias-fitness-`): 260648253649062 es el equipo, el formulario es 260646326019052. |
| Pregunta repetida en Jotform | «¿Cuántos días crees que podrás entrenar cada semana de manera realista?» salía dos veces y obligatoria (`id_19`, texto; `id_20`, opciones). Con el visto bueno de David, el 04-12-2026 se ocultó la de texto (`id_19`) y se hizo opcional, sin borrarla, para no perder las respuestas de las 8 solicitudes anteriores. Comprobado en el formulario público (es de tarjetas: una pregunta por pantalla). No hacer recorridos de prueba rellenando el formulario: podrían quedar solicitudes a medias en la cuenta de David. |

## Editar textos con el ratón (vista previa)

David puede cambiar los textos él mismo desde la vista previa de claude.ai: botón «Editar textos» abajo a la izquierda → clic en un texto → escribir → «Guardar». Enter termina, Mayús+Enter hace salto de línea y Ctrl+I destaca en azul (se guarda como `<em>`).

- **Cómo funciona:** cada texto editable de `src/body.html` lleva `data-e="eN"` (194 marcados con `tools/marcar_editables.py`; las claves no se cambian nunca). El editor (`src/editor.js` y `src/editor.css`) solo entra con `build.py --artifact`; la web publicada no lo lleva. Al guardar, la página publica `edits.json` en el propio artefacto (capacidad `artifact`, forma de archivos) y lo aplica al cargar antes de arrancar `app.js`.
- **Pasarlo a la web:** leer `edits.json` del artefacto (Artifact `read` con `path: "edits.json"`), `python3 tools/aplicar_ediciones.py edits.json`, `python3 build.py` y probar. Solo se conservan `<em>`, `<strong>`, `<b>`, `<small>` y `<br>`; el resto queda en texto plano. Tras aplicarlo, publicar la vista previa de nuevo con un `edits.json` vacío o sin él, para no aplicar los cambios dos veces.
- **Elementos nuevos:** si se añade un texto a `body.html`, volver a pasar `tools/marcar_editables.py`: numera solo los nuevos, desde el número más alto.

Las secciones de abajo vienen de la versión Kaizen: la técnica (estructura de archivos, pruebas, fondos, tarjetas flotantes) es la misma; los textos vigentes están en `src/body.html`.

## Cómo trabajar con David

- Responder siempre en español, tono formal y cercano, sin tecnicismos; guiar paso a paso.
- Quiere **ver el avance**: enviar láminas con capturas por secciones, comparaciones de antes y ahora y vídeos del recorrido.
- Usar la skill `kaizen-web-inmersiva`. Cuestionar lo que se pueda mejorar y proponer alternativas.
- No inventar testimonios, cifras ni garantías. Sin promesas de resultado ni plazos milagro.

## Decisiones ya tomadas

| Tema | Decisión |
|---|---|
| Formulario | Su Jotform actual, incrustado. ID `260646326019052`. En TEAM DAT va **después** de reservar en Calendly (ver «Reserva primero»). |
| Precio | No se muestra: se explica en la llamada de valoración. |
| Compromiso | Con condiciones: seguir el plan y las revisiones las primeras 8 semanas (plazo por confirmar). |
| Pruebas | +50 clientes, −50 kg, y los casos de David, Ivan y Juan Pablo (con permiso). |
| Color | Azul de marca sobre noche; hueso para pruebas y dudas. |
| Letra | **Sin cursiva.** No le gusta la cursiva con serifa. |
| Concepto | «La ascensión»: una subida de la noche al amanecer. |
| Tarjetas flotantes | «¿Te suena?», Resultados y El acompañamiento van en tarjetas con sombra profunda y un vaivén lento (pedido por David el 24-11-2026). El 30-11-2026 pidió «buenas separaciones»: las rejillas de ¿Te suena? y El acompañamiento son regulares (sin columnas desplazadas) y sus tarjetas flotan **a la vez**, para que los huecos no cambien nunca; la vida individual la pone el filo de luz de cada tarjeta, que se enciende en ola. No volver a desacompasar el vaivén de tarjetas que están en filas. El vaivén usa la propiedad CSS `translate` para no pisar el `transform` de las animaciones de entrada, y se apaga con movimiento reducido. |
| Portada | **Logotipo Kaizen, no foto** (pedido por David el 13-11-2026). El triángulo va dibujado en SVG entre «Pierde» y «grasa»; en móvil, encima del titular. La foto de David sigue en Historia y Resultados. |
| Alto de pantalla fijo (04-12-2026) | David vio en Instagram que la página «pasa a otra parte» al bajar o subir. Causa: el navegador de Instagram cambia el alto de la ventana cada vez que su barra aparece o se esconde (al cambiar de bajar a subir), y las secciones medidas en unidades de pantalla (vh/svh: portada, 52 lunes, el ascenso, la cumbre) cambiaban de alto con ella; todo lo de debajo se movía hasta unos 850 px, y en iPhone nada lo compensa. Arreglo: un script en la cabecera (`pantalla_js` en `build.py`) mide el alto al cargar y lo guarda en la variable `--pantalla`; en móviles y tabletas solo vuelve a medir si cambia el ancho (al girar la pantalla) y en ordenador sigue siempre a la ventana. Las alturas, márgenes y tamaños que dependían del alto usan `calc(var(--pantalla) * …)`; también los escenarios fijos de 52 lunes y del ascenso, para que su contenido no se mueva ni cambie de tamaño. Solo los fondos fijos (`#sky`, `.plate`) siguen en `100lvh`, para cubrir siempre la pantalla. Si la ventana crece, la sombra del escenario del ascenso (`box-shadow`) rellena de noche el hueco bajo las fotos; «La diferencia» la tapa al terminar. Con la ventana quieta el diseño es idéntico al anterior (comprobado en cinco tamaños). **Regla:** no volver a usar vh/svh/dvh en alturas, márgenes o tamaños de las secciones; usar `--pantalla`. Lo vigila `src/tools/saltos.js`. |

## Dirección de arte

- **Concepto:** la página es una ascensión. La montaña es el hilo; las secciones opacas son los altos del camino y el hueso marca que ya hay luz.
- **Fotos de la montaña:** cuatro imágenes de la misma cumbre (noche, hora azul, primera luz, amanecer arriba), generadas con IA. Solo paisaje: David y sus clientes salen siempre con sus fotos reales.
- **Color (variables en `styles.css`):** noche `#05070D`, azul `#2B63D6`, azul claro `#4C7DF0`, hielo `#A9C3FF`, azul profundo `#1141A3`, hueso `#EFECE4`, amanecer `#F2B38B`.
- **Letras:** Anton (titulares, mayúsculas), Instrument Sans (texto), JetBrains Mono (etiquetas pequeñas).
- **Énfasis en titulares:** misma letra de titulares, en azul hielo (en hueso, azul profundo). En la portada el conector «Y QUE ESTA VEZ» va en contorno.
- **Interlineado de titulares 1,14:** las mayúsculas con tilde y la Ñ suben; con menos, tocan la línea de arriba.
- **Referencias que envió (vídeos de TikTok):** web de un piloto de carreras (titulares enormes, retrato recortado, collage, color de acento); web de una empresa con montañas fotorrealistas que cambian al hacer scroll; web azul en 3D con números de contorno. Descartada: la de partículas doradas y flores (3D experimental).

## Estructura de la página

| # | Sección | `id` | Qué hace |
|---|---|---|---|
| 1 | Portada | `#hero` | «Pierde grasa y que esta vez dure». El logotipo Kaizen (triángulo en SVG, se dibuja al cargar) entre las dos palabras, bajo la Vía Láctea y con la cumbre al fondo. CTA y prueba social. |
| 2 | Los 52 lunes | `#problema` | Escena fija: el contador sube y las semanas se tachan. Después, «¿Te suena?»: seis frases del cliente en tarjetas flotantes (rejilla de 3 columnas con huecos iguales de 28 px; 2 en tableta; 1 en móvil). |
| 3 | Historia | `#historia` | Retrato de David. De 65 a 95 kg, formación, −25 kg en 9 meses. Tres fotos (Antes, En el camino, Hoy). |
| 4 | Manifiesto | `#kaizen` | Qué significa Kaizen; las palabras se encienden al bajar. |
| 5 | Mecanismo | `#metodo` | Gráfico «rebote frente a paso a paso» (ilustración) y tabla comparativa. |
| 6 | El ascenso | `#ascenso` | Escena fija: cinco etapas sobre una película de cuatro fotos que cambian con las etapas (noche → hora azul → primera luz → cumbre). |
| 7 | Resultados | `#resultados` | Cifras y tres casos en tarjetas blancas flotantes, con las fotos como copias fotográficas. |
| 8 | La mochila | `#incluye` | Qué recibe el cliente, en tarjetas flotantes a dos columnas con huecos iguales de 24 px (una en móvil); mapa topográfico de fondo; nota de inversión. |
| 9 | Para quién | `#para-quien` | Permiso de ascenso con sellos «Apto» / «No apto». |
| 10 | Dudas | `#dudas` | Seis objeciones. |
| 11 | La cumbre | `#aplicar` | Foto del amanecer sobre el mar de nubes, pasos, compromiso y formulario. Cierre: «Que este sea el último lunes…». |

Hay un botón de solicitud cada una o dos pantallas. En móvil hay un botón fijo que se oculta en la portada, junto al formulario y cuando ya se ve un botón de la propia sección.

## Técnica

```
team-dat/
  index.html        ← GENERADO. No editar a mano.
  assets/           ← fotos, logos, imagen para compartir
    fondos/         ← fondos de la montaña listos para la web (escritorio -d, móvil -m)
  src/
    styles.css  body.html  app.js  shader.frag   ← fuentes
    build.py                                     ← monta index.html
    fondos/                                      ← las cuatro imágenes originales (1024 px)
    tools/                                       ← capturas, pruebas, vídeo, fondos
  NOTAS.md
```

- **Montar:** `python3 team-dat/src/build.py` (con `--artifact RUTA.html` genera además el fragmento para la vista previa de claude.ai).
- **Librerías:** GSAP 3.12.5 + ScrollTrigger (cdnjs) y Lenis 1.0.42 (jsDelivr). Lenis solo con ratón; en móvil el scroll es nativo.
- **Fondos fotográficos:** la portada y la cumbre llevan un `.plate` (foto fija a la pantalla; la sección la recorta con `clip-path` y el contenido pasa por delante). El ascenso lleva `.as-film`: cuatro `.as-plate` apiladas que se funden y se desplazan según el scroll; los tramos están en `SPAN` dentro de `app.js`. Cada foto tiene versión apaisada y vertical (`<picture>`). La de la portada se precarga; las demás se descargan al acercarse (`data-src`).
- **El cielo por código (respaldo):** `<canvas id="sky">` con un shader WebGL (`shader.frag`) que dibuja estrellas, cordilleras, la cumbre y el mar de nubes. Solo se crea si la foto de la sección visible tarda más de 450 ms o falla. Se controla con `uAlt`, `uDawn`, `uPeak` y `uSummit`, que cada sección `.window` fija con `data-alt`, `data-dawn`, `data-peak`, `data-summit`.
- **Alto de pantalla fijo:** las secciones miden su altura con `--pantalla`, nunca con vh/svh/dvh (ver «Alto de pantalla fijo» en las decisiones).
- **Sin movimiento:** si el visitante tiene «reducir movimiento», no se añade la clase `js-motion`: todo se muestra estático, sin escenas fijas ni película (la portada y la cumbre conservan su foto). Si no hay fotos ni WebGL, se añade `no-gl` y queda un degradado.
- **Formulario:** `iframe` de Jotform más su script oficial, que ajusta la altura y pasa los parámetros de la dirección (por ejemplo `?utm_source=instagram`). Dentro de una vista previa enmarcada (claude.ai) se muestra un botón que abre el formulario, porque allí no se pueden incrustar páginas externas.
- **Recorte de David (ya no se usa en la portada; se guarda por si vuelve):** `assets/hero-david-cut.webp` se obtuvo de la foto original con dos modelos de recorte (`tools/recorte_mascaras.py`), combinando las dos máscaras y limpiando el borde.
- **Fotos de David:** solo se recortan y reducen, sin IA ni retoques. Retrato de la Historia: `python3 team-dat/src/tools/retrato.py FOTO CENTRO_X` (recorte 4:5 en cuatro anchos). Cualquier otra: `python3 team-dat/src/tools/foto.py FOTO SALIDA.webp X0,Y0,X1,Y1 ANCHO` (las tres de la Historia van en 3:4). Las dos guardan WebP sin metadatos (ni EXIF ni GPS).

### Comprobar

```bash
cd team-dat && python3 -m http.server 8765
```

```bash
node team-dat/src/tools/test.js CARPETA_SALIDA
```

```bash
node team-dat/src/tools/saltos.js
```

```bash
node team-dat/src/tools/shoot.js CARPETA_SALIDA "d:1440x900,m:390x844:m"
```

```bash
node team-dat/src/tools/video.js CARPETA_FOTOGRAMAS m 25
```

`test.js` comprueba formulario, fondos, contador de lunes, ascenso y su película, botón fijo, movimiento reducido, vista enmarcada, respaldo sin fotos y sin WebGL. `saltos.js` simula en un móvil la barra del navegador que aparece y se esconde y comprueba que nada se mueve (más de 2 px cuenta como salto). `shoot.js` captura cada sección. `video.js` graba el recorrido fotograma a fotograma (`m` móvil, `d` escritorio); después se monta con `ffmpeg`. `og.js` regenera la imagen para compartir.

### Actualizar la vista previa de claude.ai

Desde el 26-12-2026 se hace con las herramientas de artefactos de claude.ai. `get_artifact` da la versión en vivo y `list_files` el sha256 de cada archivo: si el de `index.html` coincide con la última copia publicada, David no ha guardado nada desde entonces; si no, leer la página en vivo y montar sobre ella. La página en vivo es el envoltorio de claude.ai (`<!doctype html>…<body>` al principio y `</body></html>` al final) con el fragmento de `build.py --artifact` dentro: montar el fragmento nuevo en ese envoltorio, comparar las diferencias con lo publicado y probarla en local antes de publicar. Se publica con `publish_files` (modo parche y `base_version`): `index.html` y solo las imágenes nuevas o cambiadas; las demás se conservan. `edits.json` no se pasa nunca, así sus textos se conservan. Versión 28 (26-12-2026): retrato de David y foto nueva de «Hoy».

### Publicar en davidalzascoach.com (en directo desde el 04-12-2026)

- Pedido por David: llevar su dominio a TEAM DAT. `www.davidalzascoach.com` sirve TEAM DAT y `davidalzascoach.com` redirige (308) a www.
- Proyecto de Vercel `team-dat`, conectado a este repositorio con carpeta raíz `team-dat`. `vercel.json` copia solo `index.html` y `assets/` a `dist/`: es lo único que se publica (estas notas, `src/` y `vercel.json` dan 404). Sus direcciones `*.vercel.app` siguen protegidas; solo el dominio es público.
- Cómo está hecho: los dos dominios siguen dados de alta en el proyecto antiguo `kaizen-pg8s` (repositorio Kaizen, web «Método Kaizen»), porque las herramientas de Vercel disponibles no pueden quitar un dominio de un proyecto. El alias `www.davidalzascoach.com` apunta al despliegue de `team-dat` (`assign_alias`), y en `kaizen-pg8s` está desactivada la asignación automática de dominios (`autoAssignCustomDomains: false`) para que un despliegue nuevo de la web antigua no lo recupere.
- **Publicar un cambio:** la rama de producción de `team-dat` no es esta: cada subida a esta rama crea un despliegue de vista previa (sin `target`) y el dominio no cambia. Que las subidas no se publiquen solas es una ventaja: nada a medio hacer llega a la web. Para publicar: 1) crear un despliegue de **producción** de `team-dat` con el código de esta rama (`create_deployment` con `target: "production"`, o promover la vista previa con `request_promote`); 2) comprobarlo (`web_fetch_vercel_url`); 3) apuntar `www.davidalzascoach.com` a ese despliegue con `assign_alias` (el dominio sin www no hace falta: ya redirige a www); 4) `node src/tools/vivo.js CARPETA` comprueba la web en directo (redirección, portada, imagen para compartir, archivos ocultos, pantalla de acceso de Vercel, Calendly en escritorio y móvil) y deja capturas. No apuntar www a un despliegue de vista previa: con la protección de Vercel, los visitantes podrían encontrarse su pantalla de acceso. Usado por primera vez el 04-12-2026 (arreglo del salto en el móvil): `create_deployment` con `gitSource` de GitHub (organización, repositorio, rama y commit) y `target: "production"`; tardó unos segundos y su página era idéntica a la probada en local. En directo: `dpl_D5qzCq4cqKwXGjbmtP8xhZ6oHZUj` (commit 932f8bf). Para volver a la versión anterior de TEAM DAT: `assign_alias` de www a `dpl_AGEtrUZziu1QcJ2kb9DVzPgWpkub` (commit b506896).
- Las subidas a otras ramas del repositorio (por ejemplo, la principal, que es la de The Gambit) pueden crear en `team-dat` despliegues fallidos, porque allí no existe la carpeta `team-dat`. No afectan a la web.
- **Volver a la web antigua:** `assign_alias` de `www.davidalzascoach.com` al despliegue de producción de `kaizen-pg8s` (el único que tiene, sigue listo) y reactivar en ese proyecto la asignación automática de dominios.
- **Cuidado:** en `kaizen-pg8s`, «Promote», «Instant Rollback» o reactivar la asignación automática de dominios devolverían el dominio a la web antigua. Avisado a David el 04-12-2026.
- **Dejarlo ordenado del todo (opcional, lo hace David en el panel):** quitar los dos dominios de `kaizen-pg8s` (Settings → Domains) y añadirlos a `team-dat` (www como principal; el dominio sin www, redirigiendo a www). Es solo orden: el panel mostraría el dominio en su proyecto real y desaparecería el riesgo anterior. Publicar seguiría siendo un paso manual (despliegue de producción), salvo que se cambie la rama de producción de `team-dat` a esta; entonces cada subida se publicaría sola.

## Pendiente

- Confirmar el plazo y las condiciones del compromiso (ahora, 8 semanas).
- Precisar qué mide la cifra «−50 kg» para redactarla sin ambigüedad.
- Añadir testimonios del público objetivo (25–45 años) cuando David los facilite.
- Sustituir las fotos de los casos por las originales en mayor resolución. No ampliarlas con IA: son pruebas.
- Revisar el formulario de Jotform: opción «Perder grasa», tono del saludo y casilla de privacidad.
- Política de privacidad enlazada desde la página.
- Jotform: David tiene que cambiar «tras enviar» de la redirección a la página de gracias (el texto ya está puesto; ver «Jotform tras enviar»). Después, comprobarlo con una solicitud de prueba y borrarla.
- Opcional: mover los dominios de `kaizen-pg8s` a `team-dat` en Vercel (ver «Publicar en davidalzascoach.com»).
- Probar en un móvil real, dentro de Instagram, que la página ya no salta al bajar y subir (arreglado y comprobado en simulación el 04-12-2026; ver «Alto de pantalla fijo»).
- Decidir si se añade vídeo a la montaña (necesita créditos de Higgsfield).

## Fondos de la montaña (hecho) y vídeo (opcional)

### Cómo se hicieron las fotos

- Generadas con la herramienta de imagen de **Figma** (modelo `gemini-3.1-flash-image`, 1024×1024), en un archivo de Figma llamado «Kaizen · Fondos de la landing». Cada imagen gasta créditos de IA de la cuenta de Figma de David.
- Los originales están en `kaizen/src/fondos/k0…k3.webp`. Los enlaces de descarga de Figma caducan a los 7 días.
- Ampliadas a 4096 px en local con `tools/ampliar.py` y el modelo `clear_reality_x4.onnx` (github.com/facefusion/facefusion-assets, versión `models-3.0.0`). Da un resultado más natural que `real_esrgan_x2` y `ultra_sharp_x4`.
- Recortadas para la web con `tools/fondos.py` (ventanas y tamaños dentro del script). La portada usa otro recorte de la imagen de la noche, con la cumbre a un lado.

```bash
python3 kaizen/src/tools/ampliar.py clear_reality_x4.onnx kaizen/src/fondos/k0.webp MAESTROS/k0.png
```

```bash
python3 kaizen/src/tools/fondos.py MAESTROS kaizen/assets/fondos
```

Descripciones usadas (todas terminan en «No people, no animals, no buildings, no text, no logos, no watermark»):

| Clave | Momento | Idea |
|---|---|---|
| k0 | Campo base, noche | Valle oscuro mirando hacia el Cervino nevado bajo la Vía Láctea, niebla en el valle, sendero en primer plano. |
| k1 | Media ladera, hora azul | Desde una arista por encima de la niebla, la cumbre más cerca, huellas en la nieve, primer resplandor en el horizonte. |
| k2 | Arista alta, primera luz | La pirámide final con luz rosada, valles en sombra azul, mar de nubes. |
| k3 | Cumbre, amanecer | Desde arriba: arista nevada con huellas, mar de nubes, sol recién salido. |

Para que la montaña sea la misma en todas, en las descripciones se nombra el Cervino («the Matterhorn»).

### Reglas

1. **Solo paisaje.** No generar ni retocar personas, cuerpos, fotos de antes y después ni testimonios.
2. **Enseñar antes de integrar** y avisar de que cada generación gasta créditos.
3. **El rendimiento manda.** Cada fondo pesa unos 100 KB; si se añade vídeo, siempre sin sonido, con imagen de espera y, en móvil, versión ligera o imagen fija.

### Mejora opcional: vídeo con Higgsfield

David tiene un conector llamado `highsfield` (herramientas `mcp__highsfield__*`). Generar exige créditos en su cuenta de Higgsfield (`balance` los muestra; `generate_image` y `generate_video` admiten `get_cost: true` para saber el coste sin gastar).

- **Vídeo con imagen inicial y final** (`start_image`, `end_image`), clip de 5 s: `minimax_h3` (2K) 10 créditos; `wan3_0` (1080p, sin audio) 17,5; `flux_3_video` (1080p, sin audio) 40.
- Con créditos, se podrían unir las cuatro fotos con tres clips (k0→k1, k1→k2, k2→k3) y un bucle del mar de nubes para la cumbre: unos 40–70 créditos. Descripción del movimiento: «Slow, steady aerial ascent: the camera rises and drifts forward toward the peak in one continuous move, mist moving gently, no cuts, no camera shake.»
- Integración: extraer los fotogramas a WebP (unos 120 en escritorio y 90 en móvil, 2–4 MB en total), dibujarlos en un `<canvas>` dentro de `.as-film` con el mismo progreso que usa `film(f)`, y cargarlos al acercarse la sección. Las fotos actuales quedarían como imagen de espera.
- No animar el retrato de David con IA salvo que él lo pida expresamente; si se prueba, comparar con la foto original y descartar cualquier resultado que cambie su cara o su físico.
