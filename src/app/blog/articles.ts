export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  /** `checklist` shows an empty box per item, for lists the reader ticks off. */
  | { type: "list"; items: string[]; ordered?: boolean; checklist?: boolean }
  | { type: "table"; headers: string[]; rows: string[][]; primaryColumns?: number };

export type Article = {
  slug: string;
  img: string;
  date: string;
  dateISO: string;
  readMinutes: number;
  cat: string;
  /** SEO focus terms for this post — used in meta keywords, JSON-LD and the visible tag pills. */
  keywords: string[];
  title: string;
  excerpt: string;
  body: ContentBlock[];
};

/** Newest first — the feed relies on this order. */
export const articles: Article[] = [
  {
    slug: "antes-de-cerrar-2026-tu-plan-de-marca-2027",
    img: "/brand/blog/cover-plan-de-marca-2027.jpg",
    date: "20 de diciembre de 2026",
    dateISO: "2026-12-20",
    readMinutes: 6,
    cat: "Estrategia de marca",
    keywords: ["plan de marca", "propósito de marca", "posicionamiento de marca", "mensajes clave", "calendario de contenido"],
    title: "Antes de cerrar 2026: lo que necesitás para crear tu plan de marca 2027",
    excerpt:
      "“Ya casi se acaba el año y siento que no hice nada por mi marca.” Así empezaba un post que publiqué hace unos días, y sé que es una sensación que **muchos emprendedores** cargan en estas fechas.",
    body: [
      {
        type: "p",
        text: "Diciembre tiene esa costumbre de ponernos frente al espejo. Entre los cierres de caja y las compras de última hora, aparece la sensación de que el año se nos fue apagando incendios y que la marca quedó para después. Si te sentís así, te quiero decir algo con cariño: **todavía estás a tiempo**, y no necesitás hacerlo todo esta semana.",
      },
      { type: "h2", text: "Tres cosas que todavía estás a tiempo de hacer" },
      {
        type: "p",
        text: "En aquel post propuse tres pasos pequeños, y hoy te los quiero contar con más calma porque son la base de todo lo que viene después.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Mirá tu marca. Antes de planificar nada, sentate un rato a ver tu marca como la ve un cliente que recién te descubre. Abrí tu Instagram junto a tu perfil de WhatsApp Business y preguntate si los dos parecen venir de la misma empresa. Muchas veces uno descubre que cada canal cuenta una historia distinta, y esa es información valiosísima para arrancar el año.",
          "Elegí una promesa. Si leíste el artículo anterior, ya sabés de qué te hablo. Una sola promesa, concreta y que puedas cumplir desde el primer día de enero. Esa frase va a ser tu brújula cada vez que tengas que decidir qué publicar o cómo atender a alguien.",
          "Juntá o creá tu identidad. Puede que ya tengas tu logo y tus colores regados en distintos archivos. Juntalos en un solo lugar, aunque sea una carpeta en tu computadora con el logo en sus versiones y los códigos de color. Si todavía no tenés identidad, este es buen momento para planificarla con calma, después de haber respondido para qué existe tu marca.",
        ],
      },
      {
        type: "quote",
        text: "Ninguno de estos pasos requiere presupuesto, solo un par de horas honestas frente a tu propio negocio.",
      },
      { type: "h2", text: "Tu plan de marca 2027 empieza por el propósito" },
      {
        type: "p",
        text: "Con esos tres pasos hechos, ya podés sentarte a armar tu plan. Y lo primero que va en ese plan es tu **propósito**, la respuesta a por qué existe tu marca. No hace falta escribir un manifiesto. Basta con una o dos líneas que te recuerden, en los meses difíciles, para qué te levantás a trabajar.",
      },
      { type: "h2", text: "Después, el lugar que querés ocupar" },
      {
        type: "p",
        text: "El **posicionamiento** es el lugar que tu marca quiere ocupar en la mente de tu cliente cuando piensa en lo que vendés. Un ejercicio que me funciona mucho es completar esta frase: cuando alguien necesite ______, quiero que piense en mi marca porque ______.",
      },
      {
        type: "p",
        text: "Volviendo a la pastelería del artículo anterior, podría quedar algo así: “cuando una familia necesite un pastel para celebrar en casa, quiero que piense en nosotros porque siempre llega a tiempo y sabe a hecho con cariño”. Esa frase la guardás para vos, y te sirve para decir que no a lo que te aleja de ese lugar, aunque parezca una buena oportunidad.",
      },
      { type: "h2", text: "Los mensajes que vas a repetir todo el año" },
      {
        type: "p",
        text: "Acá es donde muchas marcas se pierden, porque cada publicación dice algo distinto y al final nadie recuerda nada. Mi recomendación es que elijas pocos **mensajes clave**, entre tres y cinco, y que los repitas con distintas palabras durante todo 2027. Puede darte miedo aburrir a la gente, pero cuando vos ya te cansaste de decir algo, tu cliente apenas empieza a recordarlo.",
      },
      {
        type: "p",
        text: "Cada mensaje debería salir de tu promesa o de tu propósito. En la pastelería podrían ser “llegamos a tiempo a tu celebración” y “recetas de familia hechas en casa”. Con mensajes así de claros, cada post y cada respuesta por WhatsApp tienen de dónde agarrarse.",
      },
      {
        type: "p",
        text: "En Brand Lab uso una prueba muy sencilla antes de dar por bueno cualquier mensaje. Me pregunto si **se ve** como la marca dice que es, si **suena** como la marca dice que es y si **se vive** como la marca dice que es. Si alguna respuesta es no, el mensaje todavía necesita trabajo.",
      },
      { type: "h2", text: "Un calendario de contenido que te sostenga" },
      {
        type: "p",
        text: "El **calendario** es la parte que todos quieren hacer primero, y por eso lo dejé de último. Cuando ya tenés propósito, posicionamiento y mensajes, planificar contenido deja de ser una lucha diaria por saber qué publicar.",
      },
      {
        type: "p",
        text: "Mi sugerencia es que arranqués simple. Dividí el año en trimestres y asignale a cada uno un mensaje principal, tomando en cuenta las fechas importantes de tu negocio. Después bajá eso a una frecuencia que realmente puedas sostener.",
      },
      {
        type: "quote",
        text: "Prefiero mil veces una marca que publica dos veces por semana todo el año a una que publica todos los días en enero y desaparece en marzo.",
      },
      {
        type: "p",
        text: "Para que no se te escape nada, te dejo la lista que yo mismo revisaría antes de arrancar enero:",
      },
      {
        type: "list",
        checklist: true,
        items: [
          "Revisé cómo se ve mi marca en todos mis canales.",
          "Escribí por qué existe mi marca en una o dos líneas.",
          "Tengo claro a quién le quiero cambiar el día.",
          "Elegí una sola promesa que puedo cumplir siempre.",
          "Junté mi identidad visual en un solo lugar.",
          "Completé mi frase de posicionamiento.",
          "Definí entre tres y cinco mensajes clave.",
          "Asigné un mensaje principal a cada trimestre de 2027.",
          "Elegí una frecuencia de publicación que puedo sostener.",
        ],
      },
      { type: "h2", text: "Para cerrar el año con la cabeza tranquila" },
      {
        type: "p",
        text: "Si llegaste hasta acá sintiendo que no hiciste nada por tu marca en 2026, quiero que sepas que leer esto ya es un primer paso. Las marcas fuertes se construyen con **decisiones pequeñas tomadas con constancia**, y la primera puede ser tan sencilla como sentarte esta semana con una hoja en blanco y las preguntas de este artículo.",
      },
      {
        type: "p",
        text: "Yo voy a estar del otro lado, compartiendo ideas cada semana para que construyamos marcas que significan algo. Feliz cierre de año, y que 2027 te encuentre con una marca más clara.",
      },
      {
        type: "p",
        text: "Si querés seguir aprendiendo a construir marca, te espero en brandlabni.com.",
      },
    ],
  },
  {
    slug: "10-marcas-cambiaron-su-logo-en-2026-y-casi-ninguna-empezo-de-cero",
    img: "/brand/blog/cover-logos-2026.jpg",
    date: "11 de diciembre de 2026",
    dateISO: "2026-12-11",
    readMinutes: 7,
    cat: "Tendencias",
    keywords: ["rebranding", "rediseño de logo", "identidad de marca", "evolución de marca", "estrategia de marca"],
    title: "10 marcas cambiaron su logo en 2026 y casi ninguna empezó de cero",
    excerpt:
      "Cada vez que una marca grande cambia su logo, las redes se llenan de opiniones en cuestión de horas. Pasó este diciembre con Oreo, cuando se filtró su logo nuevo y medio internet salió a decir que ya no tenía personalidad. Yo también me quedo mirando esos antes y después, pero lo que más me interesa está detrás del diseño: **la decisión que alguien tomó en una sala de reuniones** mucho antes de que viéramos el resultado.",
    body: [
      {
        type: "p",
        text: "Este año armé un carrusel con 10 marcas que actualizaron su logo en 2026, y mientras investigaba cada caso me di cuenta de algo que quiero contarte con calma en este artículo. Casi ninguna empezó de cero. Todas sabían muy bien **qué tenían que conservar**.",
      },
      { type: "h2", text: "Cómo leo un rebrand desde Brand Lab" },
      {
        type: "p",
        text: "En mi proceso hay una regla que no negocio: antes de tocar un logo, hago un **diagnóstico**. Me pasa seguido que alguien me escribe diciendo “quiero un logo nuevo”, y cuando empezamos a conversar descubrimos que lo que le está fallando es otra cosa. A veces la marca no sabe qué promete, a veces el cliente la percibe distinto de como el dueño la imagina, y a veces el equipo ni siquiera sabe explicar qué la hace diferente.",
      },
      {
        type: "p",
        text: "Por eso me gusta pensar en el logo como **la punta del iceberg**. Es lo que todos ven y lo que todos opinan, pero debajo del agua está todo lo que la sostiene, empezando por su propósito y por la forma en que se vive todos los días. Cuando miro estos rebrands con ese lente, cada cambio de logo cuenta una historia de negocio, y eso es lo que te quiero mostrar.",
      },
      { type: "h2", text: "Volver al origen: Xbox, Lacoste y Billboard" },
      {
        type: "p",
        text: "El patrón que más se repitió en 2026 fue **el regreso a casa**. En abril, Xbox dejó atrás el logo en blanco y negro que usaba desde 2019 y volvió a una esfera verde brillante, con un efecto casi de vidrio, que recuerda a su primera consola de 2001. Durante años la marca se había vuelto sobria y corporativa, y con este cambio buscó recuperar la personalidad que tenía en sus inicios.",
      },
      {
        type: "p",
        text: "Lacoste hizo algo parecido ese mismo mes. Junto a Commission Studio cambió su tipografía por una serif hecha a medida, inspirada en sus propios archivos, y le devolvió al cocodrilo la lengua roja del dibujo original. Lo que más me gusta de este caso es el motivo: una encuesta de 2023 mostró que muchos consumidores no sabían que Lacoste es una marca francesa. Ahí había un **problema de percepción**, y la respuesta fue poner su origen en el centro de todo.",
      },
      {
        type: "p",
        text: "Billboard cerró el año renovando su logo por primera vez en más de una década, y lo hizo cuidando la idea que lo acompaña desde 1966: las letras redondas que evocan un disco de vinilo. La música ya casi no se escucha en vinilos, y aun así la marca entendió que esos círculos son parte de su memoria.",
      },
      {
        type: "p",
        text: "Los tres casos me confirman algo que repito mucho en mis charlas.",
      },
      {
        type: "quote",
        text: "Cuando una marca tiene historia, esa historia se convierte en un activo que la competencia no puede copiar, porque nadie más la vivió.",
      },
      { type: "h2", text: "Simplificar para la pantalla: Google, Oreo e Instagram" },
      {
        type: "p",
        text: "Otro grupo de marcas se fue por el camino de la **simplicidad**. Google redibujó su wordmark con su tipografía Google Sans Flex, con una G un poco más pequeña y letras minúsculas que ganaron presencia. Casi nadie lo notó cuando apareció en el buscador en mayo, y eso me parece lo más interesante. Su equipo de diseño lo explicó después como una forma de actualizar su identidad para la era de la inteligencia artificial sin perder la familiaridad en la que la gente confía.",
      },
      {
        type: "p",
        text: "Con Oreo pasó lo contrario, porque su cambio sí se notó. El logo que conocíamos desde 2001, inclinado y con relieve, ahora se para derecho y se ve más plano. Mondelez lo prepara como parte de un relanzamiento global para 2027 que incluye empaques nuevos y más tamaños de producto, así que el logo es apenas la primera pieza visible de una estrategia mucho más grande.",
      },
      {
        type: "p",
        text: "Instagram también hizo su primer cambio de identidad en diez años. Redibujó su escritura en un trazo más firme y sencillo, y dejó el degradado como un acento de luz en lugar de llenarlo todo con color.",
      },
      {
        type: "p",
        text: "Si te fijás, las tres marcas viven hoy en pantallas pequeñas, en el ícono de una app o en la esquina de un empaque que ves de pasada en el súper. Ahí un logo claro se reconoce más rápido, y en un mundo con tanta información compitiendo por tu atención, esa **claridad** termina siendo una ventaja.",
      },
      { type: "h2", text: "Crecer hasta necesitar una voz propia: Threads, Tinder, Apple Music y KFC" },
      {
        type: "p",
        text: "Hay marcas que cambian su logo porque crecieron y la identidad que tenían ya les quedaba chica. Threads nació muy pegada a Instagram, con su misma tipografía, y en mayo estrenó un logo más grueso e itálico junto a Studio Nari. Su propio equipo contó que la identidad anterior se sentía heredada, y una marca que ya tiene su propia comunidad necesita que la reconozcan por lo que es.",
      },
      {
        type: "p",
        text: "Tinder hizo en julio su primer gran rebrand en casi una década, con el estudio Porto Rocha. El logo pasó a mayúsculas y la llama quedó más definida, pero el cambio más profundo estuvo en **cómo habla**. Ahora se expresa como una columnista de citas cálida e ingeniosa, y ese tono se nota en todo lo que publica.",
      },
      {
        type: "p",
        text: "Apple Music, por su parte, lanzó en octubre su primer rebrand desde 2015, y lo llevó hasta el sonido con una nueva firma sonora creada junto al productor Fred again... Me parece un recordatorio precioso de que una marca también se escucha.",
      },
      {
        type: "p",
        text: "Y KFC rediseñó en junio su identidad global alrededor del bucket, con un Coronel Sanders más cercano. La agencia JKR lo planteó como una manera de sacarle más valor a lo que la marca ya tenía. Cuando la gente ya reconoce un símbolo tuyo, lo inteligente es ponerlo a trabajar.",
      },
      { type: "h2", text: "Lo que estos casos le enseñan a tu marca" },
      {
        type: "p",
        text: "En Brand Lab trabajo con un principio que llamo **Adaptación**. La esencia de una marca, su propósito y sus valores se quedan, y lo que evoluciona es la forma en que se expresa según el momento que le toca vivir. Cuando releo estos diez casos, veo ese principio funcionando en marcas que valen miles de millones, y también lo veo aplicable a la panadería de la esquina o al despacho que está empezando.",
      },
      {
        type: "p",
        text: "Lo que tienen en común Xbox, Lacoste, Google o Oreo es que **antes de cambiar sabían quiénes eran**. Por eso pudieron decidir con calma qué tocar y qué cuidar. Pensalo con tu propia marca. Si cambiaras de logo cada vez que ves una tendencia en redes, en cada cambio perderías un poco de lo que tus clientes ya aprendieron a reconocer.",
      },
      {
        type: "quote",
        text: "Un logo puede cambiar, pero lo que una marca significa es lo que permanece.",
      },
      {
        type: "p",
        text: "Si sentís que tu marca necesita una actualización, te invito a empezar por la parte de abajo del iceberg, y de eso justamente te hablo en el próximo artículo, donde volvemos al principio.",
      },
    ],
  },
  {
    slug: "volvamos-al-principio-antes-del-logo-el-proposito",
    img: "/brand/blog/cover-antes-del-logo.jpg",
    date: "3 de diciembre de 2026",
    dateISO: "2026-12-03",
    readMinutes: 8,
    cat: "Estrategia de marca",
    keywords: ["propósito de marca", "branding para emprendedores", "promesa de marca", "cliente ideal", "estrategia de marca"],
    title: "Volvamos al principio: antes del logo, el propósito",
    excerpt:
      "Si estás por empezar un negocio, seguro ya tenés en la cabeza cómo querés que se vea tu logo. Es normal, a todos nos emociona esa parte. Antes de llamar al diseñador, te pido que me acompañés un ratito a **lo que no se ve**, que es justamente lo que hace que una marca dure. Volvamos al principio.",
    body: [
      { type: "h2", text: "La tentación de empezar por lo que se ve" },
      {
        type: "p",
        text: "Cuando alguien arranca un negocio, lo primero que quiere tener es el logo. Lo entiendo perfectamente, porque el logo es lo que se puede enseñar, lo que se pone en el rótulo y en la foto de perfil de Instagram. Es la parte de la marca que se siente real.",
      },
      {
        type: "p",
        text: "El problema aparece unos meses después. El logo está lindo, pero la gente no termina de entender qué hace la empresa o por qué debería elegirla a ella en lugar de a la de la par. Y entonces llega la tentación de cambiarlo, como si el problema estuviera en los colores.",
      },
      {
        type: "p",
        text: "Cuando eso pasa, la pregunta que hace falta casi nunca es cómo se ve tu marca. Por eso en Brand Lab no diseño nada hasta que el cliente y yo podemos responder **tres preguntas** muy sencillas de decir y muy difíciles de contestar con honestidad. Te las quiero desarrollar una por una, con ejemplos y con algunas pistas para que sepás cuándo tu respuesta está lista.",
      },
      { type: "h2", text: "¿Por qué existe tu marca?" },
      {
        type: "p",
        text: "Si le hacés esta pregunta a un dueño de negocio, lo primero que suele salir es lo que vende, algo como “existimos para vender repuestos” o “para dar asesoría contable”. Y está bien, porque eso es lo que hacen, pero **el porqué** está un poco más adentro.",
      },
      {
        type: "p",
        text: "Te pongo un ejemplo. Imaginá una pastelería casera que vende pasteles para cumpleaños. Si le preguntás por qué existe, lo fácil es decir que para vender pasteles. Pero si la dueña se queda pensando un rato, quizás te cuente que empezó horneando con la receta de su abuela porque en su casa cada celebración giraba alrededor de la mesa. Ahí ya aparece algo distinto, una marca que existe para que las familias celebren como en casa. Ese porqué cambia la forma en que atiende a cada cliente y hasta las fotos que publica.",
      },
      {
        type: "p",
        text: "Yo mismo tuve que hacerme esta pregunta antes de lanzar Brand Lab. Llevaba más de 16 años dentro de empresas viendo negocios que invertían en publicidad sin tener clara la dirección de su marca, y entendí que mi porqué estaba ahí, en ayudar a que las marcas dejen de competir solo por precio y empiecen a ser elegidas por lo que significan.",
      },
      {
        type: "p",
        text: "Si no sabés por dónde empezar, completá esta frase sin pensarlo demasiado: mi marca existe para... y después leé lo que escribiste en voz alta. Si suena a lo que vendés, seguí escarbando.",
      },
      {
        type: "p",
        text: "Esto que parece filosofía tiene efectos muy concretos en el negocio. Kantar analizó durante doce años, de 2006 a 2018, el valor de las marcas de su ranking BrandZ, y encontró que las marcas con un **propósito fuerte** hicieron crecer su valor un 175 %, más del doble que las marcas con un propósito débil. Cuando una marca sabe para qué existe, toma mejores decisiones y la gente lo nota.",
      },
      {
        type: "p",
        text: "Tu respuesta está lista cuando se entiende sin explicación y te sirve para decidir algo difícil. Si le cambiás el nombre de tu negocio por el de la competencia y la frase sigue funcionando, todavía es demasiado genérica.",
      },
      { type: "h2", text: "¿A quién le querés cambiar el día?" },
      {
        type: "p",
        text: "Esta pregunta me encanta porque obliga a ponerle cara al cliente. Cuando un negocio dice que su público es “todo el mundo”, en realidad está diciendo que todavía no sabe a quién le habla, y una marca que le habla a todos termina sin que nadie la sienta propia.",
      },
      {
        type: "p",
        text: "Volvamos a la pastelería. Su cliente podría ser una mamá que trabaja todo el día y quiere que el cumpleaños de su hija salga bien sin tener que hornear ella. Esa mamá tiene un miedo muy concreto, que el pastel no llegue a tiempo o que no alcance para todos. Si la marca entiende eso, ya sabe qué contar en sus redes y qué prometer en cada pedido.",
      },
      {
        type: "p",
        text: "Por eso hablo de **cambiarle el día a alguien**. Pensá en una persona concreta, con nombre y con una rutina, y preguntate qué parte de su día se vuelve más fácil o más bonita gracias a vos. Cuando lo tenés claro, cada decisión de marca se vuelve más sencilla, desde el tono con el que escribís hasta el lugar donde aparecés.",
      },
      {
        type: "p",
        text: "Un error muy común es describir al cliente solo con datos, como “mujeres de 25 a 45 años de Managua”. Esa información sirve para pautar en redes, pero no te dice nada de cómo vive esa persona. Lo que de verdad te ayuda a construir marca es entender qué le preocupa y qué la haría sentir aliviada.",
      },
      {
        type: "p",
        text: "Un ejercicio que te recomiendo es conversar con tres o cuatro de tus mejores clientes y preguntarles por qué te eligieron la primera vez y por qué volvieron. Escuchá las palabras exactas que usan. Muchas veces ahí aparece algo que vos ni siquiera habías notado de tu propio negocio, y que termina siendo lo más valioso que tenés.",
      },
      {
        type: "p",
        text: "Tu respuesta está lista cuando podés describir a esa persona como si fuera alguien que conocés de verdad, y cuando sabés qué cambia en su día después de comprarte.",
      },
      { type: "h2", text: "¿Qué promesa cumplís siempre?" },
      {
        type: "p",
        text: "La tercera pregunta es la que más cuesta, porque habla de compromiso. Una **promesa de marca** es eso que tu cliente puede esperar de vos todas las veces, aunque sea un lunes complicado y aunque ese día te falte gente.",
      },
      {
        type: "p",
        text: "Para la pastelería, la promesa podría ser algo tan concreto como “tu pastel llega a tiempo y alcanza para todos”. Parece sencillo, y justamente por eso funciona, porque es algo que la mamá del ejemplo puede comprobar en su propia fiesta. Cuando lo cumplís una y otra vez, ella empieza a recomendarte sin que se lo pidas, y ahí tu marca empieza a crecer de verdad.",
      },
      {
        type: "p",
        text: "Yo lo viví como cliente antes de vivirlo como brander. Hay marcas que llevo conectadas a momentos muy míos porque cumplieron lo que prometieron justo cuando las necesitaba, y por eso las recomiendo con gusto. Eso es lo que quiero que tu cliente sienta con tu marca.",
      },
      {
        type: "p",
        text: "Mi consejo es que escribás una sola promesa y que sea algo que puedas cumplir hoy, con lo que tenés.",
      },
      {
        type: "quote",
        text: "Prometer de más es la forma más rápida de perder la confianza que tanto cuesta ganar.",
      },
      {
        type: "p",
        text: "La **confianza** vale mucho más de lo que parece. En su estudio In Brands We Trust? de 2019, con 16.000 personas en ocho países, Edelman encontró que solo el 34 % confía en la mayoría de las marcas que compra. También encontró que quienes sí confían en una marca tienen más del doble de probabilidad de comprar sus productos nuevos, un 53 % frente a un 25 %. Cada promesa cumplida va sumando a esa confianza, y cada promesa rota la resta.",
      },
      {
        type: "p",
        text: "Para probar tu promesa, hacete dos preguntas. La primera es si tu cliente la puede comprobar con sus propios ojos, porque “calidad” o “excelencia” suenan bien pero nadie las puede medir en su experiencia. La segunda es si la cumplís hoy, en un día normal, sin depender de que todo salga perfecto.",
      },
      {
        type: "p",
        text: "Tu promesa está lista cuando responde a esas dos preguntas con un sí, y cuando tu equipo la puede repetir sin leerla.",
      },
      { type: "h2", text: "Cuando ya tenés las respuestas" },
      {
        type: "p",
        text: "Te propongo un ejercicio para esta semana. Buscá una hora tranquila, sin el celular cerca, y llená esta tabla con tus propias palabras, como si se lo estuvieras contando a un amigo en una cena. No busqués frases bonitas. Lo importante es que lo que escribás sea verdad y que lo puedas sostener en el tiempo.",
      },
      {
        type: "table",
        headers: ["Pregunta", "Tu respuesta", "Cómo probarla"],
        rows: [
          [
            "¿Por qué existe tu marca?",
            "",
            "Cambiá tu nombre por el de tu competencia. Si la frase sigue funcionando, seguí escarbando.",
          ],
          [
            "¿A quién le querés cambiar el día?",
            "",
            "Describí a esa persona con nombre y rutina, y escribí qué cambia en su día después de comprarte.",
          ],
          [
            "¿Qué promesa cumplís siempre?",
            "",
            "Tu cliente la puede comprobar y vos la cumplís en un día normal.",
          ],
        ],
      },
      {
        type: "p",
        text: "Cuando terminés, hacete una última pregunta que uso mucho con mis clientes: si tu negocio cerrara mañana, ¿qué extrañarían tus clientes que no encontrarían en otro lado? Si tu respuesta a esa pregunta se parece a lo que escribiste en la tabla, vas por muy buen camino.",
      },
      {
        type: "p",
        text: "Con esas respuestas en la mano, **el logo deja de ser una adivinanza**. El diseñador sabe qué tiene que transmitir, y vos tenés claro qué contar cada vez que hablás de tu negocio. Ahí sí vale la pena invertir en cómo se ve tu marca, porque ya sabés qué tiene que decir.",
      },
      {
        type: "p",
        text: "Y como estamos a pocos días de cerrar el año, en el próximo artículo te cuento cómo convertir estas respuestas en tu plan de marca para 2027.",
      },
    ],
  },
  {
    slug: "vender-hoy-o-construir-marca-se-pueden-hacer-las-dos",
    img: "/brand/blog/cover-vender-y-construir.jpg",
    date: "27 de noviembre de 2026",
    dateISO: "2026-11-27",
    readMinutes: 6,
    cat: "Estrategia de marca",
    keywords: ["branding para pymes", "construcción de marca", "estrategia de marca", "activación de ventas", "poder de precio"],
    title: "Vender hoy o construir marca: por cierto, se pueden hacer las dos",
    excerpt:
      "Si tenés una pyme, seguramente te dijeron que primero hay que vender y que la marca puede esperar. La evidencia dice que las marcas que crecen **hacen las dos cosas al mismo tiempo**, y en este artículo te explico por qué.",
    body: [
      {
        type: "p",
        text: "Cada semana converso con dueños de negocio que viven con esa sensación de tener que escoger. Pagar la planilla o invertir en su identidad. Lanzar otra promoción o trabajar en lo que los hace distintos. Es una tensión real, y nace de algo muy humano: la necesidad de resultados que se puedan ver hoy.",
      },
      {
        type: "p",
        text: "Lo que quiero mostrarte es que esa elección es, en buena parte, un falso dilema. Te comparto cuatro decisiones que parecen opuestas y que en realidad caminan juntas.",
      },
      { type: "h2", text: "Por qué sentimos que hay que elegir" },
      {
        type: "p",
        text: "Sentimos que hay que elegir porque las ventas se miden en días y la marca se mide en años. Cuando el flujo de caja aprieta, lo urgente le gana casi siempre a lo importante.",
      },
      {
        type: "p",
        text: "Esto no le pasa solo a las pymes. En junio de 2026, Gartner reportó que el 84% de las empresas está atrapada en lo que llama un “**brand doom loop**”: invierten poco en medir su marca, no confían en los resultados y por eso reciben todavía menos presupuesto. El estudio encuestó a 426 líderes de marketing.",
      },
      {
        type: "p",
        text: "El mismo informe encontró que las empresas con una **estrategia de marca** sólida tienen el doble de probabilidades de superar sus metas de crecimiento. La marca, cuando se gestiona con intención, termina empujando las ventas.",
      },
      { type: "h2", text: "Dilema 1: vender este mes y construir marca para los próximos diez años" },
      {
        type: "p",
        text: "La investigación más citada sobre este tema recomienda hacer las dos cosas en una proporción cercana a 60:40. Viene de The Long and the Short of It, el estudio que Les Binet y Peter Field publicaron en 2013 con el IPA, basado en su base de datos de casos de efectividad publicitaria.",
      },
      {
        type: "p",
        text: "El estudio encontró que el mejor resultado aparecía al dividir el esfuerzo en 60% **construcción de marca** y 40% **activación de ventas**. La actualización de 2018 lo ubicó en 62:38, casi igual. La conclusión de los autores fue que la clave está en el balance entre corto y largo plazo.",
      },
      {
        type: "p",
        text: "Para una pyme esto se traduce en algo sencillo. Cada venta que hacés también deja una impresión en tu cliente. Si esa impresión es coherente con lo que querés significar, hoy vendés y mañana te recuerdan.",
      },
      {
        type: "quote",
        text: "La cifra exacta importa menos que la idea: ninguna promoción debería salir sin que también diga algo de quién sos.",
      },
      { type: "h2", text: "Dilema 2: ser un negocio pequeño y verte profesional" },
      {
        type: "p",
        text: "Verse profesional depende mucho menos del tamaño de tu empresa que del cuidado que ponés en cada **punto de contacto**. Tu cliente forma su percepción de calidad con lo que toca y escucha de vos.",
      },
      {
        type: "p",
        text: "Pensá en tu WhatsApp de atención, en el empaque que llega a la casa de tu cliente, en cómo respondés un reclamo o en la primera impresión de tu perfil de Instagram. Ninguno de esos momentos necesita un presupuesto de multinacional. Necesitan **coherencia**, que todos digan lo mismo de vos.",
      },
      {
        type: "p",
        text: "Una marca pequeña tiene incluso una ventaja: puede estar más cerca de su gente y cuidar cada detalle con nombre y apellido. Esa cercanía, bien gestionada, se convierte en profesionalismo.",
      },
      { type: "h2", text: "Dilema 3: usar IA y que tu marca se sienta humana" },
      {
        type: "p",
        text: "La IA puede ahorrarte horas, y aun así la gente sigue confiando en lo que siente auténtico. Getty Images reportó en su investigación VisualGPS que el 98% de los consumidores considera que las imágenes y videos auténticos son clave para generar confianza.",
      },
      {
        type: "p",
        text: "Gartner fue más allá con una predicción publicada a finales de 2023: para 2027, una de cada cinco marcas usará la ausencia de IA en su negocio como un punto de diferenciación. Lo humano se está volviendo un **atributo de marca**.",
      },
      {
        type: "p",
        text: "La salida es usar la IA en las tareas y cuidar con tus propias manos lo que te define: tu voz, tus historias, tus fotos reales y la forma en que tratás a las personas. La herramienta te da tiempo, y ese tiempo es para estar más cerca de tu gente.",
      },
      { type: "h2", text: "Dilema 4: cobrar lo justo y dejar de competir solo por precio" },
      {
        type: "p",
        text: "Cobrar lo justo se vuelve mucho más fácil cuando tu cliente entiende qué te hace distinto. Kantar explicó en julio de 2026 que las marcas con alto **poder de precio** pueden cobrar hasta el doble que las de bajo poder de precio, y que la **diferenciación** es el factor que más lo impulsa.",
      },
      {
        type: "p",
        text: "Cuando un negocio compite solo por precio, siempre va a aparecer alguien más barato. Cuando tiene una razón clara para ser elegido, el precio deja de ser el único argumento de la conversación.",
      },
      {
        type: "p",
        text: "El camino empieza por trabajar en lo que te hace único y comunicarlo con constancia. Así tu precio va ganando sentido en la mente de quien te compra, y los ajustes llegan de forma natural.",
      },
      { type: "h2", text: "Cómo empezar a hacer las dos esta semana" },
      {
        type: "p",
        text: "No necesitás un gran presupuesto para empezar. Estos pasos te ayudan a vender hoy mientras construís tu marca:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Escribí en una frase por qué te eligen. Preguntale a tres clientes recientes y anotá las palabras que repiten.",
          "Revisá tus puntos de contacto. WhatsApp, empaque, redes y atención deberían sonar y verse como la misma marca.",
          "Dale identidad a cada promoción. Que tu próxima oferta también cuente algo de tu propósito o de tu historia.",
          "Usá la IA para lo operativo. Guardá tu voz, tus fotos reales y tus historias para lo que te representa.",
          "Definí tu diferencia antes de bajar precios. Si un cliente compara solo por precio, preguntate qué no le estás contando.",
        ],
      },
      { type: "h2", text: "Por cierto, se pueden hacer las dos" },
      {
        type: "p",
        text: "**Construir marca** es la forma en que tus ventas de hoy se convierten en la confianza de mañana. Cada decisión que tomás con intención suma a esa historia que tus clientes van a recordar.",
      },
      {
        type: "p",
        text: "En Brand Lab acompañamos a pymes y emprendedores a encontrar ese equilibrio, con estrategia y con el corazón puesto en las personas. Si querés que tu marca venda hoy y crezca mañana, agendá tu sesión en brandlabni.com.",
      },
      {
        type: "p",
        text: "Y contame, ¿cuál de estos cuatro dilemas es el que más vivís en tu negocio?",
      },
    ],
  },
  {
    slug: "las-marcas-con-las-que-sonas-trabajar-si-llegan",
    img: "/brand/blog/cover-las-marcas-si-llegan.jpg",
    date: "18 de noviembre de 2026",
    dateISO: "2026-11-18",
    readMinutes: 5,
    cat: "Vivencias de marca",
    keywords: ["marca personal", "emprendimiento", "construcción de marca", "boca a boca", "Brand Lab"],
    title: "Al final, las marcas con las que soñás trabajar sí llegan",
    excerpt:
      "Un día me hice una pregunta que me cambió el rumbo: si llevo años usando mi talento para vender marcas que no son mías, **¿por qué no hago lo mismo con la mía?**",
    body: [
      {
        type: "p",
        text: "Así empezó Brand Lab. Hoy te quiero contar lo que viví para lanzarlo, porque sé que muchos emprendedores están justo en ese punto en el que la idea es grande, las dudas también, y todavía nadie ha dicho que sí.",
      },
      { type: "h2", text: "Primero tu marca personal, porque la confianza se transfiere" },
      {
        type: "p",
        text: "Antes de que Brand Lab tuviera nombre, ya había personas que me conocían por mi trabajo. Años vendiendo marcas de otros y clientes que vieron cómo me tomaba en serio cada proyecto que me confiaban. Cuando lancé el mío, esa historia viajó conmigo.",
      },
      { type: "p", text: "Quiero que tengás esto muy presente si estás por emprender:" },
      { type: "quote", text: "La gente confía primero en personas y después en logotipos." },
      {
        type: "p",
        text: "Tu marca comercial nace sin historial ni casos de éxito, así que la confianza inicial la pone tu nombre. Por eso te recomiendo trabajar tu **marca personal** antes, o al menos al mismo tiempo. Mostrá lo que sabés hacer y contá cómo pensás, porque el día que toqués una puerta con tu proyecto, lo primero que van a evaluar es si pueden creerte.",
      },
      { type: "h2", text: "La constancia: más de 10 puertas y respuestas que nunca llegaron" },
      {
        type: "p",
        text: "Esta es la parte con la que más me identifico, y creo que muchos emprendedores se van a ver reflejados aquí.",
      },
      {
        type: "p",
        text: "Toqué la puerta de más de 10 grandes empresas. A algunas ni siquiera llegué a que me leyeran el correo, otras vieron el chat y nunca respondieron, y hubo quienes me dijeron \"lo revisamos y te respondemos\", una respuesta que todavía estoy esperando.",
      },
      {
        type: "p",
        text: "Te confieso que cada silencio pesa. Uno empieza a preguntarse si la idea es tan buena como creía o si llegó en el momento equivocado. Con el tiempo entendí que un silencio solo significa que esa puerta, ese día, no se abrió. La **constancia** consiste en seguir tocando con la misma convicción del primer correo, ajustando lo que haya que ajustar, sin dejar que el miedo decida por vos.",
      },
      { type: "h2", text: "Dos marcas que significan algo en mi vida" },
      {
        type: "p",
        text: "En medio de todo eso, había dos marcas en las que nunca perdí la fe, porque las llevo conectadas a momentos muy míos.",
      },
      {
        type: "p",
        text: "**Fuente Pura** me acompañó en mi proceso de cambio físico, en esos días en los que la disciplina se construye a sorbos y a base de constancia. **BAC** estuvo presente cuando adquirí mi carro, un logro que para mí tiene mucho significado. Cada una cumplió su propósito en mi vida y fue fiel a ese propósito, y por eso las admiro desde hace años.",
      },
      {
        type: "p",
        text: "Cuando pensaba con quién quería empezar Brand Lab, siempre volvía a ellas. Quería trabajar con marcas que yo mismo pudiera recomendar desde mi propia experiencia.",
      },
      { type: "h2", text: "Cómo llegó el sí" },
      {
        type: "p",
        text: "Con BAC y con Fuente Pura fue literalmente una venta. No tenía un solo contacto dentro de ninguna de las dos, así que empecé a investigar en LinkedIn y en Google quiénes eran las personas a las que les podía presentar mi propuesta. En esos días me sentía como Will Smith en En busca de la felicidad, tocando puertas con más fe que certezas, y cuando por fin di con los números y los correos, dije eureka.",
      },
      {
        type: "p",
        text: "Empecé a enviar correos y la ansiedad me mataba cada vez que pasaban los días sin respuesta. Hasta que un día llegó: \"Queremos escucharte, nos parece interesante tu propuesta, tengamos una reunión\". Yo no lo podía creer y pensé: ¿en serio?, ¿cómo así?",
      },
      {
        type: "p",
        text: "Tuvimos esas sesiones y ahí defendí mi tesis y mi metodología. Después llegó ese momento que nunca voy a olvidar, cuando me dijeron \"sí, ahí estaremos\". Una lágrima rodó por mi mejilla, porque en ese sí estaban todos los correos sin respuesta y todas las veces que decidí no rendirme.",
      },
      { type: "h2", text: "Las marcas que crecen son las que significan algo" },
      {
        type: "p",
        text: "Esa experiencia me confirmó una teoría que vengo sosteniendo hace tiempo: las marcas que crecen son las que logran tener un significado en nuestra vida. Cuando una marca cumple lo que promete en un momento importante para nosotros, la recomendamos sin que nadie nos lo pida. Somos personas comunes contando nuestra vivencia y nuestra satisfacción, y ese **boca a boca** termina pesando más que muchos anuncios.",
      },
      {
        type: "p",
        text: "Los datos lo respaldan. En su estudio global de confianza en la publicidad de 2015, Nielsen encontró que el 83 % de las personas confía total o parcialmente en las recomendaciones de amigos y familiares. Por eso insisto tanto en que **construir marca es construir significado**, porque eso es lo que convierte a un cliente satisfecho en alguien que habla bien de vos.",
      },
      { type: "h2", text: "Atrevete: creí, lo vendí y dijeron que sí" },
      {
        type: "p",
        text: "Vuelvo a aquella pregunta que me cambió el rumbo: si hoy uso mi talento para vender marcas que no son mías, ¿por qué no hago lo mismo con la mía?",
      },
      {
        type: "p",
        text: "Así que me atreví, y hoy BAC y Fuente Pura son parte del inicio de esta gran marca, algo que me llena de gratitud cada vez que lo pienso.",
      },
      {
        type: "p",
        text: "Si estás en ese punto en el que nadie responde todavía, te lo digo desde mi experiencia: confiá en tu proyecto y retate a venderlo con el mismo convencimiento que pondrías en el de cualquier cliente. Vamos, sí se puede, hacelo y atrevete, porque al final las marcas con las que soñás trabajar sí llegan.",
      },
      {
        type: "p",
        text: "Si querés construir una marca con significado, te espero en brandlabni.com.",
      },
    ],
  },
  {
    slug: "deja-de-abrir-locales-construye-marcas",
    img: "/brand/blog/cover-balde-roto.jpg",
    date: "23 de octubre de 2026",
    dateISO: "2026-10-23",
    readMinutes: 10,
    cat: "Estrategia de marca",
    keywords: ["branding", "marketing", "estrategia de marca", "posicionamiento de marca", "valor de marca"],
    title: "Deja de abrir locales: construye marcas",
    excerpt:
      "Vender mucho y no dejar huella es gasolina sin motor. Con los casos de Bed Bath & Beyond, JCPenney, Wish y Quibi, por qué invertir en **branding** antes que en publicidad separa un negocio que factura de una marca que la gente recuerda.",
    body: [
      { type: "h2", text: "El negocio que vende y que nadie recuerda" },
      {
        type: "p",
        text: "Seguro conoces uno. Tiene buen local, buena ubicación, anuncios en Instagram todas las semanas y promociones cada quincena. Le entra gente, le entra dinero, y aun así, si mañana cierra, nadie lo extrañaría. Sus clientes se irían al de la esquina en cuanto vieran un precio más bajo, porque nunca tuvieron una razón distinta para quedarse.",
      },
      {
        type: "p",
        text: "Ese negocio está haciendo **marketing** antes de **branding**. Invierte en que lo vean antes de decidir quién es, y por eso cada córdoba que pone en publicidad se consume en una venta que no deja huella. Es como llenar de agua un balde roto: mientras sigues echando parece que funciona, y el día que paras te das cuenta de que nunca guardaste nada.",
      },
      {
        type: "p",
        text: "En este artículo quiero mostrarte, con datos y con casos de marcas enormes, por qué tantas empresas están quemando su dinero de esta forma. Y sobre todo quiero invitarte a algo que repito en Brand Lab cada vez que puedo: **deja de abrir locales y empieza a construir marcas**.",
      },
      { type: "h2", text: "Gasolina sin motor" },
      {
        type: "p",
        text: "Del diente al labio: el branding decide quién eres, qué prometes y por qué alguien debería elegirte a ti y a nadie más. El marketing se encarga de llevar esa promesa al mercado. Cuando inviertes el orden y empiezas por la publicidad, lo que haces es echar gasolina a un carro que todavía no tiene motor.",
      },
      { type: "quote", text: "La gasolina se gasta igual, solo que el carro no avanza." },
      {
        type: "p",
        text: "En la práctica se nota rápido. La empresa habla de descuentos porque no tiene otra cosa que decir. Cambia de logo, de tono y de mensaje cada pocos meses porque nunca definió una **identidad de marca** que proteger. Mide todo por los likes y las ventas de la semana, y cuando las ventas bajan, la única respuesta que conoce es invertir más en anuncios o bajar otra vez el precio.",
      },
      {
        type: "p",
        text: "Al Ries y Jack Trout describieron el **posicionamiento** como el lugar que una marca ocupa en la mente de las personas, y los profesores de Kellogg insisten en que ese lugar se gana con coherencia a lo largo del tiempo. La publicidad ayuda a que ese lugar crezca cuando ya existe. Cuando todavía no existe, solo hace más visible que no hay nada detrás.",
      },
      { type: "h2", text: "Lo que dicen los números" },
      {
        type: "p",
        text: "Las investigaciones más serias de la industria llevan años mostrando que las empresas que construyen marca ganan más y aguantan mejor que las que solo empujan ventas.",
      },
      {
        type: "table",
        headers: ["Estudio", "Qué encontró"],
        rows: [
          [
            "Binet y Field, The Long and the Short of It (IPA)",
            "Tras analizar 996 campañas entre 1980 y 2010, el mejor equilibrio ronda 60% del presupuesto en construcción de marca y 40% en activación de ventas. Las campañas emocionales fueron casi el doble de propensas a generar el mayor crecimiento de utilidades.",
          ],
          [
            "Kantar BrandZ",
            "Las marcas con alto valor de marca superaron en rendimiento bursátil al S&P 500 por 88% y al índice MSCI World por 251%, con más poder de precio y recuperación más rápida tras la crisis financiera y el COVID-19.",
          ],
          [
            "Edelman Trust Barometer, informe especial de marcas (2019)",
            "El 81% dijo que la confianza en una marca es decisiva para comprar. Quienes confían son más del doble de propensos a mantenerse leales (62% frente a 29%) y a recomendarla (51% frente a 24%).",
          ],
        ],
      },
      {
        type: "p",
        text: "Léelo con calma, porque el mensaje es claro. La venta rápida funciona, y nadie dice que debas abandonarla. El problema aparece cuando es lo único que haces, porque el efecto de una promoción se apaga en cuanto termina, mientras que la **confianza de marca** y la preferencia se acumulan año tras año.",
      },
      { type: "h2", text: "Cuatro gigantes que se escudaron en la publicidad" },
      {
        type: "p",
        text: "Si crees que esto solo le pasa al negocio pequeño del barrio, mira lo que les ocurrió a empresas con presupuestos millonarios.",
      },
      {
        type: "p",
        text: "**Bed Bath & Beyond: el cupón que se comió la marca.** Durante años, sus clientes en Estados Unidos recibieron por correo el famoso cupón de 20% de descuento. Su propia directora financiera lo llamó \"uno de los mejores cupones de la historia del retail\". El problema es que la gente aprendió a no comprar nunca sin él. Cuando la empresa intentó restarle prioridad, la misma ejecutiva reconoció que eso pudo haber debilitado las ventas, y en abril de 2023 Bed Bath & Beyond se declaró en bancarrota (ABC17 / Stacker). Su relación con el cliente dependía de un papel con descuento, y el día que el papel perdió fuerza, no quedaba nada que lo sostuviera.",
      },
      {
        type: "p",
        text: "**JCPenney: clientes entrenados para esperar la oferta.** En 2012, JCPenney intentó cambiar de golpe: eliminó los cupones y las rebajas constantes para ofrecer precios \"justos\" todos los días. El cliente, acostumbrado por décadas a cazar descuentos, se fue. Las ventas cayeron 24.8% y la empresa perdió 985 millones de dólares ese año, su peor facturación desde 1987 (JCK). Su entonces CEO, Ron Johnson, admitió el error y la empresa volvió a las promociones. La lección es incómoda: cuando por años enseñaste a tu cliente que tu único valor es el descuento, cambiar esa idea cuesta muchísimo.",
      },
      {
        type: "p",
        text: "**Wish: de 14,000 millones a 173 millones.** Wish llegó a valer 14,000 millones de dólares en su salida a bolsa de 2020, impulsada por una inversión agresiva en anuncios en Facebook e Instagram y por productos baratos con envíos largos. Sus reportes financieros mostraban pérdidas constantes, en parte por ese gasto en marketing (TechCrunch). En 2024 fue vendida a Qoo10 por 173 millones, un precio 99% por debajo de su punto máximo (NBC Chicago / CNBC). Cuando llegaron Temu y Shein con precios igual de bajos y más publicidad, Wish no tenía una razón distinta para que la gente se quedara (Retail TouchPoints).",
      },
      {
        type: "p",
        text: "**Quibi: 1,750 millones de dólares y seis meses de vida.** Quibi levantó 1,750 millones de dólares de inversionistas como Disney, NBCUniversal y Alibaba, vendió por adelantado 150 millones en publicidad y se lanzó en abril de 2020 con enorme ruido mediático. En octubre del mismo año anunció su cierre (Axios). Tenía dinero, celebridades y visibilidad. Lo que nunca logró fue que la gente entendiera para qué la necesitaba, y eso ninguna campaña lo puede comprar.",
      },
      { type: "h2", text: "Ventas buenas y ventas malas" },
      {
        type: "p",
        text: "No todas las ventas valen lo mismo, aunque en el reporte del mes se vean iguales. Hay ventas que fortalecen tu negocio y hay otras que lo van desgastando poco a poco sin que te des cuenta.",
      },
      {
        type: "table",
        headers: ["", "Ventas buenas", "Ventas malas"],
        rows: [
          ["De dónde vienen", "De la reputación, la confianza y la emoción que el cliente siente por tu marca", "Del precio bajo y la promoción del momento"],
          ["Quién las genera", "El cliente que ya te eligió antes de llegar, y que muchas veces viene recomendado", "Un vendedor que tiene que convencer desde cero, o un descuento que hace el trabajo por él"],
          ["Qué dejan", "Margen, recompra y referidos", "Margen reducido y un cliente que se irá con quien le ofrezca menos"],
          ["Qué pasa cuando te copian", "El cliente se queda, porque lo que valora de ti no se puede copiar", "El cliente compara precios y se va"],
        ],
      },
      {
        type: "p",
        text: "Un buen vendedor ayuda, claro que sí. Pero el vendedor más talentoso del mundo trabaja cuesta arriba cuando la marca que representa no significa nada para el cliente. En cambio, cuando la marca ya hizo su parte, el vendedor deja de pelear por precio y empieza a acompañar una decisión que el cliente ya venía tomando.",
      },
      {
        type: "p",
        text: "Las ventas malas casi siempre nacen del mismo lugar: una empresa que no supo presentar su valor y terminó negociando lo único que le quedaba, que era el precio.",
      },
      { type: "quote", text: "Si vas a competir por precio, más te vale ser el más barato, porque si no, ya perdiste." },
      { type: "h2", text: "Cómo construir una marca sana antes de invertir en anuncios" },
      {
        type: "p",
        text: "Con orden y decisiones conscientes, una pyme puede hacerlo bien sin tener el presupuesto de una multinacional. Estos son los pasos que trabajamos en Brand Lab con pymes y emprendedores:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Define por qué existes. Antes de hablar de productos, escribe en una frase qué cambia en la vida de tu cliente gracias a ti. Si no puedes decirlo con claridad, tu cliente tampoco podrá.",
          "Conoce a quién le hablas. Escucha a tus clientes actuales, pregúntales por qué te eligieron y qué extrañarían si cerraras. Ahí suele estar tu verdadero valor.",
          "Elige un lugar en la mente. Decide por qué cosa quieres ser recordado y renuncia a intentar ser todo para todos. Una marca que promete todo termina sin significar nada concreto.",
          "Crea una identidad coherente. Nombre, tono, colores y experiencia deben contar la misma historia en el local, en redes y en cada conversación con el cliente.",
          "Aprende a presentar tu valor. Prepara a tu equipo para explicar por qué vales lo que cobras, con argumentos y con historias, antes de ofrecer cualquier descuento.",
          "Ahora sí, invierte en marketing. Con la marca definida, cada anuncio suma a algo que ya existe. Una buena referencia es reservar una parte importante del presupuesto para construir marca y no gastarlo todo en promociones de corto plazo.",
          "Mide más allá de la venta del día. Observa la recompra, los referidos y cuántos clientes llegan preguntando por tu nombre. Esas señales te dicen si tu marca está creciendo.",
        ],
      },
      { type: "h2", text: "Crea marcas, no locales" },
      {
        type: "p",
        text: "Un local se puede alquilar, remodelar o copiar en pocas semanas. Lo que nadie te puede copiar es la confianza que construiste con tus clientes, la forma en que se sienten cuando te compran y la historia que cuentan de ti cuando no estás presente. Eso es lo que hace que una empresa siga viva cuando aparece un competidor más barato, cuando la economía se pone difícil o cuando alguien imita tu producto.",
      },
      {
        type: "p",
        text: "Bed Bath & Beyond, JCPenney, Wish y Quibi tuvieron algo que muchos envidiarían: dinero para publicidad. Lo que les faltó fue una razón profunda para que la gente se quedara. Su historia es una advertencia para cualquier empresa que hoy mide su éxito solo por cuánto anuncia.",
      },
      {
        type: "p",
        text: "Así que antes de invertir otro córdoba en anuncios, hazte una pregunta honesta: si mañana dejo de anunciarme, ¿qué haría que mis clientes me sigan buscando? Si la respuesta te incomoda, ahí empieza tu trabajo de marca. Y si quieres hacerlo acompañado, en Brand Lab estamos para ayudarte a construir una marca que la gente elija, recuerde y defienda.",
      },
    ],
  },
  {
    slug: "rebranding-cuando-cambiar-y-cuando-no",
    img: "/brand/blog/cover-rebranding.jpg",
    date: "16 de octubre de 2026",
    dateISO: "2026-10-16",
    readMinutes: 9,
    cat: "Estrategia de marca",
    keywords: ["rebranding", "branding", "estrategia de marca", "identidad de marca", "refresh de marca"],
    title: "Rebranding: cuándo cambiar y cuándo no",
    excerpt:
      "Cambiar el logo puede renovar una marca o hacerle perder lo que la gente ya quería. Cinco casos reales — Avianca, Jaguar, GAP, Coca-Cola y Zepol — y las preguntas que vale la pena hacerse antes de cualquier **rebranding**.",
    body: [
      {
        type: "p",
        text: "Cambiar el logo es una de las decisiones que más emocionan a un dueño de negocio, y también una de las más riesgosas. Una nueva imagen puede darle aire fresco a una empresa, pero también puede hacer que sus clientes sientan que perdieron algo que querían.",
      },
      {
        type: "p",
        text: "En este artículo repaso cinco casos conocidos: Avianca, Jaguar, GAP, Coca-Cola y Zepol. Algunos salieron bien y otros tuvieron que dar marcha atrás. Todos ayudan a responder la pregunta que vale la pena hacerse antes de cualquier **rebranding**: ¿por qué quiero cambiar?",
      },
      { type: "h2", text: "Refresh o rebranding: qué es cada uno" },
      {
        type: "p",
        text: "Antes de entrar a los casos, conviene separar dos términos que muchas veces se usan como si fueran lo mismo. Un **refresh** actualiza la forma en que la marca se ve y se aplica, y conserva todo lo que la gente ya reconoce. Un **rebranding** cambia lo que la marca representa y cómo se presenta, y puede tocar el nombre, el logo, el mensaje y hasta el público al que se dirige.",
      },
      {
        type: "table",
        headers: ["", "Refresh", "Rebranding"],
        rows: [
          ["Qué cambia", "Tipografía, colores, empaques, fotografía, aplicaciones", "Significado, mensaje y, a menudo, nombre o logo"],
          ["Qué se conserva", "Los símbolos que la gente reconoce", "Lo que siga siendo valioso para el cliente"],
          ["Cuándo conviene", "La marca está bien posicionada pero se ve desactualizada o inconsistente", "Cambió el negocio: la oferta, el público o el mercado"],
          ["Riesgo", "Bajo, si se respetan los códigos de la marca", "Alto, porque se mueve la memoria de los clientes"],
          ["Casos en este artículo", "Coca-Cola", "Avianca, Jaguar, Zepol"],
        ],
      },
      {
        type: "p",
        text: "GAP queda en un punto intermedio: cambió el logo sin que hubiera cambiado el negocio, y por eso la gente no entendió el motivo. En mi experiencia, la mayoría de las pymes necesita un refresh mucho más seguido que un rebranding.",
      },
      { type: "h2", text: "Avianca: «el cielo es de todos»" },
      {
        type: "p",
        text: "El 18 de octubre de 2023, Avianca presentó su nueva marca con una frase que lo resume todo: «el cielo es de todos». Para que esa idea se viera, quitó la A mayúscula de su nombre y empezó a escribirlo en minúsculas. Según sus directivos, esa avianca en minúscula representa a una aerolínea que dejó de ser para pocos.",
      },
      {
        type: "p",
        text: "Detrás del lema había una historia dura. Su CEO, Adrian Neuhauser, contó que durante la pandemia los aviones pasaron más de 180 días en tierra y que la aerolínea estuvo en riesgo real de desaparecer. La transformación que vino después tomó cerca de dos años, y para el primer semestre de 2023 la empresa ya reportaba una ganancia neta de 10,88 millones de dólares, frente a una pérdida de 292,6 millones en el mismo periodo del año anterior (El País Colombia).",
      },
      {
        type: "p",
        text: "Lo que hace fuerte este caso es que la frase y la letra cuentan la misma idea. El lema dice que volar es para todos y la minúscula lo muestra sin necesidad de explicarlo. Además, el cambio llegó después de que el negocio se transformó, así que la nueva marca tenía algo real que la respaldaba.",
      },
      { type: "h2", text: "Jaguar: romper con todo, incluso con quienes te querían" },
      {
        type: "p",
        text: "El 19 de noviembre de 2024, Jaguar presentó una identidad completamente nueva bajo la idea \"copy nothing\". Cambió su logotipo por uno que mezcla mayúsculas y minúsculas (\"JaGUar\"), estrenó un monograma con la J y la r, borró el historial de sus redes sociales y lanzó un anuncio de 30 segundos con modelos y colores intensos en el que no aparecía ningún auto (Top Gear).",
      },
      {
        type: "p",
        text: "La razón de fondo era real: Jaguar quería convertirse en una marca de lujo 100 % eléctrica, con autos de alrededor de 100.000 libras, y había detenido la producción de nuevos modelos por primera vez desde 1948. Su director, Rawdon Glover, lo explicó así: si jugaban como todos los demás, iban a quedar ahogados en el ruido.",
      },
      {
        type: "p",
        text: "La reacción fue mayoritariamente negativa. Elon Musk preguntó en X si Jaguar todavía vendía autos, y el publicista Rory Sutherland advirtió que la marca no podía sobrevivir con fans que no compran sus carros. En mayo de 2025, Jaguar Land Rover inició una revisión de su agencia publicitaria, aunque aseguró que la decisión no tenía relación con las críticas (Business Now). A inicios de 2026 se confirmó que Gerry McGovern, director creativo detrás de la nueva dirección, dejaría la compañía antes del relanzamiento (AM Online).",
      },
      {
        type: "quote",
        text: "Jaguar comunicó una ruptura antes de tener el producto que la explicara, y dejó a sus clientes de siempre sin nada a qué aferrarse.",
      },
      { type: "h2", text: "GAP: el logo que duró seis días" },
      {
        type: "p",
        text: "El 6 de octubre de 2010, GAP reemplazó el recuadro azul que había usado durante unos 20 años por un logotipo nuevo, con letras negras y un pequeño cuadro azul en la esquina. La empresa lo describió como una expresión más contemporánea y moderna.",
      },
      {
        type: "p",
        text: "La respuesta fue inmediata. En las primeras 24 horas, un solo blog acumuló cerca de 2.000 comentarios negativos, una cuenta de protesta en Twitter llegó a 5.000 seguidores y un sitio para \"hacer tu propio logo de GAP\" recibió casi 14.000 parodias. La marca intentó presentar el cambio como una invitación a que la gente propusiera diseños, pero el 12 de octubre volvió al logo original. Marka Hansen, entonces presidenta de GAP en Norteamérica, reconoció que no lo habían hecho de la manera correcta (The Branding Journal).",
      },
      {
        type: "p",
        text: "GAP subestimó cuánto de su **identidad de marca** vivía en aquel recuadro azul. Para muchos clientes, ese símbolo era parte de su propia historia con la marca, y nadie les explicó por qué debía cambiar. Cuando la gente no entiende el motivo de un cambio, lo vive como una pérdida.",
      },
      { type: "h2", text: "Coca-Cola: renovarse para parecerse más a sí misma" },
      {
        type: "p",
        text: "En julio de 2026, Coca-Cola presentó una renovación de su identidad visual para más de 200 mercados, liderada por la agencia JKR. Lo más interesante es lo que no tocó: mantuvo el rojo y el blanco, su letra Spencerian, la cinta ondulada (Dynamic Ribbon) que usa desde 1969 y el sello cuadrado conocido como Arden Square (The Brand Hopper).",
      },
      {
        type: "p",
        text: "Lo que hizo fue darle más protagonismo a esos elementos y sumar uno nuevo: \"Better With\", una tipografía propia creada por Brody Associates. También rediseñó sus empaques, devolvió el nombre vertical a las latas y lanzó un Brand Center, una plataforma donde sus equipos y agencias encuentran los colores, tipografías y piezas aprobadas (Latinspots).",
      },
      {
        type: "p",
        text: "Arnab Roy, presidente de Coca-Cola Global Category, explicó que el objetivo era ser más claros y consistentes en cómo se presentan, en cualquier lugar donde la gente se encuentre con la marca. Para una pyme, este caso es oro: a veces la mejor renovación consiste en ordenar y potenciar lo que ya tienes, para que todo lo que publicas, empacas o entregas se vea como la misma marca.",
      },
      { type: "h2", text: "Zepol: renovarse sin soltar la confianza" },
      {
        type: "p",
        text: "El caso más cercano a nosotros está pasando ahora mismo. Laboratorios Zepol, la empresa costarricense con 76 años de historia que muchos en Nicaragua conocemos por su ungüento, ahora opera como ZepoLab. Su marca principal se escribe Zpol, aunque se sigue pronunciando \"Zepol\", y la compañía asegura que las fórmulas y sus estándares de calidad se mantienen sin cambios (Vida y Éxito).",
      },
      {
        type: "p",
        text: "Lo interesante es todo lo que hay detrás. Zepol competía sobre todo en la categoría de resfriados, con ungüentos e inhaladores, y sus ventas tenían altas y bajas. El cambio tomó varios años e incluyó aprobación de la junta directiva, revisión de la capacidad de producción y la creación del Zepol Innovation Lab, un equipo que prueba con consumidores aspectos como el aroma, el uso y el diseño gráfico. Ahora la empresa trabaja en más de 50 productos, entre ellos bebidas de hidratación, caramelos funcionales y productos para el bienestar muscular (El Financiero).",
      },
      {
        type: "quote",
        text: "La fortaleza de hoy no garantiza por sí sola la relevancia de mañana.",
      },
      {
        type: "p",
        text: "Además, el cambio se está haciendo de forma gradual, producto por producto, entre 2026 y 2027, para que la gente se acostumbre sin sentir que perdió algo. Zepol cambió la forma de escribir su nombre y conservó lo que lo hace confiable.",
      },
      { type: "h2", text: "Lo que estos cinco casos nos enseñan" },
      {
        type: "p",
        text: "Si los ponemos uno al lado del otro, aparece un patrón: los cambios que funcionaron tenían una razón clara y cuidaron lo que la gente ya quería, y los que fracasaron cambiaron algo valioso sin explicar por qué.",
      },
      {
        type: "table",
        headers: ["Marca", "Año", "Tipo de cambio", "Qué cambió", "Qué lo impulsó", "Cómo terminó"],
        rows: [
          ["Coca-Cola", "2026", "Refresh", "Más protagonismo a sus símbolos y nueva tipografía \"Better With\"", "Verse clara y consistente en más de 200 mercados", "En marcha"],
          ["Zepol", "2026", "Rebranding", "Nombre escrito como Zpol, empresa ZepoLab", "Nuevas categorías y expansión regional", "En marcha, de forma gradual"],
          ["Jaguar", "2024", "Rebranding", "Logo, monograma y comunicación completa", "Paso a lujo 100 % eléctrico", "Fuerte rechazo; resultado aún abierto"],
          ["Avianca", "2023", "Rebranding", "A minúscula y lema «el cielo es de todos»", "Transformación tras casi desaparecer", "Se mantiene"],
          ["GAP", "2010", "Cambio de logo", "Logo", "Buscar una imagen más moderna", "Revertido a los 6 días"],
        ],
      },
      {
        type: "p",
        text: "Antes de tocar tu logo, te recomiendo responder con honestidad estas preguntas:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "¿Qué cambió en mi negocio que mi marca actual ya no logra contar?",
          "¿Qué parte de mi marca quieren y reconocen mis clientes, y cómo la voy a proteger?",
          "¿Puedo explicar el cambio en una frase que mis clientes entiendan y sientan suya?",
          "¿Tengo algo nuevo que mostrar (un producto, un servicio, una experiencia) que respalde la nueva imagen?",
          "¿Voy a hacer el cambio de golpe o de forma gradual, como Zepol?",
        ],
      },
      {
        type: "p",
        text: "Si la única respuesta a la primera pregunta es \"ya me aburrí del logo\", probablemente lo que necesitas es revisar tu estrategia antes que tu diseño.",
      },
      { type: "h2", text: "Qué hacer y qué no hacer si tienes una pyme" },
      { type: "p", text: "Lo que sí te recomiendo:" },
      {
        type: "list",
        items: [
          "Empieza por un diagnóstico: pregunta a tus clientes qué reconocen y valoran de tu marca antes de tocar cualquier cosa.",
          "Si tu negocio no ha cambiado, considera primero un refresh: ordena colores, tipografías y aplicaciones, como hizo Coca-Cola.",
          "Si tu negocio sí cambió (nuevos servicios, otro público, otro mercado), define primero qué quieres representar y después diseña.",
          "Resume el cambio en una frase que tus clientes entiendan, como hizo Avianca con «el cielo es de todos».",
          "Haz el cambio por etapas y cuéntale a tu gente lo que está pasando, como está haciendo Zepol.",
          "Crea una guía sencilla para que todos usen la marca de la misma forma, desde las redes hasta la factura.",
        ],
      },
      { type: "p", text: "Lo que te recomiendo evitar:" },
      {
        type: "list",
        items: [
          "Cambiar el logo solo porque te aburriste de verlo, como le pasó a GAP.",
          "Borrar de golpe los símbolos que tus clientes reconocen.",
          "Presentar una imagen nueva antes de tener el producto o la experiencia que la respalde, que fue el gran riesgo de Jaguar.",
          "Pensar que un logo nuevo va a resolver problemas de ventas, servicio o precio.",
          "Dejar que cada proveedor o colaborador aplique la marca \"a su manera\".",
        ],
      },
      { type: "h2", text: "Una marca cambia bien cuando la gente entiende por qué" },
      {
        type: "p",
        text: "Cambiar de imagen puede ser una de las mejores decisiones para tu empresa, siempre que llegue en el momento correcto y por las razones correctas. Las marcas que la gente quiere tienen algo de propiedad compartida, y cuando decides renovarlas también estás tocando la memoria y la confianza de tus clientes.",
      },
      {
        type: "p",
        text: "Si estás pensando en un rebranding y quieres saber si es el momento, escríbeme. En Brand Lab acompañamos a las empresas a descubrir qué representa realmente su marca antes de decidir qué cambiar. Y si este artículo te sirvió, sígueme en Instagram como @brandlab_bysamuel para seguir conversando de marcas con significado.",
      },
    ],
  },
  {
    slug: "tu-marca-necesita-cara-en-la-era-de-la-ia",
    img: "/brand/blog/cover-tu-marca-cara.jpg",
    date: "11 de octubre de 2026",
    dateISO: "2026-10-11",
    readMinutes: 7,
    cat: "Tendencias",
    keywords: ["branding", "marca personal", "inteligencia artificial", "autenticidad de marca", "identidad de marca", "marketing digital"],
    title: "Tu marca necesita cara: lo que Apple nos recordó en la era de la IA",
    excerpt:
      "Apple mostró sus manos esculpiendo stop-motion justo cuando todos asumían que era IA. Lo que los datos dicen sobre **autenticidad de marca**, **confianza** y por qué ponerle cara a tu marca importa más que nunca.",
    body: [
      { type: "h2", text: "Cuando todo empieza a verse igual" },
      {
        type: "p",
        text: "Haz una prueba sencilla esta noche. Abre Instagram, recorre los anuncios de tu ciudad y fíjate en cuántos comparten la misma luz brillante, las mismas personas perfectas y los mismos fondos que parecen sacados de un sueño genérico.",
      },
      {
        type: "p",
        text: "La inteligencia artificial nos dio una capacidad enorme para producir rápido y barato. Esa misma facilidad está haciendo que miles de marcas terminen pareciéndose entre sí, y cuando el cliente ya no distingue quién es quién, la decisión suele caer en el precio.",
      },
      {
        type: "p",
        text: "En Brand Lab creemos que una marca existe para provocar lo contrario: que alguien te reconozca, te recuerde y te elija por lo que significas. Por eso vale la pena hacernos una pregunta incómoda antes de generar la próxima imagen.",
      },
      {
        type: "quote",
        text: "¿La IA está ayudando a que tu marca se vea más tuya, o está ayudando a que se parezca a todas las demás?",
      },
      {
        type: "p",
        text: "Para responderla quiero contarte lo que acaba de hacer Apple, una de las marcas más valiosas del planeta, y lo que dicen los datos sobre cómo reaccionan las personas frente a la publicidad hecha con IA.",
      },
      { type: "h2", text: "El anuncio de Apple que parecía IA y fue hecho a mano" },
      {
        type: "p",
        text: "A finales de septiembre de 2026, Apple lanzó un anuncio para Apple Games lleno de personajes, escenarios y movimientos tan pulidos que muchas personas asumieron que había sido generado con inteligencia artificial. La respuesta de la marca fue mostrar el proceso completo.",
      },
      {
        type: "p",
        text: "Apple publicó un video detrás de cámaras titulado Apple Games: Behind the Scenes of Stop-Motion Animation. Según Creative Bloq, en él se ve a un equipo esculpiendo y pintando a mano los personajes, construyendo sets reales y moviéndolos cuadro por cuadro con la técnica de stop-motion, apoyados en software de animación sobre Mac.",
      },
      {
        type: "p",
        text: "Un mes antes, Apple ya había hecho lo mismo con la nueva Mac mini con chip M6. El anuncio, titulado The Mighty Mac Mini, muestra la computadora transformándose en un fisicoculturista, un auto de carreras y un cohete, todo en plastilina animada cuadro por cuadro. Cuando algunas personas se preguntaron si era IA, Apple respondió con un video detrás de cámaras donde se ve a los animadores esculpiendo y pintando la arcilla a mano, como reportó Creative Bloq.",
      },
      {
        type: "p",
        text: "Detrás de esa pieza trabajó un equipo completo de personas: la agencia TBWA\\Media Arts Lab, los estudios de animación Blinkink y Stoopid Buddy Stoodios y el director Nicos Livesey, según B&T. El animador Justin Dasch describió a la Mac mini como un personaje capaz de cualquier cosa, y esa idea resume bien la intención: darle alma a un producto a través del oficio humano.",
      },
      {
        type: "p",
        text: "Lo interesante es que Apple ya venía construyendo esta línea narrativa desde hace meses, y el patrón se repite con claridad:",
      },
      {
        type: "list",
        items: [
          "Apple TV (noviembre 2025): la nueva animación del logo se hizo con piezas de vidrio reales, luz y movimiento físico, captadas en cámara y sin IA, de acuerdo con Mezha, que cita a Apple y menciona un video del proceso publicado por Ad Age.",
          "“A Critter Carol” (diciembre 2025): el anuncio navideño usó títeres de animales hechos a mano, un bosque en miniatura y titiriteros trabajando bajo el set. Lo digital se limitó a borrar a los titiriteros y extender fondos, y Apple también mostró el detrás de cámaras, como documentó Fast Company.",
          "MacBook Neo (2026): Apple publicó un video corto que describió como un vistazo a su “magia hecha a mano”, con utilería física, fuegos artificiales en stop-motion y pequeños cañones de confeti, según PetaPixel.",
        ],
      },
      {
        type: "p",
        text: "Apple tiene acceso a la mejor tecnología del mundo y aun así decidió enseñar las manos, el tiempo y el oficio detrás de su publicidad. Esa decisión comunica algo poderoso: en un mercado saturado de contenido sintético, mostrar el proceso humano se convierte en una prueba de **autenticidad de marca** y en un argumento de marca por sí mismo.",
      },
      { type: "h2", text: "Lo que dicen los datos sobre confianza y autenticidad" },
      {
        type: "p",
        text: "La decisión de Apple tiene respaldo en la investigación de mercado, y vale la pena mirar tres estudios que cualquier dueño de negocio debería conocer.",
      },
      {
        type: "list",
        items: [
          "Las personas detectan la IA y la recuerdan menos. En diciembre de 2024, NielsenIQ analizó con neurociencia la reacción de los consumidores frente a anuncios generados con IA. Los participantes los percibieron como más molestos, aburridos y confusos, e incluso los que estaban bien hechos activaron menos la memoria que los anuncios tradicionales. Para una marca, ser olvidada es el costo más alto que existe.",
          "La autenticidad es la base de la confianza. El reporte Building Trust in the Age of AI de Getty Images, basado en más de 30,000 adultos en 25 países, encontró que el 98% considera que las imágenes y videos auténticos son fundamentales para confiar, y casi 9 de cada 10 quieren saber si una imagen fue creada con IA.",
          "Lo humano se está volviendo posicionamiento. Entre sus predicciones de marketing, Gartner anticipó que para 2027 el 20% de las marcas construirá su diferenciación precisamente en la ausencia de IA en sus productos y comunicación.",
        ],
      },
      {
        type: "p",
        text: "Cuando juntamos las tres piezas, el mensaje es claro: la tecnología acelera la producción, pero la **confianza de marca** se sigue construyendo con verdad, con rostros reales y con historias que solo tú puedes contar.",
      },
      { type: "h2", text: "Cuando las grandes marcas usan la IA sin filtro" },
      {
        type: "p",
        text: "Mientras Apple enseñaba sus títeres, otras marcas gigantes aprendían la lección por el camino difícil.",
      },
      {
        type: "p",
        text: "En diciembre de 2025, McDonald's Países Bajos retiró su anuncio navideño generado con IA después de una ola de críticas en redes. Las personas lo describieron como un contenido sin alma, con imágenes extrañas y una sensación de caos que poco tenía que ver con el espíritu de la temporada, según reportó TechRadar.",
      },
      {
        type: "p",
        text: "Coca-Cola, una de las marcas con más tradición navideña en la publicidad, también recibió críticas por sus anuncios festivos hechos con IA, un contraste que Fast Company destacó al analizar el anuncio artesanal de Apple.",
      },
      {
        type: "p",
        text: "Estas empresas tienen presupuestos millonarios, agencias de primer nivel y décadas de construcción de marca. Aun así, el público reaccionó con rapidez cuando sintió que la emoción había sido reemplazada por eficiencia. La lección para cualquier negocio es que la herramienta nunca sustituye el criterio, y que cada pieza que publicas suma o resta confianza a tu marca.",
      },
      { type: "h2", text: "Qué puede hacer una pyme a partir de mañana" },
      {
        type: "p",
        text: "No necesitas el presupuesto de Apple para aplicar su principio. Lo que necesitas es intención y algunas decisiones conscientes.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Usa la IA para pensar y ordenar, y deja lo visible en manos humanas. Puede ayudarte a investigar, organizar ideas o redactar borradores. Las fotos de tu equipo, tu local y tus clientes reales construyen una confianza que ninguna imagen generada puede igualar.",
          "Muestra tu proceso. Así como Apple enseñó sus sets y títeres, tú puedes enseñar cómo preparas un pedido, cómo diseñas un servicio o quién está detrás de cada entrega. El detrás de cámaras humaniza y diferencia.",
          "Pon cara a tu marca. Las personas confían en personas. Que tu cliente sepa quién eres, cómo piensas y por qué haces lo que haces.",
          "Define un filtro antes de publicar. Pregúntate si esa pieza podría ser de cualquier otra marca. Si la respuesta es sí, todavía le falta tu identidad.",
          "Sé transparente. Si usaste IA en algo visible, dilo. La transparencia protege la reputación y responde a lo que los consumidores ya están pidiendo.",
        ],
      },
      {
        type: "p",
        text: "La autenticidad se construye con constancia, una publicación a la vez, y con el tiempo se convierte en algo que tu competencia no puede copiar.",
      },
      { type: "h2", text: "La tecnología suma cuando la marca sabe quién es" },
      {
        type: "p",
        text: "La inteligencia artificial llegó para quedarse, y bien usada puede liberar tiempo, ordenar ideas y abrir posibilidades creativas. El riesgo aparece cuando la usamos para llenar espacios sin preguntarnos qué queremos significar para las personas.",
      },
      {
        type: "p",
        text: "Apple lo entendió y decidió enseñar sus manos. McDonald's Países Bajos lo aprendió retirando un anuncio. Entre ambos extremos está la oportunidad para miles de pymes que pueden diferenciarse con algo que ninguna herramienta genera por sí sola: su historia, su gente y su forma de hacer las cosas.",
      },
      {
        type: "p",
        text: "En Brand Lab acompañamos a empresas y emprendedores a descubrir quiénes son, definir qué representan y construir marcas que las personas reconozcan y elijan. Si sientes que tu marca empieza a verse como todas las demás, conversemos. Escríbeme en Instagram a @brandlab_bysamuel.",
      },
      { type: "quote", text: "We don't sell, we mean!" },
    ],
  },
  {
    slug: "publicar-mas-no-te-hace-inolvidable",
    img: "/brand/blog/cover-publicar-mas.jpg",
    date: "1 de octubre de 2026",
    dateISO: "2026-10-01",
    readMinutes: 8,
    cat: "Estrategia de marca",
    keywords: ["estrategia de marca", "branding", "Kantar BrandZ", "marketing de contenidos", "identidad de marca", "posicionamiento de marca"],
    title: "Publicar más no te hace inolvidable",
    excerpt:
      "Publicar todos los días no es lo mismo que ser recordado. Lo que el ranking Kantar BrandZ 2026 enseña sobre **identidad de marca**, **significado de marca** y por qué la frecuencia sin claridad solo construye confusión.",
    body: [
      { type: "h2", text: "Publicas todos los días y nadie te recuerda" },
      {
        type: "p",
        text: "Conozco muy bien esa sensación. Una marca publica a diario, cuida el calendario, prueba formatos nuevos y sigue cada tendencia, pero al final del mes las ventas no se mueven y nadie menciona su nombre cuando alguien pide una recomendación.",
      },
      {
        type: "p",
        text: "Muchos dueños de negocio responden a esa frustración publicando todavía más. Suben la frecuencia, contratan otra herramienta o cambian de agencia, con la esperanza de que el volumen termine haciendo el trabajo que la estrategia nunca hizo.",
      },
      {
        type: "p",
        text: "La constancia es valiosa, y en Brand Lab la recomendamos siempre. El problema aparece cuando se publica con constancia algo que todavía no tiene una **identidad de marca** clara, porque entonces lo único que se repite es la confusión.",
      },
      {
        type: "p",
        text: "En este artículo quiero explicarte por qué ocurre esto, qué nos enseña el ranking Kantar BrandZ 2026 sobre las marcas más valiosas del mundo y qué puede hacer tu negocio para dejar de ser uno más en el feed.",
      },
      { type: "h2", text: "El marketing amplifica lo que tu marca ya es" },
      {
        type: "p",
        text: "Me gusta pensar en el marketing como un altavoz. Toma una voz y la hace llegar más lejos, a más personas y con más fuerza. Si esa voz tiene un mensaje claro, el altavoz multiplica su impacto. Si la voz titubea, cambia de tono cada semana o intenta decirlo todo a la vez, el altavoz también multiplica esa confusión.",
      },
      {
        type: "p",
        text: "Por eso el orden importa tanto. Antes de decidir cuánto publicar, una marca necesita responder con claridad tres preguntas que parecen simples y casi nadie se toma el tiempo de contestar:",
      },
      {
        type: "list",
        items: [
          "¿Quién soy? El propósito y los valores que guían cada decisión.",
          "¿Para quién existo? La persona concreta cuyo problema resuelvo mejor que nadie.",
          "¿Por qué deberían elegirme? La diferencia real que el cliente puede sentir y explicar con sus propias palabras.",
        ],
      },
      {
        type: "p",
        text: "Cuando esas respuestas existen, cada publicación suma a una misma idea y la memoria del cliente se va construyendo pieza por pieza. Cuando no existen, cada publicación cuenta una historia distinta y el cliente termina sin saber qué recordar.",
      },
      {
        type: "p",
        text: "Los datos de Kantar respaldan esta intuición con mucha claridad, como veremos a continuación.",
      },
      { type: "h2", text: "Kantar BrandZ 2026 explicado de forma sencilla" },
      {
        type: "p",
        text: "Kantar BrandZ es uno de los rankings de valor de marca más reconocidos del mundo, y en 2026 llegó a su edición número 21. Su particularidad es que combina el desempeño financiero de las empresas con lo que piensan y sienten millones de consumidores sobre cada marca. En otras palabras, mide cuánto vale una marca por el lugar que ocupa en la mente de las personas.",
      },
      {
        type: "p",
        text: "El resultado de este año es histórico. Las 100 marcas más valiosas suman 13.1 billones de dólares, un 22% más que el año anterior, según Kantar.",
      },
      {
        type: "table",
        primaryColumns: 2,
        headers: ["Puesto", "Marca", "Valor (millones de USD)", "Variación anual"],
        rows: [
          ["1", "Google", "1,484,895", "+57%"],
          ["2", "Apple", "1,380,294", "+6%"],
          ["3", "Microsoft", "1,111,788", "+26%"],
          ["4", "Amazon", "1,022,820", "+18%"],
          ["5", "NVIDIA", "814,906", "+60%"],
          ["6", "Facebook", "366,624", "+22%"],
          ["7", "Instagram", "286,158", "+25%"],
          ["8", "Tencent", "251,551", "+45%"],
          ["9", "Oracle", "235,838", "+10%"],
          ["10", "McDonald's", "235,095", "+6%"],
        ],
      },
      { type: "p", text: "Algunos datos que vale la pena destacar:" },
      {
        type: "list",
        items: [
          "Google recuperó el primer lugar por primera vez desde 2018 y terminó con cuatro años consecutivos de Apple en la cima.",
          "ChatGPT creció 285%, el mayor aumento del ranking, y Claude debutó en el puesto 27 con un valor de 96,600 millones de dólares.",
          "McDonald's es la única marca fuera de la tecnología en el top 10, como señaló Marketing Week.",
          "Zara superó a Nike como la marca de moda más valiosa, y Hermès superó a Louis Vuitton en lujo.",
        ],
      },
      {
        type: "p",
        text: "Pero el hallazgo más importante para cualquier negocio está detrás de los números. Kantar explica que las marcas fuertes comparten tres cualidades al mismo tiempo: son significativas, porque conectan emocionalmente y resuelven necesidades reales; son diferentes, porque ofrecen algo que la gente percibe como único; y son sobresalientes, porque vienen a la mente en el momento de decidir.",
      },
      { type: "h2", text: "Puntos de alerta que deja el ranking" },
      {
        type: "p",
        text: "Más allá de los nombres famosos, BrandZ 2026 enciende varias luces amarillas que aplican tanto a una multinacional como a una pyme en Managua.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Perder significado cuesta crecimiento. Las marcas que fortalecieron su significado y relevancia para las personas aumentaron su valor en promedio 129% entre 2019 y 2026, mientras que las que lo perdieron crecieron 80% en el mismo periodo, según Marketing Week. La diferencia entre ambas cifras es el precio de no saber quién eres.",
          "La mayor parte de la mente es emocional. De acuerdo con el análisis de BrandZ 2026 publicado por Merca2.0, solo una tercera parte de las asociaciones que las personas tienen con una marca son funcionales. Las otras dos terceras partes tienen que ver con emociones, cultura y conexiones personales. Una marca que solo habla de precio y características compite por el espacio más pequeño.",
          "El significado sostiene el precio. En categorías como moda y cuidado personal, el significado explica el 46% del poder de fijación de precios de una marca, también según Marketing Week. Cuando el cliente no entiende qué te hace distinto, la única referencia que le queda es cuánto cuestas.",
          "La IA ya decide quién aparece. Kantar advierte que la IA genera más señales, decisiones más rápidas y menos claridad sobre lo que importa, y que ser significativo y diferente pesa más ahora que las máquinas eligen qué contenido mostrar. En el cuidado de la piel, por ejemplo, La Roche-Posay y CeraVe aparecieron cada una en cerca del 11% de las respuestas de los modelos de lenguaje. Si tu marca no tiene una identidad clara, a la IA también le costará recomendarte.",
          "Nadie tiene el trono asegurado. Apple creció solo 6% y perdió el primer lugar, mientras que Louis Vuitton y Chanel fueron las únicas marcas europeas del ranking que cayeron, en medio de condiciones de mercado complicadas, según Kantar. Una marca se construye todos los días, incluso cuando ya es líder.",
        ],
      },
      { type: "h2", text: "Puntos de mejora para tu marca" },
      {
        type: "p",
        text: "Kantar ha estudiado durante más de una década qué hace crecer a las marcas. En su Blueprint for Brand Growth, construido con más de 6,500 millones de datos de consumidores y compradores, encontró que las marcas percibidas como significativamente diferentes por más personas pueden alcanzar hasta 5 veces más penetración de mercado y cobrar hasta el doble del precio promedio de su categoría, según Kantar.",
      },
      {
        type: "p",
        text: "Esa es una buena noticia para una pyme, porque significado y diferencia no dependen del tamaño del presupuesto. Dependen de decisiones claras, y estas son las que yo recomendaría empezar a tomar hoy:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Define tu idea central antes de tu calendario. Escribe en una sola frase qué quieres que la gente recuerde de tu marca. Cada publicación debería acercar al cliente a esa frase.",
          "Haz una auditoría de tus últimas 20 publicaciones. Tapa el logo y pregúntate si alguien podría reconocer que son tuyas. Si la respuesta es no, hay trabajo de identidad pendiente.",
          "Habla al corazón además de al bolsillo. Si dos terceras partes de lo que la gente asocia con una marca es emocional, tu contenido necesita historias, valores y personas, además de productos y promociones.",
          "Elige pocos mensajes y repítelos con creatividad. La memoria se construye con coherencia. Cambiar de tema cada semana se siente dinámico, pero obliga al cliente a empezar de cero cada vez.",
          "Prepárate para ser encontrado por la IA. Describe tu negocio con claridad y de forma consistente en tu web, tus redes y tus perfiles. Una marca coherente es más fácil de entender para las personas y para las máquinas que hoy las recomiendan.",
          "Mide recuerdo, además de alcance. Pregunta a tus clientes cómo te conocieron y qué palabra asocian con tu marca. Esa respuesta vale más que cualquier cifra de impresiones.",
        ],
      },
      { type: "h2", text: "Primero claridad, después volumen" },
      {
        type: "p",
        text: "Las marcas más valiosas del mundo invierten miles de millones en marketing, y aun así lo que Kantar mide al final es algo muy humano: si las personas sienten que esa marca significa algo para ellas, si la perciben distinta y si la recuerdan cuando llega el momento de elegir.",
      },
      {
        type: "p",
        text: "Tu negocio puede jugar ese mismo juego a su escala. Publicar con constancia sigue siendo importante, y rinde mucho más cuando cada publicación amplifica una identidad clara. Ahí es donde el marketing deja de ser ruido y se convierte en memoria.",
      },
      {
        type: "p",
        text: "En Brand Lab ayudamos a empresas y emprendedores a definir quiénes son, para quién existen y por qué deberían ser elegidos, antes de salir a hacer ruido. Si sientes que publicas mucho y te recuerdan poco, conversemos. Escríbeme en Instagram a @brandlab_bysamuel.",
      },
      { type: "quote", text: "We don't sell, we mean!" },
    ],
  },
  {
    slug: "tres-marcas-cruzaron-el-billon-de-dolares",
    img: "/brand/blog/cover-kantar-brandz.jpg",
    date: "29 de septiembre de 2026",
    dateISO: "2026-09-29",
    readMinutes: 4,
    cat: "Valor de marca",
    keywords: ["valor de marca", "branding", "Kantar BrandZ", "coherencia de marca", "marcas más valiosas del mundo"],
    title: "Tres marcas cruzaron el billón de dólares. Ninguna vendiendo más barato",
    excerpt:
      "El **valor de marca** no se factura, se acumula una decisión de confianza a la vez. No hay atajo para eso: solo tiempo y **coherencia de marca**.",
    body: [
      {
        type: "p",
        text: "Esta semana Kantar publicó su reporte BrandZ 2026, y hay un dato que vale la pena mirar dos veces: el valor combinado de las 100 marcas más valiosas del mundo llegó a 13.1 billones de dólares, un 22% más que el año anterior. Es el salto más grande en los 21 años de historia del ranking.",
      },
      {
        type: "p",
        text: "Pero el dato que de verdad me interesa como estratega no es el total. Es que, por primera vez, tres marcas cruzaron juntas la línea del billón de dólares en el mismo año: Google, Microsoft y Amazon se sumaron a Apple por encima de esa cifra. Cuatro marcas, un billón de dólares cada una, al mismo tiempo.",
      },
      {
        type: "p",
        text: "Hay una idea incómoda en esto para quien todavía piensa en marca como logo, y es la que más defiendo: una marca es una promesa que vive en la mente de las personas, no un activo que se declara en un balance. El billón de dólares no lo puso un algoritmo de valuación. Lo pusieron millones de personas, decidiendo todos los días que esa promesa era lo suficientemente sólida como para confiarle su dinero, su atención, su rutina completa.",
      },
      { type: "quote", text: "El valor de marca no se factura. Se acumula, una decisión de confianza a la vez." },
      {
        type: "p",
        text: "Lo que estas cuatro marcas comparten no es sector, ni tamaño, ni estrategia de producto. Comparten algo más difícil de fabricar: llevan años siendo exactamente lo que dicen ser, sin que ese 'qué son' se les mueva cada trimestre. Esa coherencia, sostenida el tiempo suficiente, es lo que convierte la percepción en confianza, y la confianza en valor económico medible.",
      },
      {
        type: "p",
        text: "Para una marca personal o una empresa que apenas construye su lugar, la lección no es 'hazte una big tech'. Es más simple: cada decisión de marca que tomas hoy —qué dices, qué callas, qué prometes y cumples— se acumula. No hay atajo para eso. Solo hay tiempo, coherencia, y la disciplina de no traicionar, por una campaña más vistosa, lo que ya decidiste que tu marca representa.",
      },
      {
        type: "p",
        text: "El billón de dólares no fue el objetivo de ninguna de esas marcas. Fue la consecuencia de años haciendo bien una sola cosa: significar algo claro, y no dejar de significarlo.",
      },
    ],
  },
  {
    slug: "el-banco-me-dijo-que-me-queria",
    img: "/brand/blog/cover-banco.jpg",
    date: "25 de septiembre de 2026",
    dateISO: "2026-09-25",
    readMinutes: 3,
    cat: "Vivencias de marca",
    keywords: ["branding", "experiencia de cliente", "confianza de marca", "marketing", "significado de marca"],
    title: "El banco me dijo que me quería, y no me pudo ayudar cuando más lo necesité",
    excerpt: "Una marca fuerte no compite por precio, compite por **significado de marca**.",
    body: [
      {
        type: "p",
        text: "Vos sabés cuando alguien te promete algo bonito y después la vida real te demuestra lo contrario, ¿verdad? Eso me pasó con mi banco.",
      },
      {
        type: "p",
        text: "En su publicidad se llenan la boca hablando de cercanía, de que están 'en pro de la gente'. Bonito discurso. Pero durante semanas alguien estuvo intentando entrar a mi cuenta una y otra vez, y cada intento fallido terminaba bloqueándome a mí: no podía hacer transacciones. Lo único que necesitaba era cambiar mi usuario para cortarle el acceso a quien fuera que estuviera insistiendo. Simple, ¿no? Pues no me pudieron ayudar. Bonita en la valla publicitaria, ausente justo cuando de verdad la necesitaba.",
      },
      {
        type: "p",
        text: "Esto no es un problema de mal servicio nada más. El **branding** no es un departamento, es el alma de la empresa completa. No es tarea exclusiva de marketing, es la forma en que una organización entera —desde quien contesta el teléfono hasta quien diseña los protocolos de seguridad— cumple, o traiciona, lo que promete ser. Cuando una marca dice una cosa y su gente vive otra, no hace falta que el cliente sea experto en branding para sentir la trampa. Lo siente en la piel.",
      },
      {
        type: "p",
        text: "Casi la misma semana viví lo opuesto. Dejé una barbería a la que fui fiel por años. No fue por el precio, fue porque perdí el valor: la plática se volvió mecánica, el detalle desapareció. Me cambié a otra, más cara, sí, pero ahí la propuesta superaba por mucho lo que cobraban. No lo dudé: pagué de más con gusto, porque sentí que valía más.",
      },
      {
        type: "p",
        text: "Ahí está la prueba más honesta de que una marca fuerte no compite por precio, compite por significado. Cuando tu esencia, tus valores y tu experiencia caminan juntos, el precio deja de ser el argumento. Se vuelve un detalle.",
      },
      {
        type: "p",
        text: "Si alguna vez sentiste que tu negocio compite solo bajando precios, o que tu propia marca promete una cosa y entrega otra, quiero que sepas algo: no estás solo, y esto no se arregla poniéndole un logo nuevo a la fachada. Se arregla construyendo desde adentro.",
      },
      {
        type: "p",
        text: "Contame: ¿te ha pasado algo parecido, con una marca a la que le creíste y te falló, o con una que te ganó por su forma de tratarte, aunque costara más? En serio quiero leer tu historia.",
      },
    ],
  },
  {
    slug: "los-cmos-europeos-ya-eligieron",
    img: "/brand/blog/cover-mckinsey.jpg",
    date: "22 de septiembre de 2026",
    dateISO: "2026-09-22",
    readMinutes: 4,
    cat: "Tendencias",
    keywords: ["branding", "marketing", "inteligencia artificial", "estrategia de marca", "CMO"],
    title: "Los CMOs europeos ya eligieron: el branding le ganó a la IA",
    excerpt:
      "500 líderes de marketing pusieron la **construcción de marca** por encima de la inteligencia artificial. Cuando todo es incierto, la marca es donde la gente busca certeza.",
    body: [
      {
        type: "p",
        text: "McKinsey acaba de encuestar a 500 líderes de marketing en catorce industrias de Europa para su reporte State of Marketing Europe 2026. Les preguntó cuál era su prioridad número uno para este año. La respuesta no fue la inteligencia artificial generativa ni la agéntica —esa quedó en el puesto 17 de 20—. La respuesta fue el **branding**.",
      },
      {
        type: "p",
        text: "Sorprende, y con razón. En un momento en que cada conversación de marketing parece obligada a mencionar la inteligencia artificial, que quinientos CMOs coloquen la construcción de marca por encima de la tecnología dice algo importante sobre hacia dónde está mirando de verdad la industria cuando nadie está actuando para la foto.",
      },
      {
        type: "p",
        text: "Esto es algo que llevo años diciendo, y ver que quinientos CMOs lo confirman con datos se siente menos como sorpresa y más como alivio: una marca es una promesa que vive en la mente de las personas, no una campaña ni una herramienta. Cuando el terreno se vuelve incierto, las personas y las empresas gravitan hacia lo que ya reconocen y en lo que ya confían. La incertidumbre no debilita el valor del significado. Lo hace más necesario.",
      },
      {
        type: "quote",
        text: "Cuando todo se vuelve incierto, la marca deja de ser una línea de presupuesto y se convierte en el lugar donde la gente busca certeza.",
      },
      {
        type: "p",
        text: "El reporte recupera la investigación de Binet y Field, ya clásica, que sitúa la proporción ideal entre construcción de marca de largo plazo y activación de ventas de corto plazo en 60:40. La mayoría de los equipos, dice McKinsey, opera muy por debajo de ese nivel — atrapados en el ciclo del resultado inmediato, aunque sepan que no es ahí donde se construye valor duradero.",
      },
      {
        type: "p",
        text: "Esto tampoco es una historia contra la IA. El propio reporte lo aclara: la IA está acelerando la ejecución creativa, comprimiendo tiempos y costos. Pero acelerar la ejecución no es lo mismo que resolver la estrategia. La IA puede producir más contenido en menos tiempo. No puede decidir, por ti, qué es lo que tu marca debería significar.",
      },
      {
        type: "p",
        text: "Que quinientos CMOs europeos hayan llegado a la misma conclusión no es casualidad. Es una corrección de rumbo. Y como toda corrección de rumbo bien hecha, no rechaza la herramienta nueva: simplemente recuerda cuál es la pregunta que la herramienta no puede responder por ti.",
      },
    ],
  },
  {
    slug: "2800-millones-no-compraron-un-logo",
    img: "/brand/blog/cover-fifa-sponsorship.jpg",
    date: "15 de septiembre de 2026",
    dateISO: "2026-09-15",
    readMinutes: 4,
    cat: "Influencia",
    keywords: ["patrocinio de marca", "branding", "marketing deportivo", "FIFA Mundial 2026", "influencia de marca"],
    title: "$2,800 millones no compraron un logo. Compraron un lugar en la memoria",
    excerpt:
      "La **relevancia de marca** vence a la visibilidad. El presupuesto compra el escenario; la estrategia decide qué recuerdo dejar en él.",
    body: [
      {
        type: "p",
        text: "Barron's proyectó los ingresos de patrocinio de la FIFA para el Mundial 2026 en 2,800 millones de dólares, casi mil millones más que en el torneo anterior. Es una cifra que invita a una pregunta simple: ¿qué compraron exactamente esas marcas con ese dinero? Forbes lo dice sin rodeos: no fue un logo.",
      },
      {
        type: "p",
        text: "Lo que sí compraron fue acceso. Fan fests activos en trece ciudades sede que ya superan los dos millones de visitantes. adidas montando watch parties y torneos en cinco ciudades. Bank of America entregando bandas personalizadas. Home Depot construyendo zonas DIY que cambian según la cultura de cada ciudad. Ninguna activación se parece a la otra, y esa es exactamente la razón por la que funcionan.",
      },
      {
        type: "p",
        text: "Hay una ley de marketing que explica esto mejor que cualquier cifra de patrocinio: la ley de Byron Sharp de que la relevancia vence a la visibilidad. Un logo en una valla es visible. Una banda personalizada que un aficionado se lleva a casa, se recuerda. La diferencia no es de presupuesto — es de decisión estratégica sobre qué tipo de recuerdo quiere dejar la marca.",
      },
      { type: "quote", text: "La relevancia vence a la visibilidad." },
      {
        type: "p",
        text: "Esto no es exclusivo de marcas con presupuestos de miles de millones. Es una lógica que se traduce a cualquier escala: patrocinar un evento local, activar un stand en una feria, aparecer en la conversación de un lanzamiento ajeno. La pregunta de fondo es la misma: ¿estamos comprando un espacio para que nos vean, o un momento que alguien va a recordar?",
      },
      {
        type: "p",
        text: "Unilever activó ahí su patrocinio deportivo más grande en la historia de la marca — no como una campaña de un mes, sino como una apuesta construida sobre meses de anticipación pública. El patrocinio de un evento mundial no se gana el día del partido. Se construye en la espera, en cada activación que ocurre antes del primer silbatazo.",
      },
      {
        type: "p",
        text: "Para cualquier marca, grande o pequeña, la lección es la misma: el presupuesto compra el escenario. La estrategia — saber qué recuerdo dejar en ese escenario — es lo que realmente compra un lugar en la memoria de alguien.",
      },
    ],
  },
  {
    slug: "lo-que-gap-entendio-de-hailey-bieber",
    img: "/brand/blog/cover-gap-hailey.jpg",
    date: "8 de septiembre de 2026",
    dateISO: "2026-09-08",
    readMinutes: 3,
    cat: "Estrategia de marca",
    keywords: ["branding", "colaboraciones de marca", "marketing de influencers", "estrategia de marca"],
    title: "Lo que Gap entendió de Hailey Bieber que casi ninguna marca entiende",
    excerpt:
      "Prestar un rostro es una decisión de medios; prestar criterio es una **decisión estratégica de marca** — y solo una construye marca a largo plazo.",
    body: [
      {
        type: "p",
        text: "Gap lanzó el 16 de julio 'The Hailey Jean', una cápsula de dos siluetas de mezclilla junto a Hailey Bieber. En cuestión de horas se agotó en tienda y en línea, y los titulares hablaron de una histeria genuina alrededor de un jean de menos de 100 dólares. Lo fácil es leer esto como una historia de fama: una modelo con millones de seguidores presta su nombre, la marca vende. Pero esa lectura se queda corta, y es justo lo que me hizo detenerme en lo que Gap decidió meses antes de que la campaña saliera al aire.",
      },
      {
        type: "p",
        text: "Bieber no solo posó para las fotos. Participó en el diseño de las siluetas, en el surtido de la colección y en el mensaje con el que se comunicó. Esa diferencia —entre prestar un rostro y prestar criterio— es la que, para mí, separa a una colaboración que se olvida en tres semanas de una que construye marca a largo plazo.",
      },
      {
        type: "p",
        text: "Y aquí está lo que más me interesa como estratega: contratar a alguien famoso para que aparezca en una campaña es una decisión de medios. Invitar a esa persona a decidir contigo —qué se fabrica, cómo se vende, qué se dice— es una decisión estratégica. Solo una de las dos construye algo que sobrevive a la campaña.",
      },
      {
        type: "quote",
        text: "Una colaboración que solo presta una cara se olvida en semanas. Una que presta criterio, se vuelve parte de la historia de la marca.",
      },
      {
        type: "p",
        text: "Hay otro detalle que casi nadie menciona: Bieber ya vestía así —denim relajado, siluetas noventeras— antes de que existiera un contrato. La colección no le queda bien porque la viste una celebridad. Le queda bien porque es, literalmente, su estilo real, traducido a producto. Y eso, para mí, es la prueba de que lo visual, lo verbal y lo que vive la gente tienen que decir la misma verdad, o la audiencia lo nota de inmediato.",
      },
      {
        type: "p",
        text: "La lección para cualquier marca que esté pensando en su próxima cara visible no es 'consigue a alguien famoso'. Es más incómoda que eso: si vas a prestar la imagen de alguien, presta también un espacio real en la decisión. Lo demás es solo publicidad con un rostro conocido encima, y esa fórmula, tarde o temprano, deja de funcionar.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/** Strips the `**bold**` markup used in body/excerpt text, for contexts that render plain text only (meta descriptions, JSON-LD, OG tags). */
export function plainText(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}
