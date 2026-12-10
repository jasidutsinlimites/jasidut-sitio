/* ==========================================================================
   DATOS DEL SITIO — Jasidut Sin Límites
   --------------------------------------------------------------------------
   Casi todo lo que se cambia a menudo está en ESTE archivo:
   correos, cuenta de PayPal, libros, precios, enlaces de pago.
   Los textos fijos de cada página están en su archivo .html.
   ========================================================================== */

const CONFIG = {
  // Cuenta de PayPal que recibe donaciones, patrocinios y compras sin enlace propio.
  paypalEmail: "info@4ctrade.com",

  // Correo que recibe los avisos de contacto, dedicatorias y suscripciones.
  // La primera vez que alguien use un formulario, FormSubmit manda a este correo
  // un email de activación: hay que abrirlo y confirmar UNA vez.
  correoAvisos: "jasidutsinlimites@gmail.com",

  // Dirección pública del sitio (se usa para las páginas de regreso de PayPal).
  dominio: "https://jasidutsinlimites.com",
};

/* --------------------------------------------------------------------------
   LIBROS PUBLICADOS (página principal, sección "Para beber de la Fuente")
   -------------------------------------------------------------------------- */
const LIBROS_PUBLICADOS = [
  {
    titulo: "En las sendas de los Jasidim",
    tituloHebreo: "",
    autor: "Rabino Yoel Kahn",
    descripcion:
      "En estas páginas, el Rab Yoel Kahn de bendita memoria comparte historias, ideas y enseñanzas que revelan la profundidad y la belleza del Jasidut: la humildad, la conexión con el Rebe, el refinamiento personal y la búsqueda de una vida con propósito. A través de relatos llenos de sabiduría y calidez, este es un libro para quienes desean crecer, inspirarse y descubrir cómo las enseñanzas eternas del Jasidut pueden iluminar la vida cotidiana.",
    portada: "/img/sendas-jasidim.png",
    enlaceAmazon: "https://www.amazon.com/-/es/gp/product/B0H6PKMXS1",
  },
  {
    titulo: "Hamoadim BaJasidut — La Visión Jasídica de las Festividades",
    tituloHebreo: "",
    autor: "Rabino Yoel Kahn",
    descripcion:
      "Una mirada profunda y transformadora sobre las festividades del calendario judío a la luz de la sabiduría jasídica de Jabad-Lubavitch. A través de un análisis rico en fuentes del Zohar, el Midrash, la Halajá y el Jasidut, este libro revela la dimensión interior y espiritual de cada festividad y la transforma en una experiencia vivencial. Un libro para estudiar, reflexionar y vivir el calendario judío de una manera completamente nueva.",
    portada: "/img/hamoadim-bajasidut.png",
    enlaceAmazon: "https://www.amazon.com/-/es/Hamoadim-BaJasidut-Jas%C3%ADdica-Festividades-Jasidut/dp/B0H7LZPPTS",
  },
];

/* --------------------------------------------------------------------------
   LIBRO EN PATROCINIO (sección "Dedica un libro a alguien especial" y /dedicar)
   Si ya se publicó, poner publicado: true y se ocultan las opciones de pago.
   -------------------------------------------------------------------------- */
const LIBRO_PATROCINIO = {
  titulo: "Hitvaadut — Encuentros de inspiración y transformación",
  tituloHebreo: "התוועדות",
  autor: "Rabino Yosef Itzjak Jacobson",
  descripcion:
    "Este libro reúne enseñanzas del rabino Yosef Itzjak Jacobson sobre las festividades judías, presentadas desde la profundidad del Jasidut y conectadas con la vida cotidiana. A través de ideas, relatos y ejemplos cercanos, invita al lector a ir más allá de una vivencia externa o rutinaria del judaísmo, para descubrir en cada festividad una experiencia auténtica de encuentro con la Divinidad. Sus palabras iluminan los desafíos espirituales de nuestra generación y muestran cómo la verdad de Di-s puede dejar de ser una idea abstracta para convertirse en una realidad viva, personal y transformadora.",
  portada: "/img/hitvaadut-portada.png",
  publicado: false,
};

const NIVELES_PATROCINIO = [
  { id: "patrocinador-especial", nombre: "Patrocinador Especial", monto: 3600, ancho: true,
    recompensa: "Reconocimiento destacado como patrocinador principal y dedicatoria especial." },
  { id: "pagina-completa", nombre: "Página Completa", monto: 1000,
    recompensa: "Dedicatoria personalizada en página completa." },
  { id: "media-pagina", nombre: "Media Página", monto: 500,
    recompensa: "Dedicatoria personalizada en media página." },
  { id: "tercio-pagina", nombre: "Un Tercio de Página", monto: 360,
    recompensa: "Dedicatoria personalizada en un tercio de página." },
  { id: "participacion", nombre: "Participación", monto: 180,
    recompensa: "Nombre incluido en la lista de patrocinadores de la obra." },
  { id: "otro-monto", nombre: "Otro monto", monto: 0, ancho: true,
    recompensa: "Si prefieres aportar una cantidad distinta a las propuestas, elige libremente el monto que desees." },
];

/* --------------------------------------------------------------------------
   PROMOCIÓN HEY TEVET (página /heytevet)
   - pagoUrl: enlace de pago de PayPal ya creado. Si se deja vacío (""), el
     botón cobra el precioUSD con la cuenta de CONFIG.paypalEmail.
   -------------------------------------------------------------------------- */
const PROMO_HEY_TEVET = {
  vigencia: "Promoción Hey Tevet — válida hasta el martes 15 de diciembre de 2026 (5 de Tevet)",
  envio: "Envío GRATIS a Panamá",
  descuento: "-25%",
};

const DESCRIPCION_SLAVATITZKI = "Sus hitvaaduiot son conocidas por ser una experiencia cautivadora. Lo que las hace especiales es la fascinante combinación entre la profundidad de sus contenidos y una presentación cálida y fluida, que enriquece las ideas jasídicas con abundantes historias y ejemplos de la vida cotidiana.\n\nUna hitvaadut no busca solamente ampliar nuestros conocimientos ni brindarnos un momento agradable. Cuando venimos a una hitvaadut, venimos a aprender y a comprender, pero también a despertar, a formarnos y a transformarnos.\n\nSi estás listo, estás invitado a sumarte a la hitvaadut.";

const LIBROS_HEY_TEVET = [
  {
    sku: "JSL-HAM",
    titulo: "Hamoadim BaJasidut — La Visión Jasídica de las Festividades",
    autor: "R. Yoel Kahn",
    descripcion:
      "Una mirada profunda y transformadora sobre las festividades del calendario judío a la luz de la sabiduría jasídica de Jabad-Lubavitch. A través de un análisis rico en fuentes del Zohar, el Midrash, la Halajá y el Jasidut, este libro revela la dimensión interior y espiritual de cada festividad, permitiendo descubrirlas desde una perspectiva novedosa, profunda y enriquecedora. Con un enfoque claro y bien estructurado, la obra no solo explica las festividades: las transforma en una experiencia interior. Un libro para estudiar, reflexionar y vivir el calendario judío de una manera completamente nueva.",
    portada: "/img/1-hamoadim.jpg",
    precioUSD: 38, precioAntes: 51,
    pagoUrl: "https://www.paypal.com/ncp/payment/XNSYCV3F39AAJ",
  },
  {
    sku: "JSL-SEN",
    titulo: "En las Sendas de los Jasidim (Bedarkei)",
    autor: "Rabino Yoel Kahn",
    descripcion:
      "En estas páginas, el Rab Yoel Kahn de bendita memoria, comparte historias, ideas y enseñanzas que revelan la profundidad y la belleza del Jasidut. Aprenderás sobre la humildad, la conexión con el Rebe, el refinamiento personal y la búsqueda de una vida con propósito, mientras te sumerges en relatos llenos de sabiduría, calidez y profundidad espiritual. Un libro para quienes desean crecer, inspirarse y descubrir cómo las enseñanzas eternas del Jasidut pueden iluminar la vida de cada día.",
    portada: "/img/2-bedarkei-sendas.jpg",
    precioUSD: 35, precioAntes: 47,
    pagoUrl: "https://www.paypal.com/ncp/payment/7PTRKFDXPLDF2",
  },
  {
    sku: "JSL-KUN",
    titulo: "Kuntres Iniana Shel Torát HaJasidut — La Naturaleza y el Sentido Esencial de la Enseñanza Jasídica",
    autor: "Con los comentarios del Rabino Yoel Kahn",
    descripcion:
      "¿Qué es realmente el Jasidut? ¿Cuál es su esencia y por qué está íntimamente vinculado con la llegada del Mashiaj? En esta obra fundamental, el Rebe de Lubavitch revela que el Jasidut no es simplemente una enseñanza espiritual, sino la dimensión esencial de la Torá, su Yejidá, capaz de iluminar y transformar todos los aspectos de la existencia. Esta edición, enriquecida con los profundos y esclarecedores comentarios de Rabí Yoel Kahn, destacado expositor de las enseñanzas del Rebe, permite adentrarse con mayor claridad en los conceptos fundamentales de esta extraordinaria obra. Una lectura imprescindible para comprender la esencia, la profundidad y la misión del Jasidut en la preparación del mundo para la Redención Verdadera y Completa.",
    portada: "/img/3-kuntres-iniana.jpg",
    precioUSD: 35, precioAntes: 47,
    pagoUrl: "https://www.paypal.com/ncp/payment/24A2VU3U8VYAE",
  },
  {
    sku: "JSL-HT1",
    titulo: "Hitvaadut — Encuentros de inspiración y transformación (Tomo 1)",
    autor: "Rabi Yosef Itzjak Jacobson",
    descripcion:
      "Buenas noticias: es posible liberarse de las emociones oscuras que nos paralizan, de los pensamientos que debilitan el espíritu, del miedo y de la inseguridad. No importa cuánto tiempo hayan habitado en nuestro interior ni cuán profundamente hayan echado raíces. Así como un campo sembrado de manera incorrecta puede volver a florecer, también el alma —con la ayuda del Altísimo— puede renovarse y dar fruto nuevamente. Este libro ofrece una mirada profunda y esperanzadora sobre la capacidad del ser humano de sanar, reconstruirse y reencontrarse con su verdadera esencia.",
    portada: "/img/4-jacobson-tomo-1.jpg",
    precioUSD: 25, precioAntes: 33,
    pagoUrl: "https://www.paypal.com/ncp/payment/7XB8PBFLHULR4",
  },
  {
    sku: "JSL-HT2",
    titulo: "Hitvaadut — Las Festividades (Tomo 2)",
    autor: "Rabi Yosef Itzjak Jacobson",
    descripcion:
      "En este segundo volumen de Hitvaadut, el Rabino Yosef Itzjak Jacobson nos invita a descubrir el significado profundo de las Festividades del calendario judío a la luz del Jasidut. A través de relatos, reflexiones y enseñanzas profundas, el autor revela cómo cada festividad constituye una oportunidad de crecimiento personal, renovación espiritual y conexión con Di-s. Una obra que nos invita no solo a comprender las festividades, sino a vivirlas y dejarnos transformar por ellas.",
    portada: "/img/5-jacobson-tomo-2.jpg",
    precioUSD: 25, precioAntes: 33,
    pagoUrl: "https://www.paypal.com/ncp/payment/5ZTZ2G6S7J3TC",
  },
  {
    sku: "JSL-SL1",
    titulo: "Hitvaaduiot — Parte 1",
    autor: "Rabino Shabtai Slavatitzki",
    descripcion: "Nuevo libro de la serie de hitvaaduiot con el Rabino Shabtai Slavatitzki, emisario del Rebe de Lubavitch en Bélgica, publicado en español en dos partes; esta es la Parte 1.\n\n" + DESCRIPCION_SLAVATITZKI,
    portada: "/img/hitvaadut-slavatitzki.png",
    precioUSD: 25, precioAntes: 33,
    pagoUrl: "",
  },
  {
    sku: "JSL-SL2",
    titulo: "Hitvaaduiot — Parte 2",
    autor: "Rabino Shabtai Slavatitzki",
    descripcion: "Nuevo libro de la serie de hitvaaduiot con el Rabino Shabtai Slavatitzki, emisario del Rebe de Lubavitch en Bélgica, publicado en español en dos partes; esta es la Parte 2.\n\n" + DESCRIPCION_SLAVATITZKI,
    portada: "/img/hitvaadut-slavatitzki.png",
    precioUSD: 25, precioAntes: 33,
    pagoUrl: "",
  },
  {
    sku: "JSL-CON",
    titulo: "Conceptos Jasídicos — Suguiot BaJasidut",
    autor: "R. Yoel Kahn",
    descripcion:
      "Esta obra representa una selección de capítulos del original en hebreo, Suguiot baJasidut. Aquí figuran conceptos fundamentales de la filosofía jasídica de manera profunda y transformadora. A través de sus páginas descubrirás la verdadera unicidad de Di-s y cómo toda la existencia se encuentra anulada e integrada en Su infinita Presencia. Aprenderás sobre la Teshuvá como el retorno del alma a su esencia más pura, el vínculo intrínseco e indestructible entre el judío y Di-s, y el profundo significado de Ahavat Israel, uno de los pilares más esenciales de la Torá. Un libro que invita a expandir la conciencia, fortalecer la conexión espiritual y descubrir la dimensión más profunda del alma judía.",
    portada: "/img/6-conceptos-jasidicos.jpg",
    precioUSD: 20, precioAntes: 27,
    pagoUrl: "https://www.paypal.com/ncp/payment/2R379GREZHJ68",
  },
];

/* --------------------------------------------------------------------------
   DONACIONES AL PROYECTO (bloque "Apoyá el proyecto" en /heytevet y /socios)
   -------------------------------------------------------------------------- */
const MONTOS_RAPIDOS = [18, 36, 54, 100];
const DURACIONES_MENSUALES = [
  { meses: 3, texto: "3 meses" },
  { meses: 6, texto: "6 meses" },
  { meses: 12, texto: "12 meses" },
  { meses: 0, texto: "Sin fecha de fin (hasta que lo canceles)" },
];
