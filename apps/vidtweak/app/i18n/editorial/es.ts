import type { ToolEditorial } from '../dictionaries';

const editorial: Record<string, ToolEditorial> = {
  compress: {
    howItWorks: 'Cómo funciona la compresión de video online en VidTweak',
    howItWorksContent:
      'Al elegir un archivo, VidTweak carga FFmpeg compilado a WebAssembly dentro de tu navegador y vuelve a codificar el video con el códec H.264 (libx264). La clave está en el parámetro CRF (Constant Rate Factor), que decide cuánta información visual se conserva: el modo "Archivo Pequeño" usa CRF 35, "Equilibrado" CRF 28 y "Alta Calidad" CRF 23. Cuanto más alto es el número, más agresiva es la compresión. El audio se recodifica en AAC a 128 kbps, un valor suficiente para voz y música en redes sociales. Para que el proceso sea ágil dentro del navegador se usa el preset ultrafast de x264, y el resultado siempre se entrega como MP4, el contenedor más compatible con móviles, ordenadores y plataformas.',
    whyItMatters: 'Por qué reducir el tamaño de un video antes de compartirlo',
    whyItMattersContent:
      'Un minuto grabado en 4K con un teléfono actual puede ocupar varios cientos de megas, y casi todos los canales para compartir tienen límites. Gmail y Outlook aceptan adjuntos de entre 20 y 25 MB, muchas aulas virtuales y formularios imponen topes todavía menores, y las aplicaciones de mensajería recomprimen por su cuenta los videos que envías como multimedia, a menudo con peor resultado que si los preparas tú. Un video más ligero se sube antes con datos móviles, ocupa menos espacio en la nube y carga más rápido si lo incrustas en una web. Comprimir con criterio te permite decidir qué calidad conservar, en lugar de dejar que cada servicio lo haga a su manera.',
    privacyTitle: 'Comprime tus videos sin subirlos a ningún servidor',
    privacyContent:
      'Los compresores online tradicionales necesitan recibir tu archivo completo en sus servidores, procesarlo allí y devolverte el resultado. Con VidTweak eso no ocurre: lo único que se descarga de internet es el motor FFmpeg; tu video se lee directamente desde el disco y se procesa en la memoria del navegador. Esto es especialmente útil cuando comprimes grabaciones de reuniones internas, videos de tus hijos, material de clientes sujeto a confidencialidad o grabaciones médicas o legales. No necesitas crear una cuenta, no hay colas de espera en un servidor ajeno y, al cerrar la pestaña, no queda ninguna copia en ningún sitio. Una vez cargado el motor, la compresión funciona incluso si desconectas internet.',
    useCases: 'Casos de uso habituales para comprimir video',
    useCasesContent:
      'Adjuntar a un correo una grabación de pantalla que supera el límite de 25 MB. Enviar a un cliente la versión de revisión de un proyecto sin recurrir a servicios de transferencia de archivos. Entregar tareas en video en plataformas educativas como Moodle o Google Classroom, que suelen fijar un tamaño máximo por archivo. Liberar espacio en el móvil comprimiendo videos antiguos de viajes antes de pasarlos al ordenador. Preparar clips más ligeros para incrustar en una página web o en una tienda online y mejorar la velocidad de carga. Compartir por Telegram o WhatsApp la grabación larga de un evento familiar sin que la aplicación la degrade todavía más.',
    tips: 'Consejos para comprimir video sin perder calidad visible',
    tipsContent:
      'Empieza siempre con "Equilibrado": en la mayoría de grabaciones de móvil la diferencia frente al original apenas se nota y el ahorro suele ser considerable. Reserva "Archivo Pequeño" para cuando el límite de tamaño sea lo que manda, como un adjunto de correo, y asume que en escenas con mucho movimiento verás algo de pérdida de detalle. Si el video ya viene muy comprimido, por ejemplo descargado de una red social, recomprimirlo puede ahorrar poco o incluso generar un archivo de tamaño similar; en ese caso, combina la compresión con la herramienta de redimensionar a 720p o 480p, que reduce mucho más el peso. Y si el video es largo, corta antes las partes que sobran: cada segundo eliminado es espacio ahorrado.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Cuánto puedo reducir el tamaño de mi video?',
        a: 'Depende del archivo de origen. Las grabaciones de móvil, que usan tasas de bits altas, suelen quedarse en menos de la mitad con el modo Equilibrado, y bastante menos con Archivo Pequeño. Los videos que ya pasaron por una red social o una app de mensajería tienen mucho menos margen de mejora.',
      },
      {
        q: '¿En qué formato se descarga el video comprimido?',
        a: 'Siempre en MP4 con video H.264 y audio AAC, una combinación que reproducen prácticamente todos los móviles, televisores, navegadores y redes sociales. Puedes cargar archivos MP4, WebM, MOV, AVI o MKV; el nombre del resultado lleva el prefijo "compressed_".',
      },
      {
        q: '¿Hay un límite de tamaño de archivo?',
        a: 'VidTweak no impone un límite fijo, pero como todo ocurre en el navegador, la memoria disponible del dispositivo marca el máximo práctico. En un ordenador moderno los archivos de varios cientos de megas suelen funcionar bien; en el móvil conviene trabajar con videos más cortos.',
      },
      {
        q: '¿Por qué tarda más que un programa de escritorio?',
        a: 'El motor funciona en WebAssembly con un solo hilo para ser compatible con todos los navegadores, incluido Safari en iPhone. Eso lo hace más lento que un programa nativo que aprovecha todos los núcleos y la aceleración por hardware. A cambio, no instalas nada y tu archivo nunca sale del equipo.',
      },
      {
        q: '¿Se añade una marca de agua al video comprimido?',
        a: 'No. El archivo que descargas no lleva logotipos, marcas de agua ni pantallas añadidas. VidTweak se financia con la publicidad de la página, no modificando tus videos, así que el resultado es tuyo para usarlo como quieras, también en proyectos comerciales.',
      },
    ],
  },

  convert: {
    howItWorks: 'Cómo convertir video a MP4, WebM, MOV o AVI en el navegador',
    howItWorksContent:
      'Para cambiar de formato, VidTweak lee el archivo original con FFmpeg ejecutado en WebAssembly, decodifica sus pistas de imagen y sonido y las vuelve a codificar con los códecs predeterminados del formato que elijas. Hay cuatro salidas posibles: MP4 y MOV, que se generan con video H.264 y audio AAC; WebM, el formato abierto pensado para la web, basado en los códecs VP8/VP9; y AVI, un contenedor clásico que se codifica con códecs compatibles con reproductores antiguos. Como se trata de una recodificación completa y no de un simple cambio de extensión, el archivo resultante es realmente compatible con el destino. Como entrada se admiten MP4, WebM, MOV, AVI y MKV.',
    whyItMatters: 'Por qué el formato de video importa más de lo que parece',
    whyItMattersContent:
      'Un video puede verse perfecto en tu móvil y negarse a abrir en el ordenador de un compañero, en un televisor o en el editor que usa tu equipo. El motivo suele ser el contenedor o el códec. Los iPhone graban en MOV, muchas herramientas de captura de pantalla exportan WebM y algunas cámaras antiguas generan AVI. Convertir al formato adecuado evita los mensajes de "archivo no compatible", ahorra tiempo al subir contenido a plataformas que solo aceptan ciertos tipos y garantiza que quien reciba el archivo pueda verlo sin instalar nada. Hoy, MP4 con H.264 es la opción más segura cuando no sabes en qué dispositivo se abrirá.',
    privacyTitle: 'Conversión de formato privada, sin subir archivos',
    privacyContent:
      'Convertir formatos suele implicar trabajar con material en bruto: tomas sin editar, videos de cámaras de seguridad, entrevistas o grabaciones internas de una empresa. En VidTweak la conversión ocurre íntegramente en tu dispositivo. El navegador lee el archivo, FFmpeg lo transforma en la memoria local y el resultado se descarga directamente desde esa memoria, sin pasar por ningún servidor intermedio. No hay registros de qué archivos convertiste, ni enlaces temporales que puedan filtrarse, ni copias almacenadas a la espera de ser borradas. Para quienes trabajan bajo normativas de protección de datos como el RGPD, esto simplifica mucho las cosas: el archivo nunca se comparte con un tercero.',
    useCases: 'Situaciones en las que conviene convertir un video',
    useCasesContent:
      'Pasar de MOV a MP4 los videos grabados con iPhone para editarlos en Windows o compartirlos con usuarios de Android. Convertir a MP4 grabaciones de pantalla en WebM para subirlas a plataformas que no aceptan ese formato. Generar una versión WebM para incrustarla en una web con la etiqueta de video de HTML5. Transformar archivos AVI antiguos de cámaras digitales a MP4 para verlos en el móvil o en una Smart TV. Exportar a MOV cuando un flujo de trabajo en Mac lo exige, o a AVI cuando un reproductor o un programa heredado solo admite ese contenedor. Convertir clips MKV para reproducirlos en dispositivos que no los reconocen.',
    tips: 'Consejos para elegir el formato de salida correcto',
    tipsContent:
      'Si dudas, elige MP4: es el formato que mejor funciona en WhatsApp, Instagram, YouTube, televisores y cualquier sistema operativo. WebM tiene sentido sobre todo para la web, y su codificación es notablemente más lenta en el navegador, así que ten paciencia con los videos largos. MOV encaja en entornos Apple y en algunos editores profesionales, mientras que AVI solo merece la pena si un programa antiguo lo exige. Ten en cuenta que cada conversión recodifica el video, por lo que conviene hacerla una sola vez a partir del archivo original en lugar de encadenar varias conversiones. Si además necesitas reducir el peso, puedes ir directamente al compresor, que también entrega MP4.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Pierdo calidad al convertir un video?',
        a: 'Toda recodificación implica una pequeña pérdida, aunque con la configuración predeterminada de FFmpeg suele ser imperceptible en un uso normal. Lo que conviene evitar es convertir varias veces el mismo archivo, porque las pérdidas se acumulan. Trabaja siempre a partir del original.',
      },
      {
        q: '¿Qué formatos puedo convertir?',
        a: 'Puedes cargar archivos MP4, WebM, MOV, AVI y MKV, y convertirlos a MP4, WebM, MOV o AVI. El archivo descargado conserva el nombre original con el prefijo "converted_" y la extensión del nuevo formato, para que lo distingas fácilmente del original.',
      },
      {
        q: '¿Por qué la conversión a WebM tarda tanto?',
        a: 'Los códecs de WebM son más exigentes de codificar que H.264, y el motor de VidTweak trabaja con un solo hilo dentro del navegador. En videos largos la diferencia se nota bastante. Si el destino lo permite, la conversión a MP4 será mucho más rápida.',
      },
      {
        q: '¿Basta con cambiar la extensión del archivo?',
        a: 'No. Renombrar un .mov a .mp4 no cambia su contenido interno, y muchos reproductores lo rechazarán o darán errores. VidTweak recodifica realmente las pistas de imagen y sonido para que el resultado cumpla con las especificaciones del formato elegido.',
      },
      {
        q: '¿Puedo convertir varios videos a la vez?',
        a: 'La herramienta procesa un archivo cada vez. Cuando termines, descarga el resultado, pulsa "Empezar de Nuevo" y carga el siguiente. El motor queda cargado en la pestaña, así que las conversiones posteriores arrancan más rápido que la primera.',
      },
    ],
  },

  merge: {
    howItWorks: 'Cómo unir videos online sin recodificar',
    howItWorksContent:
      'Para unir videos, VidTweak escribe tus archivos en la memoria del navegador en el orden que hayas definido y genera una lista de concatenación que FFmpeg recorre de principio a fin. La unión se hace por copia directa de flujos: las pistas de imagen y sonido se encadenan tal cual, sin volver a codificarse. Por eso el proceso es rápido incluso con clips largos y la calidad es idéntica a la de los originales. Puedes añadir dos o más archivos, cambiar su posición con las flechas de subir y bajar, quitar los que sobren y descargar el resultado como "merged_video.mp4". El botón de unir solo se activa cuando hay al menos dos videos en la lista.',
    whyItMatters: 'Por qué unir varios clips en un único archivo',
    whyItMattersContent:
      'Los móviles y las cámaras de acción tienden a fragmentar las grabaciones: cada vez que pulsas grabar nace un archivo nuevo, y algunas cámaras dividen automáticamente las tomas largas en varias partes. Compartir diez clips sueltos es incómodo para quien los recibe, que tiene que abrirlos uno por uno sin saber en qué orden. Un único video es más fácil de subir, de archivar y de reproducir en una presentación. Además, unir sin recodificar evita la pérdida de calidad que introducen muchos editores al exportar, y no exige aprender a manejar una línea de tiempo cuando lo único que quieres es poner un clip detrás de otro.',
    privacyTitle: 'Une tus clips de forma privada, sin subir nada',
    privacyContent:
      'Unir videos suele significar manejar varios archivos a la vez, muchas veces grabaciones personales completas: una boda, el cumpleaños de un hijo o una reunión de trabajo grabada en partes. Subir todo eso a un servicio en la nube supone gigas de transferencia y confiar en que un tercero borre después el material. VidTweak trabaja de otra forma: todos los fragmentos se cargan en la memoria del navegador, se concatenan allí y el archivo final se genera en tu propio equipo. Ninguno de los clips viaja por la red, ni completo ni en partes, y al terminar la unión los archivos temporales se eliminan de la memoria del motor.',
    useCases: 'Ejemplos prácticos para unir videos',
    useCasesContent:
      'Juntar en un solo archivo los clips que grabaste con el móvil durante un viaje o un concierto. Reconstruir una grabación larga que una cámara de acción dividió automáticamente en varias partes. Unir las secciones de una clase o un tutorial grabadas por separado para subirlas como una única lección. Añadir una intro y un cierre ya preparados a un video, siempre que los tres compartan formato. Combinar las partes de una videollamada que se cortó y se volvió a grabar con la misma aplicación. Preparar un resumen de un evento uniendo tomas de la misma cámara para enviarlo a familiares o compañeros de trabajo.',
    tips: 'Consejos para que la unión de videos salga bien',
    tipsContent:
      'Como la unión se hace sin recodificar, los clips deben ser técnicamente compatibles: mismo códec, misma resolución, misma frecuencia de fotogramas y mismo tipo de audio. Los videos grabados con el mismo dispositivo y la misma configuración casi siempre cumplen esta condición. Si mezclas, por ejemplo, un clip vertical del móvil con uno horizontal de una cámara, o un WebM con un MP4, el resultado puede fallar o mostrar saltos y errores de imagen. En ese caso, pasa primero cada archivo por la herramienta de convertir a MP4 y, si hace falta, por la de redimensionar para igualar la resolución, y después únelos. Revisa el orden antes de procesar: el número junto a cada archivo indica su posición.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Cuántos videos puedo unir a la vez?',
        a: 'Necesitas al menos dos. No hay un máximo fijo en la herramienta, pero todos los archivos se cargan simultáneamente en la memoria del navegador, así que el límite real lo pone tu dispositivo. Con muchos clips de gran tamaño, es mejor unirlos por tandas.',
      },
      {
        q: '¿Se pierde calidad al unir los videos?',
        a: 'No. VidTweak copia las pistas de video y audio sin volver a codificarlas, de modo que cada fragmento conserva exactamente su calidad original. Esa es también la razón por la que la unión es mucho más rápida que una exportación desde un editor de video.',
      },
      {
        q: '¿Puedo unir videos de formatos o resoluciones distintas?',
        a: 'No es recomendable. Al no recodificar, los archivos tienen que compartir códec, resolución y características de audio. Si son diferentes, el proceso puede fallar o el video final mostrar errores. Convierte y redimensiona antes cada clip para que todos coincidan.',
      },
      {
        q: '¿Cómo cambio el orden de los clips?',
        a: 'En la lista de archivos seleccionados, usa las flechas de subir y bajar que aparecen junto a cada video. El número de la izquierda indica la posición que ocupará en el resultado final. También puedes eliminar cualquier clip con el botón de la X.',
      },
      {
        q: '¿Puedo añadir transiciones entre los clips?',
        a: 'No. La herramienta encadena los videos con cortes directos, sin fundidos ni efectos de transición, precisamente para evitar la recodificación y mantener la calidad. Si necesitas transiciones elaboradas, tendrás que recurrir a un editor de video con línea de tiempo.',
      },
    ],
  },

  trim: {
    howItWorks: 'Cómo cortar un video por tiempo de inicio y fin',
    howItWorksContent:
      'Solo tienes que indicar dos marcas de tiempo: el inicio y el fin del fragmento que quieres conservar. Los campos aceptan el formato minutos:segundos (por ejemplo, 1:15) y también horas:minutos:segundos (1:02:30) para grabaciones largas. VidTweak intenta primero un corte por copia directa de flujos, que no recodifica nada y por eso es casi instantáneo y sin pérdida de calidad. Si el archivo de origen usa códecs que no pueden guardarse tal cual en MP4, como ocurre con algunos WebM, la herramienta recurre automáticamente a recodificar el fragmento en H.264 con audio AAC. En ambos casos descargas un MP4 con el prefijo "trimmed_" en el nombre.',
    whyItMatters: 'Por qué recortar tus videos antes de compartirlos',
    whyItMattersContent:
      'Casi ningún video sale perfecto de la cámara: hay segundos muertos al principio, el momento de buscar el botón para detener la grabación o un tramo largo en el que no pasa nada. Eliminar esas partes hace que el contenido vaya al grano y retenga mejor la atención, algo decisivo en redes sociales, donde los primeros segundos deciden si alguien sigue mirando. Además, un fragmento más corto pesa menos, se envía antes y se adapta a los límites de duración que imponen los estados, las historias y los formatos de video corto. Cortar es la edición más básica y, a menudo, la que más mejora un video.',
    privacyTitle: 'Corta videos en tu dispositivo, sin subidas',
    privacyContent:
      'A veces quieres cortar un video justamente para quitar una parte que no debería ver nadie: un momento privado, un dato personal que aparece en pantalla o una conversación que no viene al caso. Sería contradictorio tener que subir el archivo completo, con esa parte incluida, al servidor de un desconocido. Con VidTweak el video entero se queda en tu equipo: el navegador extrae el fragmento elegido en la memoria local y te lo entrega para descargar. El original no se modifica ni se envía a ningún sitio, y el tramo descartado nunca sale de tu dispositivo, ni siquiera de forma temporal.',
    useCases: 'Usos frecuentes de la herramienta para cortar video',
    useCasesContent:
      'Extraer el gol, la canción o la anécdota de una grabación larga para enviarla por WhatsApp. Quitar los primeros segundos en los que se ve cómo colocas el móvil antes de grabar. Separar una pregunta concreta de una clase o un webinar para compartirla con quien la necesite. Preparar un clip breve para Reels, TikTok o Shorts a partir de un video más largo. Recortar una grabación de pantalla para mostrar solo el paso del tutorial que interesa. Conservar únicamente el tramo relevante de una cámara de seguridad para entregarlo a una aseguradora o enviarlo a un vecino.',
    tips: 'Consejos para cortar video con precisión',
    tipsContent:
      'Antes de usar la herramienta, reproduce el video en tu reproductor habitual y anota el minuto y el segundo exactos de inicio y final. Ten en cuenta que el corte rápido por copia de flujos depende de los fotogramas clave del archivo, por lo que el inicio puede quedar ligeramente desplazado respecto a lo indicado. Si necesitas exactitud, deja un pequeño margen antes y después del momento importante. Escribe los tiempos con el formato correcto: 0:45 son cuarenta y cinco segundos y 2:05 son dos minutos y cinco segundos. La herramienta extrae un solo fragmento por pasada; si quieres varios, repite el proceso con cada rango y, si lo necesitas, únelos después con la herramienta de unir videos.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué formato de tiempo debo usar?',
        a: 'Puedes escribir minutos y segundos separados por dos puntos, como 3:20, o añadir las horas si el video es largo, como 1:03:20. El tiempo de fin debe ser posterior al de inicio. Por defecto, la herramienta propone cortar de 0:00 a 0:30.',
      },
      {
        q: '¿Pierdo calidad al cortar un video?',
        a: 'En la mayoría de los casos no, porque el fragmento se extrae copiando las pistas originales sin recodificarlas. Solo cuando el formato de origen no es compatible con MP4 se recodifica en H.264, con una pérdida mínima que no se aprecia en el uso cotidiano.',
      },
      {
        q: '¿Por qué el corte no empieza exactamente en el segundo indicado?',
        a: 'El corte rápido sin recodificación se apoya en los fotogramas clave, y muchos videos solo tienen uno cada pocos segundos. Por eso el inicio puede variar ligeramente respecto a lo que escribiste. Deja un pequeño margen si el momento exacto es importante.',
      },
      {
        q: '¿Puedo quitar una parte del medio del video?',
        a: 'No directamente: la herramienta conserva un único tramo entre el inicio y el fin. Para eliminar un trozo central, corta por separado la parte anterior y la posterior, y después júntalas con la herramienta de unir videos. Al proceder del mismo archivo, encajarán sin problemas.',
      },
      {
        q: '¿Se modifica mi archivo original?',
        a: 'No. VidTweak trabaja sobre una copia en la memoria del navegador y genera un archivo nuevo para descargar. El video original permanece intacto en tu dispositivo, así que puedes probar distintos cortes tantas veces como quieras sin ningún riesgo.',
      },
    ],
  },

  resize: {
    howItWorks: 'Cómo cambiar la resolución de un video online',
    howItWorksContent:
      'VidTweak redimensiona con el filtro de escalado de FFmpeg y vuelve a codificar el video en MP4. Ofrece tres ajustes rápidos, 480p, 720p y 1080p, y una opción "Personalizado". Los ajustes rápidos fijan el lado corto del video y calculan el otro automáticamente para mantener la proporción: un video horizontal a 720p queda en 1280×720, pero uno vertical grabado con el móvil queda en 720×1280, sin estirarse ni deformarse. En el modo personalizado escribes el ancho y el alto en píxeles; si dejas uno de los dos vacío o en cero, se calcula a partir del otro respetando la proporción. Las medidas se redondean a números pares, un requisito del códec H.264.',
    whyItMatters: 'Por qué ajustar la resolución de tus videos',
    whyItMattersContent:
      'Los móviles graban cada vez más en 4K, pero la mayoría de los lugares donde se ven los videos no lo necesitan. Un clip en 4K ocupa varias veces más que el mismo contenido en 1080p, cuesta más subirlo y muchos portátiles o televisores antiguos ni siquiera lo reproducen con fluidez. Bajar la resolución es, de hecho, una de las formas más eficaces de reducir el peso de un archivo, bastante más que comprimir manteniendo el tamaño original. También sirve para homogeneizar clips de distintas fuentes antes de unirlos o para cumplir los requisitos de una plataforma que limita la resolución máxima de subida.',
    privacyTitle: 'Redimensiona videos de forma privada en tu navegador',
    privacyContent:
      'Redimensionar es un proceso costoso que muchos servicios web realizan en sus servidores, lo que obliga a subir el archivo original a máxima resolución, justo la versión más pesada y detallada. En VidTweak, el escalado se calcula fotograma a fotograma en la memoria de tu propio navegador. Ni el original en 4K ni la versión reducida salen de tu equipo en ningún momento. Esto es importante cuando el video muestra caras, matrículas, documentos o el interior de tu casa con todo detalle. Al terminar, descargas el archivo con el prefijo "resized_" y los datos temporales se eliminan de la memoria del motor.',
    useCases: 'Cuándo conviene redimensionar un video',
    useCasesContent:
      'Pasar de 4K a 1080p las grabaciones del móvil para editarlas con fluidez en un ordenador modesto. Reducir a 720p un video que vas a enviar por correo o por mensajería, donde una resolución mayor no aporta nada en una pantalla pequeña. Crear una versión en 480p para conexiones lentas o para usarla como vista previa en una web. Igualar la resolución de varios clips antes de unirlos en un único archivo. Ajustar un video a unas medidas concretas que exige un sistema de cartelería digital, una presentación o una plataforma de cursos. Preparar versiones más ligeras para archivar sin ocupar tanto espacio en disco.',
    tips: 'Consejos para redimensionar sin perder nitidez',
    tipsContent:
      'Reducir la resolución da muy buenos resultados; aumentarla, en cambio, no crea detalle que no existe: un video de 480p ampliado a 1080p ocupará más pero seguirá viéndose suave. Usa los ajustes rápidos siempre que puedas, porque respetan automáticamente la orientación vertical u horizontal. En el modo personalizado, si fijas ancho y alto a la vez con una proporción distinta de la original, la imagen se estirará; para evitarlo, escribe solo una medida y deja la otra vacía. Para redes sociales, 1080p en el lado corto es más que suficiente. Recuerda que el proceso recodifica el video y puede tardar en clips largos; si además quieres reducir el peso, combínalo con la herramienta de comprimir.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Mi video vertical se deformará al elegir 720p?',
        a: 'No. Los ajustes 480p, 720p y 1080p se aplican al lado más corto, así que un video vertical de 1080×1920 reducido a 720p queda en 720×1280, manteniendo su orientación y su proporción. Solo el modo personalizado puede deformar la imagen si fuerzas ambas medidas.',
      },
      {
        q: '¿Qué pasa si escribo un ancho impar?',
        a: 'El códec H.264 exige dimensiones pares, así que VidTweak redondea automáticamente cada medida a un número par. Si escribes 1281, por ejemplo, el video saldrá con 1282 píxeles de ancho. De esta forma se evitan errores durante la codificación.',
      },
      {
        q: '¿Puedo convertir un video a 4K?',
        a: 'Puedes indicar 3840×2160 en el modo personalizado, pero ampliar no añade nitidez: el resultado será más pesado sin verse mejor. Además, procesar 4K en el navegador exige mucha memoria y tiempo. Ampliar solo tiene sentido si un sistema exige una resolución mínima.',
      },
      {
        q: '¿Redimensionar reduce el tamaño del archivo?',
        a: 'Normalmente sí, y de forma notable al bajar de resolución, porque hay menos píxeles que codificar en cada fotograma. Pasar de 4K a 1080p suele reducir mucho el peso. El resultado se entrega siempre en MP4 con video H.264.',
      },
      {
        q: '¿Qué diferencia hay entre redimensionar y recortar el área?',
        a: 'Redimensionar escala toda la imagen a otro tamaño y conserva todo lo que se ve. Recortar el área elimina partes de los bordes para quedarse con una zona concreta. Si quieres pasar de horizontal a vertical, necesitas recortar; si solo buscas un archivo más pequeño, redimensiona.',
      },
    ],
  },

  crop: {
    howItWorks: 'Cómo recortar el área de un video por coordenadas',
    howItWorksContent:
      'La herramienta aplica el filtro crop de FFmpeg con cuatro valores que defines en píxeles: el ancho y el alto de la zona que quieres conservar, y los desplazamientos X e Y, es decir, la distancia desde la esquina superior izquierda del fotograma hasta donde empieza el recorte. Por defecto propone un área de 640×480 situada en la esquina (0, 0). Todo lo que queda fuera del rectángulo se elimina de cada fotograma, y el video resultante se recodifica en MP4 con las nuevas dimensiones. A diferencia del redimensionado, aquí no se escala la imagen: los píxeles que conservas mantienen su nitidez original. El archivo se descarga con el prefijo "cropped_".',
    whyItMatters: 'Por qué recortar el encuadre de un video',
    whyItMattersContent:
      'El encuadre de una grabación rara vez es perfecto. Puede haber bandas negras añadidas por otra aplicación, una barra de notificaciones en una grabación de pantalla del móvil, un objeto que distrae en un borde o simplemente demasiado espacio vacío alrededor del sujeto. Recortar el área permite centrar la atención en lo importante y adaptar el formato: las plataformas de video vertical como TikTok, Reels o Shorts trabajan en 9:16, mientras que el feed de Instagram favorece el formato cuadrado o el 4:5. Convertir un video horizontal en vertical recortando el centro es una de las formas más rápidas de reutilizar contenido entre plataformas.',
    privacyTitle: 'Recorta zonas del video sin enviarlo a internet',
    privacyContent:
      'Una razón habitual para recortar un video es eliminar del encuadre algo que no debería verse: la pantalla de un ordenador con datos de clientes, la matrícula de un coche, la cara de alguien que no dio su permiso o una dirección visible en un sobre. Hacerlo con un servicio que exige subir el archivo completo significa que esa información sensible ya habría salido de tus manos antes de ser recortada. En VidTweak el video original, con todo su contenido, permanece en tu dispositivo. El recorte se aplica localmente en el navegador y solo tú decides después con quién compartir la versión limpia.',
    useCases: 'Ideas prácticas para recortar el área de un video',
    useCasesContent:
      'Convertir un video horizontal de 1920×1080 en un clip vertical para TikTok o Reels conservando la franja central. Crear una versión cuadrada de 1080×1080 para el feed de Instagram o para un anuncio. Eliminar las barras negras de un video que se exportó con una proporción equivocada. Quitar la barra de estado y la barra de navegación de una grabación de pantalla del móvil. Aislar una parte concreta de una grabación de escritorio, como una sola ventana, para un tutorial. Acercar de forma efectiva a una persona que aparece en un plano general recortando a su alrededor antes de compartir el clip.',
    tips: 'Consejos para calcular las coordenadas de recorte',
    tipsContent:
      'Lo primero es conocer la resolución del video original; en la mayoría de sistemas aparece en las propiedades o en la información del archivo. Para un recorte centrado, calcula el desplazamiento X restando el ancho deseado al ancho original y dividiendo entre dos. Ejemplo: para pasar un video de 1920×1080 a vertical 9:16, usa un ancho de 608, un alto de 1080, X = 656 e Y = 0. Para un cuadrado centrado, ancho y alto de 1080 con X = 420. No te preocupes por las medidas impares: la herramienta redondea el ancho y el alto a valores pares y ajusta el rectángulo para que no se salga del fotograma. Si después necesitas un tamaño concreto, aplica la herramienta de redimensionar.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué significan los desplazamientos X e Y?',
        a: 'Indican dónde empieza el rectángulo de recorte. X es la distancia en píxeles desde el borde izquierdo del video e Y la distancia desde el borde superior. Con X = 0 e Y = 0, el recorte parte de la esquina superior izquierda del fotograma.',
      },
      {
        q: '¿Cómo convierto un video horizontal en vertical para TikTok?',
        a: 'Para un video de 1920×1080, introduce un ancho de 608, un alto de 1080, X = 656 e Y = 0. Así obtienes la franja central en proporción 9:16. Si el sujeto no está centrado, aumenta o reduce X para desplazar la ventana de recorte hacia donde esté.',
      },
      {
        q: '¿Qué pasa si el área de recorte es más grande que el video?',
        a: 'La herramienta limita automáticamente el ancho y el alto a las dimensiones del video y ajusta el rectángulo para que no se salga del fotograma, así que no obtendrás un error. Aun así, revisa la resolución del original: un desplazamiento mal calculado puede dejar fuera la zona que te interesa.',
      },
      {
        q: '¿El recorte reduce la calidad de la imagen?',
        a: 'Los píxeles que conservas no se escalan, así que mantienen su nitidez. El video sí se recodifica en MP4, lo que implica la pérdida mínima típica de cualquier exportación. Lo que cambia es la resolución final, que corresponde al área que hayas elegido.',
      },
      {
        q: '¿Se puede recortar con el ratón en lugar de con números?',
        a: 'Actualmente no. La herramienta trabaja con valores numéricos en píxeles, lo que ofrece precisión exacta y resultados repetibles entre varios videos. Con la resolución del original y una simple resta puedes calcular cualquier recorte, centrado o desplazado.',
      },
    ],
  },

  speed: {
    howItWorks: 'Cómo cambiar la velocidad de un video en el navegador',
    howItWorksContent:
      'VidTweak modifica la velocidad actuando sobre dos elementos a la vez. En la imagen, el filtro setpts recalcula la marca de tiempo de cada fotograma: a 2x los fotogramas se muestran en la mitad de tiempo y a 0.5x en el doble. En el sonido, el filtro atempo cambia el ritmo del audio sin alterar el tono, de modo que las voces aceleradas no suenan como de dibujos animados ni las ralentizadas como un disco lento. Como atempo trabaja en un rango de 0.5 a 2, para 3x se encadenan dos filtros automáticamente. Puedes elegir entre 0.5x, 0.75x, 1.25x, 1.5x, 2x y 3x, y si el video no tiene pista de audio se procesa solo la imagen.',
    whyItMatters: 'Por qué acelerar o ralentizar un video',
    whyItMattersContent:
      'Cambiar el ritmo de un video transforma por completo cómo se percibe. Acelerar convierte un proceso largo, como montar un mueble, pintar un cuadro o cocinar una receta, en algo que se puede ver en pocos minutos sin perder el hilo. Ralentizar, en cambio, permite apreciar detalles que pasan demasiado rápido: un gesto deportivo, un salto o el instante exacto de una caída. En redes sociales, donde la atención es escasa, un video a 1.25x o 1.5x mantiene el interés sin resultar forzado. Y para quien estudia con clases grabadas, acelerar ligeramente permite repasar más contenido en menos tiempo.',
    privacyTitle: 'Cambia la velocidad de tus videos sin subirlos',
    privacyContent:
      'Muchos de los videos que se aceleran o ralentizan son personales: los primeros pasos de un bebé a cámara lenta, un entrenamiento que quieres analizar o una grabación de pantalla de tu propio trabajo. VidTweak procesa la velocidad directamente en la memoria del navegador gracias a FFmpeg en WebAssembly. No hay ningún servidor que reciba el archivo, ni de forma temporal ni permanente, y el resultado se descarga desde tu propio equipo. Tampoco hace falta registrarse ni dejar un correo electrónico. Puedes probar varias velocidades sobre el mismo video tantas veces como quieras sin que ninguna versión salga de tu dispositivo.',
    useCases: 'Usos creativos y prácticos del cambio de velocidad',
    useCasesContent:
      'Crear un efecto time-lapse de una receta, una manualidad o una sesión de dibujo acelerándola a 2x o 3x. Ralentizar a 0.5x un swing de golf, un saque de tenis o un regate para analizar la técnica. Dar un toque dramático a una escena con cámara lenta a 0.75x. Acelerar ligeramente un tutorial o una clase grabada a 1.25x para que resulte más ágil. Ajustar la duración de un clip para que encaje en el límite de tiempo de un Reel o un TikTok sin tener que eliminar contenido. Acelerar grabaciones de pantalla en las que hay esperas de carga o procesos lentos que no aportan nada.',
    tips: 'Consejos para conseguir el mejor efecto de velocidad',
    tipsContent:
      'La cámara lenta queda más fluida cuantos más fotogramas por segundo tenga el video original. Si grabas pensando en ralentizar, configura el móvil a 60 fps o más: a 0.5x seguirá viéndose suave, mientras que un video de 30 fps ralentizado puede verse algo entrecortado, ya que la herramienta repite fotogramas en lugar de inventar otros intermedios. Para acelerar, en cambio, cualquier video funciona bien. Ten presente que a 2x o 3x las voces se vuelven difíciles de seguir aunque mantengan su tono; si el audio no es importante, puedes quitarlo después con la herramienta de eliminar audio o sustituirlo por música. Como el video se recodifica, conviene partir del archivo original de mayor calidad.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿El audio suena distorsionado al cambiar la velocidad?',
        a: 'No en cuanto al tono. VidTweak usa el filtro atempo, que cambia el ritmo sin subir ni bajar la voz. A velocidades altas como 3x el habla se vuelve rápida y difícil de entender, pero no suena aguda. A 0.5x se oye más lenta, con su tono natural.',
      },
      {
        q: '¿Qué velocidades están disponibles?',
        a: 'Puedes elegir 0.5x y 0.75x para ralentizar, y 1.25x, 1.5x, 2x y 3x para acelerar. La opción seleccionada por defecto es 2x. El archivo descargado incluye la velocidad en el nombre, por ejemplo "speed_2x_", para que lo identifiques con facilidad.',
      },
      {
        q: '¿Cómo cambia la duración del video?',
        a: 'La duración se divide entre el factor elegido. Un video de 60 segundos dura 30 segundos a 2x, 20 segundos a 3x y 120 segundos a 0.5x. Es una forma sencilla de ajustar un clip a una duración máxima sin cortar ninguna escena.',
      },
      {
        q: '¿Funciona con videos sin sonido?',
        a: 'Sí. Si el archivo no tiene pista de audio, el procesamiento combinado de imagen y sonido falla y la herramienta lo repite automáticamente solo con la imagen. Obtendrás igualmente el video con la nueva velocidad, sin sonido, igual que el original.',
      },
      {
        q: '¿Puedo usar una velocidad personalizada, como 4x?',
        a: 'La herramienta ofrece seis velocidades predefinidas. Si necesitas un factor mayor, puedes procesar el video dos veces: acelerado a 2x y luego otra vez a 2x, queda a 4x en total. Ten en cuenta que cada pasada vuelve a codificar el video.',
      },
    ],
  },

  rotate: {
    howItWorks: 'Cómo girar o voltear un video online',
    howItWorksContent:
      'VidTweak gira el video aplicando filtros de transformación de FFmpeg a cada fotograma. La opción "90° horario" usa el filtro transpose para girar un cuarto de vuelta en el sentido de las agujas del reloj, "90° antihorario" gira en sentido contrario (equivale a 270°) y "180°" aplica dos giros de 90° seguidos para dar media vuelta a la imagen. Además puedes voltear: "Voltear H" refleja la imagen horizontalmente, como un espejo, y "Voltear V" la invierte de arriba abajo. Al girar 90°, el ancho y el alto se intercambian, así que un video de 1920×1080 pasa a 1080×1920. El resultado se recodifica y se descarga como MP4 con el prefijo "rotated_".',
    whyItMatters: 'Por qué corregir la orientación de un video',
    whyItMattersContent:
      'Pocas cosas resultan tan incómodas como recibir un video tumbado y tener que girar la cabeza o el móvil para verlo. Ocurre con frecuencia: el teléfono no detectó bien la orientación al empezar a grabar, la cámara estaba apoyada de lado o el archivo perdió sus datos de rotación al pasar por alguna aplicación. Un video bien orientado se ve correctamente en cualquier reproductor, en un televisor o en una presentación, y al subirlo a redes no depende de que la plataforma lo interprete bien. Voltear, por su parte, corrige el efecto espejo de muchas cámaras frontales, que hace que los textos aparezcan al revés.',
    privacyTitle: 'Gira tus videos sin que salgan de tu dispositivo',
    privacyContent:
      'Los videos que acaban grabados de lado suelen ser los más espontáneos y personales: un momento familiar, una videollamada guardada o un recuerdo de viaje captado deprisa. No tiene sentido subirlos a un servidor desconocido solo para darles un cuarto de vuelta. VidTweak aplica la rotación con FFmpeg ejecutado dentro de tu navegador, de forma que el archivo se lee del disco, se transforma en la memoria local y se descarga ya corregido. No queda registro del contenido, no se generan enlaces públicos y no hace falta ninguna cuenta. Aunque proceses decenas de videos, ninguno pasa por la red.',
    useCases: 'Cuándo usar la herramienta para girar videos',
    useCasesContent:
      'Corregir un video grabado en vertical que el móvil guardó como horizontal, o al revés. Poner derecho un video que quedó cabeza abajo porque la cámara estaba montada invertida, algo habitual en cámaras de coche o de casco. Voltear horizontalmente un selfie grabado con la cámara frontal para que los textos y carteles se lean bien. Girar grabaciones de un dron o de una cámara cenital para orientarlas según la escena. Preparar un video con la orientación adecuada antes de unirlo con otros clips. Crear un efecto espejo creativo para un videoclip o una transición en redes sociales.',
    tips: 'Consejos para girar un video correctamente',
    tipsContent:
      'Antes de procesar, fíjate en hacia dónde está inclinada la imagen: si la parte superior del contenido apunta a la izquierda, necesitas "90° horario"; si apunta a la derecha, "90° antihorario". Para un video cabeza abajo, elige 180°. No confundas girar con voltear: girar mantiene la imagen intacta y cambia su orientación, mientras que voltear la refleja como un espejo, así que úsalo solo para corregir el efecto de la cámara frontal o como recurso creativo. Si dudas, crea primero un fragmento corto con la herramienta de cortar video y gira solo ese trozo; así compruebas el resultado en segundos antes de procesar el video completo.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Cómo giro un video 270 grados?',
        a: 'Girar 270° en sentido horario equivale a girar 90° en sentido antihorario. Selecciona la opción "90° antihorario" y obtendrás exactamente ese resultado. Las cinco opciones disponibles son 90° horario, 180°, 90° antihorario, voltear horizontal y voltear vertical.',
      },
      {
        q: '¿Qué diferencia hay entre girar 180° y voltear verticalmente?',
        a: 'Girar 180° da media vuelta a la imagen: lo de arriba pasa abajo y lo de la izquierda, a la derecha. Voltear verticalmente solo invierte de arriba abajo, como un reflejo en el agua, sin intercambiar los lados. Para un video cabeza abajo, lo correcto casi siempre es 180°.',
      },
      {
        q: '¿Girar el video reduce su calidad?',
        a: 'Los giros reorganizan los píxeles sin escalarlos, así que la imagen no pierde nitidez por la rotación en sí. El video se recodifica al guardarlo como MP4, lo que supone la pérdida mínima habitual de cualquier exportación, inapreciable en un uso normal.',
      },
      {
        q: '¿El audio se ve afectado al girar?',
        a: 'No. La rotación solo transforma la imagen. El sonido se mantiene sincronizado y en el mismo orden, y se incluye en el archivo MP4 resultante. Solo cambia cómo se ve el video, no cómo suena, de modo que puedes girar entrevistas o conciertos sin preocuparte.',
      },
      {
        q: '¿Puedo girar y voltear a la vez?',
        a: 'Cada proceso aplica una sola transformación. Para combinar, por ejemplo, un giro de 90° con un volteo horizontal, procesa primero el giro, descarga el resultado y vuelve a cargarlo para aplicar el volteo. El orden de las operaciones influye en el resultado final.',
      },
    ],
  },

  'video-to-gif': {
    howItWorks: 'Cómo convertir un video en GIF animado',
    howItWorksContent:
      'Para crear el GIF, VidTweak aplica a tu video dos filtros de FFmpeg. El primero reduce la cantidad de fotogramas por segundo al valor que elijas: 10, 15 o 20 fps. El segundo escala la imagen al ancho seleccionado, 320, 480 o 640 píxeles, calcula la altura automáticamente para conservar la proporción y usa el algoritmo Lanczos, que mantiene los bordes nítidos al reducir. Después, cada fotograma se codifica en formato GIF, que admite como máximo 256 colores por imagen. Se convierte el video completo y el audio se descarta, ya que el formato GIF no admite sonido. El resultado se descarga con el mismo nombre del video y la extensión .gif.',
    whyItMatters: 'Por qué los GIF siguen siendo tan útiles',
    whyItMattersContent:
      'Pese a ser un formato de finales de los años ochenta, el GIF sigue presente en todas partes porque funciona donde el video no llega. Se reproduce automáticamente y en bucle, sin botón de play ni sonido, y se ve en clientes de correo, foros, documentación técnica, wikis, chats de empresa y repositorios de código donde no se pueden incrustar videos. Para mostrar en pocos segundos cómo funciona una opción de una aplicación, una reacción divertida o un paso de un proceso, un GIF comunica más rápido que una captura estática y con menos fricción que un enlace a un video externo.',
    privacyTitle: 'Crea GIF a partir de tus videos sin subirlos',
    privacyContent:
      'Muchos GIF nacen de grabaciones de pantalla de productos aún no lanzados, paneles internos o conversaciones, justo el tipo de material que no conviene entregar a un generador online que lo guarda en sus servidores. En VidTweak la conversión a GIF ocurre en tu navegador: el video se decodifica, se reduce y se transforma en una animación sin salir de tu equipo. Tampoco se añade ninguna marca de agua al GIF ni se publica en una galería pública, algo habitual en otros servicios gratuitos. El archivo final se descarga directamente y solo tú decides dónde compartirlo.',
    useCases: 'Ideas para usar GIF creados desde un video',
    useCasesContent:
      'Mostrar en la documentación de un proyecto o en un README cómo se usa una función, a partir de una grabación de pantalla. Crear un GIF de reacción con un momento divertido de un video propio para compartirlo en chats. Ilustrar un paso concreto en un correo de soporte técnico, donde los videos adjuntos suelen bloquearse o no reproducirse. Añadir movimiento a una entrada de blog o a un artículo sin incrustar un reproductor. Enseñar un producto girando o una animación breve en una ficha de comercio electrónico. Incluir una demostración rápida en una presentación o en un hilo de un foro.',
    tips: 'Consejos para crear GIF ligeros y de buena calidad',
    tipsContent:
      'El GIF es un formato poco eficiente: un clip de pocos segundos puede pesar más que el video original. Por eso, lo más importante es partir de un fragmento corto; usa primero la herramienta de cortar video para quedarte con los tres a seis segundos que te interesan. Para la mayoría de usos, 480 px de ancho y 15 fps ofrecen un buen equilibrio. Si el GIF va en un correo o en un chat, prueba con 320 px y 10 fps para reducir mucho el peso. Reserva 640 px y 20 fps para grabaciones de pantalla en las que el texto tiene que leerse bien. Las escenas con degradados suaves pueden mostrar bandas por la limitación de 256 colores; los contenidos con colores planos dan mejores resultados.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué opciones de tamaño y fluidez tengo?',
        a: 'Puedes elegir entre 10, 15 y 20 fotogramas por segundo, y entre 320, 480 y 640 píxeles de ancho. La altura se calcula sola para mantener la proporción del video. Por defecto la herramienta usa 15 fps y 480 px, un punto intermedio entre calidad y peso.',
      },
      {
        q: '¿Por qué mi GIF pesa tanto?',
        a: 'El formato GIF comprime mucho peor que los códecs de video modernos, porque guarda cada fotograma prácticamente como una imagen independiente. La duración es el factor que más influye. Recorta el video antes, baja a 10 fps y 320 px de ancho, y notarás una gran reducción.',
      },
      {
        q: '¿El GIF tendrá sonido?',
        a: 'No. El formato GIF no admite audio, así que la pista de sonido del video se descarta durante la conversión. Si necesitas una animación en bucle con sonido, lo adecuado es compartir un video MP4 corto, que además pesará bastante menos que el GIF equivalente.',
      },
      {
        q: '¿Puedo convertir solo una parte del video?',
        a: 'La herramienta convierte el video completo que cargues. Para obtener un GIF de un fragmento, usa primero la herramienta de cortar video con los tiempos de inicio y fin que quieras, descarga ese clip y conviértelo después en GIF aquí.',
      },
      {
        q: '¿Por qué los colores se ven distintos en el GIF?',
        a: 'Cada fotograma de un GIF solo puede usar 256 colores, frente a los millones de un video. Los degradados del cielo, la piel o las sombras pueden mostrar bandas o un ligero granulado. Es una limitación del propio formato, más visible en escenas naturales que en capturas de pantalla.',
      },
    ],
  },

  'extract-audio': {
    howItWorks: 'Cómo extraer el audio de un video en MP3, WAV o AAC',
    howItWorksContent:
      'Al extraer el audio, VidTweak indica a FFmpeg que descarte por completo la pista de imagen y procese solo el sonido, que se codifica en el formato que elijas. En MP3 se usa el codificador LAME en modo de tasa de bits variable de alta calidad (nivel 2), que suele rondar los 170 a 210 kbps y ofrece un sonido prácticamente transparente para la mayoría de oyentes. En WAV el audio se guarda sin compresión en PCM de 16 bits, la misma base que un CD de audio. En AAC se codifica a 192 kbps, un formato muy eficiente y nativo en los dispositivos Apple. El archivo descargado conserva el nombre del video con la nueva extensión.',
    whyItMatters: 'Por qué separar el audio de un video',
    whyItMattersContent:
      'Muchas veces lo valioso de un video está en lo que se oye: una conferencia, una entrevista, una canción interpretada en directo o la grabación de una reunión. Guardar solo el sonido reduce drásticamente el tamaño del archivo, permite escucharlo en segundo plano con la pantalla apagada y facilita trabajar con él en otras herramientas, como editores de audio, programas de transcripción o plataformas de pódcast. Además, un archivo de audio es mucho más fácil de enviar por mensajería o por correo que un video completo, y se reproduce en cualquier dispositivo, desde la radio del coche hasta un altavoz inteligente.',
    privacyTitle: 'Extracción de audio local: tus grabaciones no se suben',
    privacyContent:
      'Las pistas de audio que la gente extrae suelen contener voces y conversaciones: entrevistas periodísticas, consultas, reuniones de trabajo o clases particulares. Es información delicada que no debería pasar por servidores ajenos. Con VidTweak, el video se abre en tu navegador, la pista de sonido se separa y se codifica en la memoria de tu equipo, y el archivo de audio se descarga directamente. Ningún fragmento de voz se transmite por internet ni se analiza de ninguna forma. Por eso es una opción adecuada para periodistas, investigadores o profesionales que trabajan con grabaciones que contienen datos personales.',
    useCases: 'Para qué sirve extraer el audio de un video',
    useCasesContent:
      'Obtener el audio de una entrevista grabada en video para transcribirla o editarla como pódcast. Guardar la grabación de una charla, una ceremonia o una conferencia para escucharla en el coche. Sacar en WAV la pista de una actuación musical para mezclarla o masterizarla en un editor de audio. Conservar el sonido de un video familiar, como la voz de un abuelo o una canción de cumpleaños. Extraer la locución de un video corporativo para reutilizarla en otra pieza. Preparar un archivo AAC ligero para escucharlo en un iPhone o subirlo a una plataforma de cursos.',
    tips: 'Consejos para elegir el formato de audio adecuado',
    tipsContent:
      'Elige MP3 si quieres la máxima compatibilidad: se reproduce absolutamente en todas partes y su calidad variable alta es más que suficiente para voz y música. Opta por WAV cuando vayas a editar el sonido después, porque al no tener compresión no acumula pérdidas durante el proceso; eso sí, ocupa mucho más, unos 10 MB por minuto en estéreo. AAC es ideal para el ecosistema Apple y ofrece buena calidad en archivos pequeños. Ten en cuenta que ningún formato mejora el sonido original: si el video tiene un audio pobre o con ruido, el archivo extraído lo reflejará igual. Si necesitas un MP3 con una tasa de bits fija concreta, la herramienta Video a MP3 te permite elegirla.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué diferencia hay entre esta herramienta y Video a MP3?',
        a: 'Extraer Audio te deja elegir entre MP3, WAV y AAC, y en MP3 usa una calidad variable alta. Video a MP3 se centra solo en MP3, pero te permite fijar la tasa de bits exacta: 128, 192, 256 o 320 kbps. Usa la que mejor encaje con lo que necesitas.',
      },
      {
        q: '¿Qué formato de audio ofrece la mejor calidad?',
        a: 'WAV conserva el sonido sin compresión, así que es el más fiel a lo que contiene el video. El MP3 de alta calidad y el AAC a 192 kbps son muy difíciles de distinguir del original en una escucha normal y ocupan mucho menos. Para edición profesional, WAV; para escuchar, cualquiera.',
      },
      {
        q: '¿Puedo extraer el audio de un video de YouTube?',
        a: 'VidTweak trabaja con archivos que ya tienes en tu dispositivo y no descarga contenido desde enlaces. Si dispones de un video propio o con permiso de uso, cárgalo y extrae su audio. Respeta siempre los derechos de autor del contenido que utilices.',
      },
      {
        q: '¿Qué pasa si el video no tiene sonido?',
        a: 'Si el archivo no contiene ninguna pista de audio, no hay nada que extraer y la herramienta mostrará un mensaje de error. Puedes comprobarlo reproduciendo el video antes. Algunas cámaras de seguridad y grabaciones de pantalla guardan los videos sin audio.',
      },
      {
        q: '¿Se puede extraer el audio de un MKV o un MOV?',
        a: 'Sí. La herramienta acepta videos MP4, WebM, MOV, AVI y MKV. Da igual el contenedor de origen: el audio se recodifica al formato que elijas, por lo que el resultado será siempre un archivo MP3, WAV o AAC estándar que se reproduce en cualquier lugar.',
      },
    ],
  },

  'remove-audio': {
    howItWorks: 'Cómo quitar el sonido de un video sin perder calidad',
    howItWorksContent:
      'Para eliminar el audio, VidTweak le indica a FFmpeg que ignore todas las pistas de sonido del archivo y que copie la pista de video tal cual, sin volver a codificarla. Al no tocar la imagen, el resultado conserva exactamente la misma calidad que el original y el proceso termina muy rápido, incluso con videos largos. Solo cuando el códec de video no puede guardarse directamente en un contenedor MP4, como ocurre con algunos WebM, la herramienta recurre automáticamente a recodificar la imagen en H.264. En ambos casos obtienes un MP4 completamente silencioso, con el prefijo "muted_" en el nombre, que no contiene ninguna pista de audio.',
    whyItMatters: 'Por qué eliminar el audio de un video',
    whyItMattersContent:
      'El sonido de una grabación no siempre ayuda. Puede haber ruido de viento, tráfico, conversaciones de fondo o comentarios que no quieres que se escuchen. En otros casos, el video se va a usar como fondo de una web, en la pantalla de un escaparate o en una presentación, donde un audio inesperado resulta molesto. Quitar la pista por completo es más limpio que bajar el volumen a cero en un editor: el archivo pesa algo menos y no hay riesgo de que alguien suba el volumen y escuche lo que no debía. También es un buen punto de partida si quieres añadir después una música nueva.',
    privacyTitle: 'Silencia videos sin enviar tus conversaciones a la nube',
    privacyContent:
      'A menudo se elimina el audio precisamente porque contiene algo privado: una conversación familiar, el nombre de alguien, una llamada que se oye de fondo o comentarios hechos sin pensar mientras se grababa. Subir ese video a un servicio web para quitarle el sonido supondría exponer justo lo que quieres ocultar. En VidTweak la pista de audio se descarta en la memoria de tu navegador, sin que el archivo original viaje a ningún servidor. Lo único que sale de la herramienta es el video ya silenciado, y solo cuando tú lo descargas y decides compartirlo.',
    useCases: 'Situaciones en las que conviene silenciar un video',
    useCasesContent:
      'Preparar un video de fondo para la cabecera de una página web, que debe reproducirse sin sonido. Compartir en redes un clip en el que se oyen conversaciones privadas o datos personales. Eliminar el ruido de viento de una grabación al aire libre. Crear material visual para una presentación o para la pantalla de una tienda. Enviar a un editor o a un cliente solo la imagen de un video, sin los comentarios internos que se dijeron durante la grabación. Publicar contenido en plataformas que podrían bloquear o silenciar un video por incluir música protegida que sonaba de fondo en el lugar.',
    tips: 'Consejos al quitar el audio de un video',
    tipsContent:
      'Antes de silenciar, conserva el original si crees que en algún momento podrías necesitar el sonido: la herramienta genera un archivo nuevo y no hay forma de recuperar la pista a partir de la versión silenciada. Si lo que buscas es sustituir el sonido por música, no necesitas silenciar primero: la herramienta de agregar música puede reemplazar directamente el audio original. Y si quieres guardar el sonido aparte, por ejemplo para usarlo en otro proyecto, extráelo antes con la herramienta de extraer audio. Como en la mayoría de los casos la imagen se copia sin recodificar, puedes silenciar sin miedo videos de alta resolución: el proceso será rápido.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Quitar el audio afecta a la calidad de la imagen?',
        a: 'Normalmente no. La herramienta copia la pista de video sin recodificarla, así que la imagen es idéntica a la original, fotograma a fotograma. Solo si el códec de origen no es compatible con MP4 se recodifica en H.264, con una pérdida mínima.',
      },
      {
        q: '¿El video silenciado ocupa menos espacio?',
        a: 'Sí, aunque la diferencia depende de cuánto ocupaba el audio. En la mayoría de videos la pista de sonido representa una parte pequeña del total, así que el ahorro será moderado. Si necesitas reducir mucho el tamaño, usa además el compresor de video.',
      },
      {
        q: '¿Puedo silenciar solo una parte del video?',
        a: 'No. Esta herramienta elimina el audio de toda la duración del video. Para silenciar únicamente un tramo concreto, por ejemplo unos segundos con una palabra inapropiada, necesitarás un editor de video con línea de tiempo que permita ajustar el volumen por segmentos.',
      },
      {
        q: '¿En qué formato se descarga el video sin sonido?',
        a: 'Siempre en MP4, con el nombre original y el prefijo "muted_". Puedes cargar archivos MP4, WebM, MOV, AVI o MKV. El MP4 resultante se reproduce en cualquier móvil, ordenador o red social, que simplemente lo mostrarán como un video sin audio.',
      },
      {
        q: '¿Las redes sociales aceptan videos sin audio?',
        a: 'Sí. Instagram, TikTok, Facebook y YouTube admiten videos sin pista de sonido, y muchas de estas plataformas permiten añadirles música de su propia biblioteca desde la aplicación. Un video silenciado es, de hecho, un buen punto de partida para ello.',
      },
    ],
  },

  'add-music': {
    howItWorks: 'Cómo agregar música a un video en el navegador',
    howItWorksContent:
      'La herramienta trabaja con dos archivos: primero cargas el video (MP4, WebM, MOV, AVI o MKV) y después la pista de audio (MP3, WAV, OGG o AAC). La casilla "Reemplazar el audio original" viene marcada por defecto: así el sonido del video se descarta y se sustituye por tu música. Si la desmarcas, FFmpeg mezcla ambas pistas con el filtro amix, de modo que se escuchan a la vez la música y el sonido original. En cualquier caso, la imagen se copia sin recodificar, por lo que no pierde calidad, y el audio final se codifica en AAC. El resultado se entrega como MP4 con el prefijo "with_audio_" en el nombre del archivo.',
    whyItMatters: 'Por qué añadir música de fondo a tus videos',
    whyItMattersContent:
      'La música cambia el tono de cualquier video. Un viaje grabado con el ruido del viento y del tráfico se convierte en un recuerdo emotivo con la canción adecuada, y una presentación de producto gana ritmo y profesionalidad con una pista instrumental. En redes sociales, los videos con música suelen retener más la atención que los que solo llevan sonido ambiente. Añadir la pista antes de publicar, en lugar de hacerlo desde cada aplicación, te da control total: eliges exactamente qué suena, puedes usar tu propia composición o una pista libre de derechos, y el mismo archivo final sirve para WhatsApp, YouTube o una presentación.',
    privacyTitle: 'Combina video y música sin subir ninguno de los dos',
    privacyContent:
      'Esta herramienta maneja dos archivos personales a la vez: tu video y tu pista de audio, que puede ser una composición propia inédita, la locución de un cliente o una canción que has comprado. VidTweak los combina dentro de tu navegador con FFmpeg en WebAssembly, sin enviar ninguno de los dos a un servidor. No hay riesgo de que tu música sin publicar quede almacenada en un servicio ajeno ni de que el video se use para otros fines. Al terminar, los archivos temporales se eliminan de la memoria del motor y solo te queda el MP4 final que descargas en tu equipo.',
    useCases: 'Ideas para agregar música a un video',
    useCasesContent:
      'Poner una canción de fondo al video de unas vacaciones o de una celebración familiar antes de enviarlo al grupo. Añadir una pista instrumental libre de derechos a un video promocional de tu negocio. Sustituir el ruido de una grabación al aire libre por una banda sonora tranquila. Mezclar música suave con la voz de un tutorial para hacerlo más ameno, desmarcando la opción de reemplazar. Montar un video de felicitación o de homenaje con una canción especial. Incorporar una locución grabada por separado a un video que se grabó sin sonido o con un audio inutilizable.',
    tips: 'Consejos para que la música encaje con tu video',
    tipsContent:
      'Presta atención a la duración: cuando reemplazas el audio, el resultado termina al acabar la pista más corta, así que si la canción dura menos que el video, la imagen se cortará al final de la música. Lo ideal es usar una pista igual o más larga que el video; si sobra música, no pasa nada, porque se detendrá cuando termine la imagen. Si mezclas ambas pistas, ten en cuenta que la herramienta no incluye control de volumen, así que conviene ajustar antes el volumen de la música en un editor de audio para que no tape las voces. Y si vas a publicar el video, usa música con licencia o libre de derechos, ya que las plataformas detectan canciones protegidas.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué formatos de audio puedo usar?',
        a: 'Puedes cargar archivos MP3, WAV, OGG y AAC para la música, y videos en MP4, WebM, MOV, AVI o MKV. Sea cual sea el formato de la pista, el audio del resultado se codifica en AAC dentro de un MP4, la combinación más compatible con móviles y redes sociales.',
      },
      {
        q: '¿Qué pasa si la canción es más corta que el video?',
        a: 'Si reemplazas el audio original, el video final termina cuando acaba la canción, así que se perdería la parte final de la imagen. Si mezclas ambas pistas, la duración la marca el sonido original y la música simplemente deja de oírse. Usa una pista suficientemente larga.',
      },
      {
        q: '¿Puedo mantener el sonido original y añadir música?',
        a: 'Sí. Desmarca la casilla "Reemplazar el audio original" y ambas pistas se mezclarán. Si el video no tiene sonido propio, la herramienta lo detecta y simplemente añade la música como única pista de audio, sin que tengas que hacer nada más.',
      },
      {
        q: '¿Se puede ajustar el volumen de la música?',
        a: 'La herramienta no incluye un control de volumen. En el modo de mezcla, FFmpeg combina las dos pistas automáticamente. Si la música queda demasiado alta o demasiado baja respecto a las voces, ajusta su volumen antes en un editor de audio y vuelve a cargarla.',
      },
      {
        q: '¿Se pierde calidad de imagen al añadir música?',
        a: 'No. La pista de video se copia directamente al archivo final sin recodificarse, de modo que la imagen se mantiene idéntica a la del original. Solo se procesa el audio, y por eso la operación suele ser rápida incluso con videos largos.',
      },
    ],
  },

  filters: {
    howItWorks: 'Cómo aplicar filtros a un video online',
    howItWorksContent:
      'VidTweak ofrece doce filtros que se aplican a cada fotograma mediante el sistema de filtros de FFmpeg. Algunos actúan sobre el color: Escala de Grises y Sepia recombinan los canales rojo, verde y azul con un mezclador de canales, Negativo invierte todos los colores y Vintage aplica una curva de color de aspecto retro. Otros ajustan la exposición: Más brillo y Menos brillo modifican la luminosidad, mientras que Alto Contraste y Bajo Contraste amplían o suavizan la diferencia entre luces y sombras. Completan la lista Desenfoque, Nitidez, Espejo, que refleja la imagen horizontalmente, y Viñeta, que oscurece los bordes. El audio se copia sin cambios y el resultado se descarga en MP4.',
    whyItMatters: 'Por qué un filtro puede mejorar tus videos',
    whyItMattersContent:
      'Un filtro bien elegido cambia la atmósfera de un video en segundos. El blanco y negro aporta seriedad o elegancia y disimula problemas de color, como una luz artificial demasiado amarillenta. El sepia y el estilo vintage evocan nostalgia, perfectos para recuerdos o contenido temático. Ajustar el brillo o el contraste rescata grabaciones hechas con poca luz o que quedaron apagadas en un día nublado. Y efectos como la viñeta o el desenfoque dirigen la mirada o suavizan fondos poco atractivos. Todo ello sin necesidad de aprender un programa de corrección de color ni pagar la suscripción de una aplicación de edición.',
    privacyTitle: 'Aplica filtros sin subir tus videos a internet',
    privacyContent:
      'Los videos a los que se aplican filtros suelen ser los que se piensan compartir con cuidado: retratos, videos en pareja, recuerdos familiares o contenido para una cuenta personal. Muchas aplicaciones de filtros procesan el material en la nube y se reservan derechos amplios sobre lo que subes. Con VidTweak, cada fotograma se transforma en la memoria de tu navegador y el video nunca abandona tu dispositivo. No hay galería en línea, ni perfil, ni análisis del contenido. Puedes probar varios filtros sobre el mismo archivo, comparar los resultados en tu equipo y compartir solo la versión que más te guste.',
    useCases: 'Ejemplos de uso de los filtros de video',
    useCasesContent:
      'Convertir a blanco y negro el video de una boda o una entrevista para darle un aire atemporal. Aplicar sepia o vintage a un clip familiar para un montaje de aniversario. Aclarar con Más brillo una grabación hecha en interiores con poca luz. Dar más fuerza a un paisaje nublado con Alto Contraste. Suavizar con Desenfoque un video que se usará como fondo detrás de un texto en una presentación. Corregir con Espejo un video grabado con la cámara frontal. Crear un efecto artístico llamativo con Negativo para un videoclip o una intro. Resaltar al protagonista del plano con una Viñeta.',
    tips: 'Consejos para sacar partido a los filtros de video',
    tipsContent:
      'Cada procesamiento aplica un solo filtro, pero puedes combinarlos: descarga el resultado, vuelve a cargarlo y aplica el siguiente. Por ejemplo, primero Más brillo y después Alto Contraste para revivir una grabación oscura. Ten en cuenta que cada pasada recodifica el video, así que limita las combinaciones a dos o tres. Si el video es largo, prueba antes el filtro sobre un fragmento corto creado con la herramienta de cortar video, para no esperar a procesarlo entero y descubrir que el efecto no te convence. La Nitidez funciona bien en grabaciones algo blandas, pero aplicarla en varias pasadas genera halos visibles alrededor de los bordes.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué filtros están disponibles?',
        a: 'Hay doce: Escala de Grises, Sepia, Desenfoque, Nitidez, Más brillo, Menos brillo, Alto Contraste, Bajo Contraste, Vintage, Negativo, Espejo y Viñeta. Todos se aplican al video completo con una intensidad predefinida, pensada para dar un resultado visible pero natural.',
      },
      {
        q: '¿Puedo aplicar varios filtros a la vez?',
        a: 'En cada proceso se aplica un filtro. Para combinarlos, descarga el video filtrado y vuelve a cargarlo en la herramienta para añadir el siguiente. Como cada pasada vuelve a codificar la imagen, es mejor no encadenar demasiados efectos sobre el mismo archivo.',
      },
      {
        q: '¿Se puede ajustar la intensidad del filtro?',
        a: 'No por ahora. Cada filtro usa un valor fijo: Más brillo y Menos brillo aplican un ajuste moderado de luminosidad, y Alto Contraste aumenta el contraste un 50 %. Si quieres un efecto más marcado, puedes aplicar el mismo filtro una segunda vez sobre el resultado.',
      },
      {
        q: '¿El filtro afecta al sonido del video?',
        a: 'No. Los filtros solo modifican la imagen; la pista de audio se copia tal cual al archivo final, sin recodificar ni alterar. El video conserva su sonido original, sincronizado con la imagen filtrada, y se descarga en MP4 con el prefijo "filtered_".',
      },
      {
        q: '¿Puedo aplicar el filtro solo a una parte del video?',
        a: 'La herramienta aplica el efecto a toda la duración del archivo. Para filtrar solo un tramo dentro de un video más largo necesitarás un editor con línea de tiempo; lo que sí puedes hacer con VidTweak es cortar primero el fragmento que te interesa y filtrar solo ese clip.',
      },
    ],
  },

  'video-to-mp3': {
    howItWorks: 'Cómo convertir un video a MP3 online',
    howItWorksContent:
      'La conversión de video a MP3 en VidTweak descarta la imagen y codifica únicamente el sonido con LAME, el codificador MP3 de referencia. Puedes elegir la tasa de bits, es decir, cuántos datos se dedican a cada segundo de audio: 128, 192, 256 o 320 kbps. La herramienta usa 192 kbps por defecto, un valor que ofrece muy buena calidad para música y voz con un tamaño razonable. La tasa elegida se mantiene constante a lo largo de todo el archivo, lo que facilita calcular cuánto ocupará: a 192 kbps, cada minuto de audio pesa unos 1,4 MB. El MP3 resultante conserva el nombre del video original con la extensión .mp3.',
    whyItMatters: 'Por qué pasar un video a MP3',
    whyItMattersContent:
      'El MP3 es el formato de audio más universal que existe: lo reproducen móviles, ordenadores, radios de coche, altavoces, relojes deportivos y cualquier aplicación de música. Convertir un video a MP3 te permite quedarte solo con lo que te interesa escuchar, en un archivo que ocupa una fracción del original. Una clase de una hora grabada en video puede superar el giga; su versión en MP3 a 128 kbps ronda los 58 MB. Así puedes guardar decenas de charlas, ensayos o sesiones en el móvil y escucharlas mientras conduces, haces deporte o vas en transporte público, con la pantalla apagada.',
    privacyTitle: 'Convierte video a MP3 sin subir tus archivos',
    privacyContent:
      'Muchas webs que convierten video a MP3 obligan a subir el archivo, esperar en una cola y descargar el resultado desde sus servidores, a menudo con límites de uso o esperas añadidas. VidTweak funciona de forma distinta: la conversión ocurre en tu propio navegador con FFmpeg en WebAssembly, por lo que tu video jamás se transmite. Esto importa cuando el contenido es tuyo y personal, como el ensayo de tu grupo de música, la grabación de una conferencia que diste o un mensaje en video de un familiar. Nadie más tiene acceso al archivo ni al MP3 generado, y no necesitas registrarte para usar la herramienta.',
    useCases: 'Casos prácticos para convertir video a MP3',
    useCasesContent:
      'Guardar en MP3 una conferencia o un webinar para escucharlo como si fuera un pódcast. Convertir el video de un ensayo o un concierto propio para compartir el audio con el resto del grupo. Pasar a MP3 una clase grabada para repasarla mientras haces deporte. Obtener una pieza musical de la que tienes los derechos para escucharla en la radio del coche. Convertir un mensaje en video en un audio ligero para enviarlo por correo a alguien con poca conexión. Preparar el audio de una entrevista en MP3 para subirlo a un servicio de transcripción automática.',
    tips: 'Consejos para elegir la tasa de bits del MP3',
    tipsContent:
      'Para voz, como clases, entrevistas o conferencias, 128 kbps es más que suficiente y genera los archivos más ligeros. Para música, 192 kbps ofrece una calidad que la mayoría de personas no distingue del original con auriculares normales. Las opciones de 256 y 320 kbps tienen sentido si la fuente es de alta calidad y vas a escuchar en un buen equipo de sonido. Recuerda, eso sí, que una tasa alta no recupera calidad perdida: si el audio del video ya venía muy comprimido, convertirlo a 320 kbps solo dará un archivo más grande sin mejorar el sonido. Si necesitas WAV o AAC en lugar de MP3, usa la herramienta de extraer audio.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Qué tasa de bits debo elegir?',
        a: 'Si es voz, 128 kbps; si es música para escuchar en el móvil, 192 kbps; si es música de alta calidad para un buen equipo, 256 o 320 kbps. A mayor tasa, mayor tamaño: a 320 kbps cada minuto ocupa unos 2,4 MB, frente a menos de 1 MB a 128 kbps.',
      },
      {
        q: '¿Convertir a 320 kbps mejora el sonido?',
        a: 'No. La tasa de bits limita la calidad máxima del MP3, pero no puede añadir lo que no estaba en el video. Si el audio original es de baja calidad o ya estaba comprimido, subir la tasa solo hará el archivo más pesado. Elige 320 kbps cuando la fuente lo justifique.',
      },
      {
        q: '¿Qué formatos de video puedo convertir a MP3?',
        a: 'Puedes cargar videos MP4, WebM, MOV, AVI y MKV. Mientras el archivo tenga una pista de audio, la herramienta la convertirá a MP3 sin importar el códec de origen, ya sea AAC, Opus, Vorbis u otro que FFmpeg sea capaz de leer.',
      },
      {
        q: '¿Cuánto tarda la conversión?',
        a: 'Depende de la duración y de la potencia de tu dispositivo, pero suele ser bastante rápida porque solo se procesa el sonido y no la imagen. La primera vez que usas la herramienta hay que descargar el motor FFmpeg, lo que añade unos segundos de espera inicial.',
      },
      {
        q: '¿Puedo convertir videos largos, como una clase de dos horas?',
        a: 'Sí, siempre que tu dispositivo tenga memoria suficiente, ya que el video completo se carga en el navegador. En ordenadores suele funcionar sin problemas; en móviles con poca memoria, los archivos muy grandes pueden fallar. En ese caso, corta el video en partes y conviértelas por separado.',
      },
    ],
  },
};

export default editorial;
