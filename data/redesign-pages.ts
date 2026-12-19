export type RedesignCard = {
  title: string;
  description?: string;
  image?: number;
  imageAlt?: string;
  items?: string[];
  price?: string;
  label?: string;
};

export type RedesignSection = {
  kind: "cards" | "features" | "steps" | "split" | "plans" | "faq" | "contact";
  id?: string;
  title: string;
  description?: string;
  cards?: RedesignCard[];
  image?: number;
  imageAlt?: string;
  points?: string[];
  theme?: "light" | "white" | "blue";
};

export type RedesignPageData = {
  slug: string;
  brand: string;
  title: string;
  description: string;
  heroImage: number;
  heroImageAlt: string;
  heroCta: string;
  heroMessage: string;
  heroTarget?: string;
  secondaryCta?: { label: string; href: string };
  sections: RedesignSection[];
  metadataTitle: string;
  metadataDescription: string;
};

export const redesignPages = {
  agenda: {
    slug: "agenda-rentable",
    brand: "Agenda Rentable",
    title: "Llena tu agenda con más clientes.",
    description: "Atrae nuevos clientes y automatiza tus reservas con publicidad digital.",
    heroImage: 2,
    heroImageAlt: "Agenda digital de una empresa con citas y reservas confirmadas",
    heroCta: "Quiero una agenda rentable",
    heroMessage: "Hola, quiero información sobre Agenda Rentable para mi empresa.",
    heroTarget: "#contacto",
    secondaryCta: { label: "Conocer cómo funciona", href: "#sistema" },
    metadataTitle: "Agenda Rentable | Más clientes y reservas | Expándete Más",
    metadataDescription: "Conecta publicidad digital, una página de agendamiento y automatización de WhatsApp para generar y confirmar más citas.",
    sections: [
      { kind: "cards", id: "sectores", title: "¿Tu empresa trabaja con citas o reservas?", description: "Diseñado para empresas que convierten consultas en citas, reservas o atenciones.", cards: [
        { title: "Salud y atención especializada", description: "Clínicas, consultorios y centros médicos.", image: 3, imageAlt: "Clínicas, consultorios y centros médicos" },
        { title: "Estética y bienestar", description: "Centros estéticos, nutrición y bienestar.", image: 4, imageAlt: "Servicios de estética y bienestar" },
        { title: "Servicios profesionales", description: "Asesorías, consultorías y servicios especializados.", image: 5, imageAlt: "Servicios profesionales y asesorías" },
        { title: "Empresas con reservas", description: "Turismo, hospedajes y otros servicios programados.", image: 6, imageAlt: "Turismo, hospedajes y servicios con reservas" },
      ] },
      { kind: "steps", id: "sistema", theme: "blue", title: "Un sistema que conecta la publicidad con tus reservas.", description: "Integramos cada etapa para convertir oportunidades comerciales en citas que sí se realizan.", cards: [
        { title: "Planificación estratégica", description: "Definimos campañas y objetivos comerciales.", image: 10, imageAlt: "Planificación estratégica de campañas" },
        { title: "Producción publicitaria", description: "Creamos videos y diseños para atraer clientes.", image: 11, imageAlt: "Producción de anuncios y videos" },
        { title: "Conversión en citas", description: "Una página de agendamiento facilita las reservas.", image: 12, imageAlt: "Página web para agendar citas" },
        { title: "Automatización por WhatsApp", description: "La inteligencia artificial confirma y recuerda las citas.", image: 13, imageAlt: "Automatización de confirmación por WhatsApp" },
        { title: "Cita efectuada", description: "El cliente llega puntual y la atención se concreta.", image: 14, imageAlt: "Cliente asistiendo a una cita confirmada" },
      ] },
      { kind: "split", title: "Tu landing page, preparada para generar citas.", description: "Creamos una página donde tus clientes conocen tus servicios, consultan horarios disponibles y reservan en línea.", image: 19, imageAlt: "Vista previa de una página de agendamiento para un centro de bienestar", points: ["Presentación profesional de tus servicios", "Calendario con horarios disponibles", "Reservas en línea desde cualquier dispositivo", "Optimización continua para mejorar los agendamientos"] },
      { kind: "split", theme: "blue", title: "Automatiza la confirmación y el seguimiento de tus citas.", description: "Un asistente conectado a WhatsApp confirma las reservas y envía recordatorios para que tus clientes no olviden sus citas.", image: 20, imageAlt: "Panel de gestión y conversaciones automatizadas por WhatsApp", points: ["Confirmación automática con fecha y hora", "Recordatorio programado antes de cada cita", "Comunicación controlada y respetuosa con los horarios"] },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Qué incluye el servicio Agenda Rentable?", description: "Integra planificación y administración de campañas, producción de videos y diseños, una landing page optimizada, sistema de agendamiento, confirmaciones y recordatorios por WhatsApp e informe mensual." },
        { title: "¿Cómo funciona la página de agendamiento?", description: "Recibe visitantes de tus campañas, presenta tus servicios y facilita las reservas mediante un calendario o formulario integrado. También analizamos su uso para mejorar los resultados." },
        { title: "¿Cómo confirma y recuerda las citas el agente de WhatsApp?", description: "Cuando se registra una cita, envía la confirmación con fecha y hora y un recordatorio tres horas antes, respetando los horarios establecidos." },
        { title: "¿La inversión publicitaria está incluida?", description: "No. El presupuesto de Meta Ads se paga directamente a la plataforma y se define según los objetivos de tu empresa." },
        { title: "¿Qué sucede después de contratar?", description: "Empezamos con una reunión estratégica para conocer tus servicios, definir el público, planificar las piezas publicitarias y conectar el agendamiento con WhatsApp." },
      ] },
      { kind: "contact", id: "contacto", title: "Hagamos que más clientes reserven una cita.", description: "Cuéntanos cómo funciona hoy la atención de tu empresa y te orientamos sobre el sistema de agendamiento adecuado." },
    ],
  },
  afina: {
    slug: "afina",
    brand: "Afina · Capacitación y desarrollo",
    title: "Tu equipo tiene potencial. Ayúdalo a dar lo mejor.",
    description: "Talleres presenciales a medida. Evaluamos el nivel de tu equipo y armamos el plan exacto para mejorar su desempeño y los resultados de tu empresa.",
    heroImage: 2,
    heroImageAlt: "Facilitador guiando un taller presencial para un equipo empresarial",
    heroCta: "Agendar reunión",
    heroMessage: "Hola, quiero información sobre Afina y sus programas de capacitación para mi equipo.",
    heroTarget: "#solicitar-informacion",
    secondaryCta: { label: "Ver programas", href: "#programas" },
    metadataTitle: "Afina | Capacitación y desarrollo de equipos | Expándete Más",
    metadataDescription: "Desarrolla el potencial de tu equipo con talleres presenciales de ventas, servicio al cliente, comunicación y liderazgo en la región San Martín.",
    sections: [
      { kind: "cards", id: "programas", title: "Programas de formación presencial", description: "Armamos tu programa según tus necesidades y lo que buscas lograr. Comenzamos con un diagnóstico.", cards: [
        { title: "De la consulta al cierre", description: "Convierte más cotizaciones en ventas cerradas sin perder clientes por falta de seguimiento.", image: 3, imageAlt: "Taller de ventas y negociación para equipos comerciales" },
        { title: "Construyendo experiencias memorables", description: "Logra clientes que vuelvan, te recomienden y elijan tu atención frente a la competencia.", image: 4, imageAlt: "Taller presencial de servicio al cliente" },
        { title: "De la comunicación a la acción", description: "Ordena tus áreas para cumplir acuerdos, evitar errores repetidos y trabajar con claridad.", image: 5, imageAlt: "Equipo coordinando tareas en un taller de comunicación" },
        { title: "El ADN de un gran equipo", description: "Forma líderes que guíen con firmeza y ordenen el día a día sin depender de ti en todo.", image: 6, imageAlt: "Capacitación de liderazgo y cultura organizacional" },
      ] },
      { kind: "steps", theme: "blue", title: "Cómo armamos tu programa", description: "Primero medimos el nivel de tu equipo. Luego definimos las sesiones que necesita.", cards: [
        { title: "Diagnóstico inicial", description: "Evaluamos a tu equipo antes de empezar.", image: 7, imageAlt: "Evaluación inicial de las necesidades del equipo" },
        { title: "Plan a medida", description: "Definimos cuántas sesiones necesitas.", image: 8, imageAlt: "Plan de sesiones personalizado para una empresa" },
        { title: "Talleres en práctica", description: "Sesiones presenciales con casos de tu negocio.", image: 9, imageAlt: "Colaboradores practicando en un taller" },
        { title: "Impacto en tu negocio", description: "Más cierres, mejor atención y orden diario.", image: 10, imageAlt: "Equipo aplicando lo aprendido en su trabajo" },
      ] },
      { kind: "contact", id: "solicitar-informacion", title: "Agenda tu reunión de claridad", description: "Déjanos tus datos para coordinar una reunión y definir la mejor ruta para tu equipo.", points: ["Las áreas que tu empresa necesita fortalecer", "Cómo funciona el diagnóstico y el plan a medida", "Alcance, fechas y propuesta de inversión"] },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Los talleres son presenciales en la región San Martín?", description: "Sí. En esta etapa todos los talleres de AFINA se realizan de manera presencial en la región San Martín, con dinámicas y casos reales." },
        { title: "¿Pueden dictar el taller dentro de nuestra empresa?", description: "Sí. Podemos trabajar en tus instalaciones si cuentas con un espacio cómodo, o coordinar una sala equipada en la región San Martín." },
        { title: "¿Cuántas personas pueden participar?", description: "Trabajamos con grupos pequeños desde cuatro colaboradores hasta equipos de veinte o más personas, dividiendo por áreas cuando es necesario." },
        { title: "¿Adaptan los ejemplos a nuestro rubro?", description: "Sí. Antes de cada sesión conocemos tus productos, clientes y retos para preparar ejercicios aplicables a tu negocio." },
      ] },
    ],
  },
  crea: {
    slug: "crea",
    brand: "CREA · Gestión empresarial",
    title: "El crecimiento de tu empresa comienza con una mejor dirección.",
    description: "Atrévete a crear una empresa organizada, rentable y autónoma.",
    heroImage: 2,
    heroImageAlt: "Crecimiento empresarial escalable con indicadores y una trayectoria ascendente",
    heroCta: "Quiero crearla",
    heroMessage: "Hola, quiero agendar una reunión para conocer cómo CREA puede ayudar a ordenar y hacer crecer mi empresa.",
    heroTarget: "#contacto",
    secondaryCta: { label: "Conocer el método CREA", href: "#sistema" },
    metadataTitle: "CREA | Gestión empresarial para crecer con orden | Expándete Más",
    metadataDescription: "Ordena la dirección, las finanzas, las ventas, las operaciones y la tecnología de tu empresa con el método CREA.",
    sections: [
      { kind: "cards", title: "Tu empresa está creciendo. ¿Tu gestión está preparada para sostener ese crecimiento?", description: "CREA ayuda a empresas que quieren tomar mejores decisiones y operar con claridad.", cards: [
        { title: "Empresas en crecimiento", description: "Ordena la gestión y prepara la estructura para sostener el crecimiento.", image: 4, imageAlt: "Equipo empresarial planificando objetivos y procesos" },
        { title: "Menos dependencia del dueño", description: "Distribuye las responsabilidades y reduce la sobrecarga en la dirección.", image: 5, imageAlt: "Empresario revisando responsabilidades de gestión" },
        { title: "Más control y autonomía", description: "Mejora la productividad con procesos, herramientas y tecnología.", image: 6, imageAlt: "Herramientas digitales para controlar la gestión de una empresa" },
      ] },
      { kind: "split", theme: "blue", title: "¿Es tu caso? Toma acción y cámbialo.", description: "Las decisiones importantes siguen dependiendo de ti. Vendes, pero no sabes si la empresa está siendo rentable. Tu equipo trabaja, pero necesita que le recuerdes cada tarea.", image: 3, imageAlt: "Empresa construyendo una estructura de gestión para crecer", points: ["Más claridad en las decisiones", "Marketing y ventas conectados con resultados", "Responsabilidades y procesos definidos", "Tecnología aplicada a las necesidades reales"] },
      { kind: "cards", id: "sistema", title: "CREA conecta todo lo que tu empresa necesita para funcionar mejor.", description: "Un sistema de gestión integral que organiza las áreas clave de tu negocio.", cards: [
        { title: "Dirección empresarial", description: "Estrategia y liderazgo.", image: 9, imageAlt: "Dirección empresarial y liderazgo" },
        { title: "Gestión financiera", description: "Control y rentabilidad.", image: 10, imageAlt: "Gestión financiera de una empresa" },
        { title: "Gestión comercial", description: "Marketing y ventas.", image: 11, imageAlt: "Estrategia de marketing y ventas" },
        { title: "Gestión operativa", description: "Procesos y productividad.", image: 12, imageAlt: "Procesos y operaciones empresariales" },
        { title: "Tecnología e IA", description: "Automatización e integración.", image: 13, imageAlt: "Tecnología e inteligencia artificial para empresas" },
      ] },
      { kind: "steps", theme: "light", title: "Un proceso para construir una empresa autónoma y escalable.", description: "Acompañamos a la gerencia y al equipo clave para que cada mejora se aplique en el trabajo diario.", cards: [
        { title: "Diagnóstico empresarial", description: "Conocemos la situación e identificamos oportunidades de mejora." },
        { title: "Diseño del sistema de gestión", description: "Diseñamos una estructura adaptada a las necesidades de tu empresa." },
        { title: "Implementación y transformación", description: "Incorporamos procesos, herramientas y nuevas formas de trabajo." },
        { title: "Seguimiento y control", description: "Revisamos avances e indicadores de funcionamiento." },
        { title: "Consolidación y autonomía", description: "Fortalecemos la estructura y las capacidades del equipo." },
      ] },
      { kind: "contact", id: "contacto", title: "Hablemos de tu empresa.", description: "Cuéntanos qué necesitas mejorar. Conversemos sobre cómo CREA puede ayudarte a ordenar y hacer crecer tu empresa.", points: ["Reunión de evaluación", "Orientación sobre el método CREA", "Propuesta de trabajo para tu empresa"] },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Qué es CREA y cómo ayuda a ordenar mi empresa?", description: "Es un servicio de gestión empresarial que estructura procesos, roles, indicadores y control financiero para que el negocio funcione con orden y previsibilidad." },
        { title: "¿Para qué tipo de empresas está diseñado?", description: "Está pensado para pequeñas y medianas empresas en crecimiento que venden de forma constante, pero necesitan más orden, seguimiento o apoyo en la dirección." },
        { title: "¿Cómo se realiza el acompañamiento?", description: "Trabajamos con sesiones prácticas de diagnóstico, diseño de herramientas de gestión y seguimiento con la gerencia y el equipo clave." },
        { title: "¿En cuánto tiempo se percibe mayor orden?", description: "Desde las primeras semanas definimos prioridades, responsabilidades e indicadores básicos para tomar decisiones con información útil." },
        { title: "¿Cómo solicito una asesoría inicial?", description: "Escríbenos para coordinar una reunión de evaluación y conversar sobre el principal desafío de tu empresa." },
      ] },
    ],
  },
  gym: {
    slug: "gimnasio-empresarial",
    brand: "Comunidad gratuita",
    title: "Entrena tu negocio cada semana en el Gimnasio Empresarial.",
    description: "Un espacio gratuito para aprender, resolver dudas y poner en práctica nuevas ideas junto a otros empresarios.",
    heroImage: 2,
    heroImageAlt: "Estudio del Gimnasio Empresarial preparado para transmisiones y podcast",
    heroCta: "Unirme gratis ahora",
    heroMessage: "Hola, quiero unirme a la comunidad gratuita del Gimnasio Empresarial.",
    heroTarget: "#unirme",
    secondaryCta: { label: "Ver recursos gratis", href: "/recursos-gratis" },
    metadataTitle: "Gimnasio Empresarial | Comunidad para hacer crecer tu negocio",
    metadataDescription: "Entrena tu negocio cada semana con transmisiones en vivo, podcast, contenido práctico y una comunidad gratuita de empresarios.",
    sections: [
      { kind: "cards", title: "Todo lo que recibes al unirte gratis", description: "Contenidos semanales y espacios directos para aplicar ideas en tu negocio.", cards: [
        { title: "Transmisiones en vivo", description: "Sesiones semanales para resolver dudas y tomar mejores decisiones.", image: 3, imageAlt: "Sesión en vivo desde el estudio del Gimnasio Empresarial" },
        { title: "Podcast y contenidos", description: "Episodios y cápsulas sobre gestión, ventas, finanzas y liderazgo.", image: 4, imageAlt: "Producción de podcast y contenidos de negocios" },
        { title: "Comunidad", description: "Canal informativo con enlaces a sesiones y nuevos contenidos.", image: 5, imageAlt: "Comunidad de empresarios compartiendo aprendizajes" },
      ] },
      { kind: "contact", theme: "blue", id: "unirme", title: "Únete gratis a la comunidad", description: "Entra al canal informativo del Gimnasio Empresarial y recibe avisos de sesiones, nuevos contenidos y recursos.", points: ["Acceso gratuito", "Sesiones semanales y contenido práctico", "Una comunidad para seguir aprendiendo"] },
    ],
  },
  impulso: {
    slug: "impulso-comercial",
    brand: "Impulso Comercial",
    title: "Haz que tus redes sociales generen más oportunidades de venta.",
    description: "Impulsa la presencia digital de tu empresa con videos y campañas publicitarias.",
    heroImage: 2,
    heroImageAlt: "Estrategia de publicidad digital y contenidos para impulsar las ventas de una empresa",
    heroCta: "Ver planes",
    heroMessage: "Hola, quiero información sobre los planes de gestión de redes sociales y publicidad.",
    heroTarget: "#planes",
    secondaryCta: { label: "Ver trabajos", href: "#proyectos" },
    metadataTitle: "Impulso Comercial | Publicidad y contenido para vender más",
    metadataDescription: "Gestión de redes sociales, producción audiovisual y campañas publicitarias para generar más oportunidades de venta.",
    sections: [
      { kind: "cards", id: "proyectos", title: "Producción audiovisual", description: "Videos publicitarios grabados para marcas y empresas.", cards: [
        { title: "D’Cecy Cafetería", description: "Contenido audiovisual para una marca local.", image: 5, imageAlt: "Video publicitario para D’Cecy Cafetería" },
        { title: "Corporación Romero", description: "Una presentación audiovisual para servicios profesionales.", image: 6, imageAlt: "Video publicitario para Corporación Romero" },
        { title: "Brigitte Podología", description: "Contenido de marca para conectar con nuevos pacientes.", image: 7, imageAlt: "Video publicitario para Brigitte Podología" },
        { title: "Tasty Chicken", description: "Piezas visuales para promocionar productos y ofertas.", image: 8, imageAlt: "Video publicitario para Tasty Chicken" },
      ] },
      { kind: "cards", theme: "blue", title: "Videos creativos generados con inteligencia artificial", description: "Ideas visuales para comunicar y promocionar tu empresa en redes sociales.", cards: [
        { title: "Anuncio comercial con IA", description: "Una propuesta audiovisual breve para comunicar tu oferta.", image: 9, imageAlt: "Ejemplo de anuncio comercial creado con inteligencia artificial" },
        { title: "Presentador virtual", description: "Presenta información con un personaje digital.", image: 10, imageAlt: "Ejemplo de presentador virtual creado con inteligencia artificial" },
      ] },
      { kind: "plans", id: "planes", title: "Planes de gestión de redes sociales y publicidad", description: "Incluye producción de piezas publicitarias, publicación en redes sociales, gestión de campañas y asesoría en tu proceso de ventas.", cards: [
        { title: "Plan 1 · Gestión de redes con videos IA", description: "12 piezas publicitarias al mes.", price: "S/ 700 / mes", items: ["Reunión inicial para definir objetivos de ventas", "Publicación de diseños y videos en redes sociales", "Gestión de campañas publicitarias", "2 videos con IA y 10 diseños publicitarios", "Informes de resultados"] },
        { title: "Plan 2 · Videos IA y grabación presencial", description: "14 piezas publicitarias al mes.", price: "S/ 950 / mes", label: "Más contenido", items: ["Reunión inicial para definir objetivos de ventas", "Publicación y gestión de campañas", "1 jornada de grabación presencial", "2 videos grabados y 1 video con IA", "11 diseños publicitarios e informes"] },
        { title: "Plan 3 · Gestión y producción completa", description: "17 piezas publicitarias al mes.", price: "S/ 1,500 / mes", items: ["Reunión inicial para definir objetivos de ventas", "Publicación y gestión de campañas", "1 jornada de grabación presencial", "3 videos grabados y 3 videos con IA", "11 diseños publicitarios e informes"] },
      ] },
      { kind: "cards", title: "¿Solo quieres videos para las redes sociales de tu empresa?", description: "Elige entre videos creados con inteligencia artificial o producción audiovisual presencial.", cards: [
        { title: "Videos creados con IA", description: "Videos publicitarios generados con inteligencia artificial.", items: ["3 videos · S/ 550", "5 videos · S/ 900", "8 videos · S/ 1,200"] },
        { title: "Producción audiovisual presencial", description: "Incluye guiones, grabación y edición en una jornada presencial.", items: ["2 videos · S/ 700", "4 videos · S/ 1,000", "6 videos · S/ 1,400"] },
      ] },
      { kind: "contact", id: "contacto", title: "Hagamos crecer tu empresa con publicidad digital.", description: "Cuéntanos sobre tu empresa y el plan que te interesa. Un asesor se comunicará contigo para conocer tus necesidades y orientarte." },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Qué incluyen los planes?", description: "Incluyen reunión de coordinación, publicación de diseños y videos, gestión de campañas e informes. Los planes con grabación suman una jornada presencial." },
        { title: "¿La inversión publicitaria está incluida?", description: "No. El presupuesto se paga directamente a las plataformas. Nos encargamos de configurarlo, optimizarlo y revisar los resultados." },
        { title: "¿Cómo se realiza la producción de contenido?", description: "Según el plan, producimos piezas con inteligencia artificial, grabamos videos de forma presencial y diseñamos anuncios para tus redes." },
        { title: "¿Aún no sé qué opción elegir?", description: "Conversemos sobre tu negocio y te orientamos para elegir la opción adecuada." },
      ] },
    ],
  },
  resources: {
    slug: "recursos-gratis",
    brand: "Biblioteca práctica",
    title: "Recursos gratis para ordenar y hacer crecer tu empresa.",
    description: "Encuentra guías prácticas para aplicar en tu negocio y avanzar con mayor claridad.",
    heroImage: 2,
    heroImageAlt: "Recursos de trabajo y guías prácticas para organizar una empresa",
    heroCta: "Ver catálogo",
    heroMessage: "Hola, quiero conocer los recursos gratuitos para mi empresa.",
    heroTarget: "#catalogo",
    secondaryCta: { label: "Conocer la comunidad", href: "/gimnasio-empresarial" },
    metadataTitle: "Recursos gratis para empresas | Expándete Más",
    metadataDescription: "Guías y recursos gratuitos sobre dirección, liderazgo, cliente ideal y ventas para aplicar en tu empresa.",
    sections: [
      { kind: "cards", id: "catalogo", title: "Elige el recurso que necesitas hoy", description: "Solicítalo gratis y te ayudaremos a encontrar el material adecuado para tu negocio.", cards: [
        { title: "Decisiones para avanzar", description: "Principios de enfoque, prioridades y dirección diaria.", image: 3, imageAlt: "Guía de decisiones y prioridades para empresas" },
        { title: "Liderazgo", description: "Principios de comunicación, delegación y acuerdos de equipo.", image: 4, imageAlt: "Guía práctica de liderazgo y comunicación" },
        { title: "Matriz para conocer a tu cliente ideal", description: "Una guía para definir a tu cliente ideal y tu propuesta de valor.", image: 5, imageAlt: "Matriz para definir al cliente ideal" },
        { title: "Ventas", description: "Claves de escucha activa, seguimiento responsable y cierre.", image: 6, imageAlt: "Guía práctica de ventas y seguimiento comercial" },
      ] },
      { kind: "cards", theme: "blue", title: "Da el siguiente paso en la Comunidad del Gimnasio Empresarial", description: "Un espacio gratuito donde empresarios y emprendedores entrenan su negocio cada semana.", cards: [
        { title: "Sesiones en vivo", description: "Espacios semanales de preguntas, análisis y criterio empresarial.", image: 7, imageAlt: "Sesión en vivo del Gimnasio Empresarial" },
        { title: "Contenido práctico", description: "Cápsulas y episodios sobre gestión, ventas y liderazgo.", image: 8, imageAlt: "Contenido empresarial práctico" },
        { title: "Comunidad activa", description: "Avisos de sesiones y una red de empresarios que siguen aprendiendo.", image: 9, imageAlt: "Comunidad de empresarios y emprendedores" },
      ] },
    ],
  },
  websites: {
    slug: "sitios-web",
    brand: "Sitios Web",
    title: "Tus redes sociales atraen. Tu sitio web impulsa más ventas.",
    description: "Convierte tus canales digitales en un espacio propio para presentar tu empresa, resolver dudas y generar oportunidades comerciales.",
    heroImage: 2,
    heroImageAlt: "Sitio web empresarial conectado con redes sociales y oportunidades de venta",
    heroCta: "Ver precios",
    heroMessage: "Hola, quiero información sobre el desarrollo de un sitio web para mi empresa.",
    heroTarget: "#planes",
    secondaryCta: { label: "Ver proyectos", href: "#proyectos" },
    metadataTitle: "Diseño de Sitios Web para Empresas | Expándete Más",
    metadataDescription: "Diseñamos sitios web corporativos, páginas de venta y webs institucionales adaptables a celulares y orientadas a generar oportunidades.",
    sections: [
      { kind: "cards", id: "proyectos", title: "Algunos proyectos que hemos desarrollado", cards: [
        { title: "Proyecto web corporativo", description: "Sitio institucional para presentar servicios, experiencia y canales de solicitud de propuestas.", image: 3, imageAlt: "Proyecto web corporativo en computadora portátil" },
        { title: "Proyecto web comercial", description: "Plataforma para recibir tráfico desde redes, explicar servicios y guiar al visitante al contacto.", image: 4, imageAlt: "Proyecto web comercial orientado a consultas" },
        { title: "Proyecto web institucional", description: "Arquitectura clara para programas, trayectoria y atención a postulantes.", image: 5, imageAlt: "Proyecto web institucional" },
      ] },
      { kind: "features", title: "Tu empresa necesita un espacio digital propio", description: "Las redes atraen; tu sitio web ordena tu propuesta y facilita el contacto.", cards: [
        { title: "Presencia profesional", description: "Proyecta solidez con un dominio propio que respalda tu marca." },
        { title: "Información organizada", description: "Ordena tus servicios y preguntas clave en un solo lugar." },
        { title: "Oportunidades comerciales", description: "Convierte visitas de redes y campañas en consultas reales." },
        { title: "Más confianza", description: "Resuelve dudas antes de la primera llamada y refuerza tu credibilidad." },
      ] },
      { kind: "cards", theme: "blue", title: "Desarrollamos sitios web según las necesidades de tu empresa", cards: [
        { title: "Web corporativa", description: "Presenta tu empresa, fortalece tu imagen y comunica tus servicios.", image: 6, imageAlt: "Página web corporativa en un monitor", items: ["Empresas de servicios y consultoría", "Presentación de marca y equipo", "Recepción de solicitudes B2B"] },
        { title: "Landing pages y páginas de venta", description: "Presenta ofertas, promociona servicios, capta prospectos y genera conversiones.", image: 7, imageAlt: "Landing page para captar prospectos", items: ["Campañas de publicidad digital", "Promoción de servicios y ofertas", "Captación de prospectos y citas"] },
        { title: "Web institucional", description: "Organiza información, programas, proyectos y canales de atención.", image: 8, imageAlt: "Página web institucional", items: ["Centros educativos y organizaciones", "Estructura por áreas", "Comunicación oficial"] },
      ] },
      { kind: "features", title: "Todo lo que tu empresa necesita para una presencia digital profesional", cards: [
        { title: "Diseño profesional", description: "Una estructura moderna y cuidada que proyecta confianza." },
        { title: "Autoadministrable", description: "Actualiza textos, imágenes y secciones desde un panel intuitivo." },
        { title: "Adaptable a dispositivos", description: "Navegación clara en celulares, tablets y computadoras." },
        { title: "Contenido multimedia", description: "Imágenes y videos integrados de forma estratégica." },
        { title: "Contacto rápido", description: "WhatsApp, redes y formularios para facilitar la comunicación." },
        { title: "SEO y estadísticas", description: "Buenas prácticas de búsqueda y métricas para tomar decisiones." },
      ] },
      { kind: "steps", title: "Así desarrollamos tu sitio web", description: "Te guiamos desde la idea inicial hasta la publicación final.", cards: [
        { title: "Diagnóstico y planificación", description: "Conocemos tu empresa, servicios, objetivos y necesidades digitales.", image: 9, imageAlt: "Reunión de planificación de un proyecto web" },
        { title: "Diseño y desarrollo", description: "Creamos la estructura y el diseño de acuerdo con tu marca." },
        { title: "Revisión y ajustes", description: "Revisamos el contenido y afinamos la experiencia antes de publicar." },
        { title: "Publicación y entrega", description: "Publicamos el sitio y te orientamos para administrarlo." },
      ] },
      { kind: "plans", id: "planes", title: "Planes y precios", cards: [
        { title: "Plan Express", description: "Landing page profesional.", price: "S/ 600", items: ["Dominio .com, hosting y SSL", "Página única autoadministrable", "Diseño adaptable y galería multimedia", "Formulario y botones de contacto", "Mapa, SEO básico y capacitación", "Garantía de 6 meses"] },
        { title: "Plan Empresa", description: "Hasta 7 secciones más blog.", price: "S/ 1,200", label: "Más completo", items: ["Dominio .com, hosting y SSL", "Hasta 7 secciones informativas", "Blog y galería multimedia", "Formulario avanzado y redes sociales", "Mapa, SEO básico y capacitación", "Garantía de 6 meses"] },
        { title: "Plan Personalizado", description: "Proyecto web a medida.", price: "Cotiza", items: ["Diseño personalizado y estructura a medida", "Integraciones con CRM, APIs u otros sistemas", "Funciones específicas y multimedia", "SEO avanzado y acompañamiento técnico", "Garantía según el tipo de proyecto"] },
      ] },
      { kind: "contact", id: "contacto", title: "Una mejor presencia digital empieza con una conversación.", description: "Cuéntanos qué quieres lograr y te orientaremos sobre el sitio web adecuado para tu empresa." },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Cómo se define la inversión del sitio web?", description: "Se cotiza según el tipo de sitio, la cantidad de secciones, el contenido y las integraciones que necesite tu empresa." },
        { title: "¿Cuál es el tiempo estimado de desarrollo?", description: "Depende del alcance y de la entrega de información. Definimos un cronograma por fases desde el inicio." },
        { title: "¿Qué sucede con el dominio y el hosting?", description: "Te asesoramos para configurar un dominio propio y un servicio de alojamiento que conserve tu empresa." },
        { title: "¿El sitio se adapta a celulares y tablets?", description: "Sí. Todos los sitios se adaptan a computadoras, tablets y teléfonos." },
        { title: "¿Puedo actualizar el contenido más adelante?", description: "Sí. Los sitios se estructuran para actualizar textos, imágenes, servicios e información comercial." },
        { title: "¿Puedo conectar campañas publicitarias?", description: "Sí. Preparamos el sitio para recibir visitas de redes y campañas y medir conversiones." },
      ] },
    ],
  },
  stores: {
    slug: "tiendas-en-linea",
    brand: "Tiendas en Línea",
    title: "Vende tus productos las 24 horas con tu propia tienda en línea.",
    description: "Presenta tus productos, recibe pedidos y facilita las compras desde cualquier dispositivo.",
    heroImage: 2,
    heroImageAlt: "Tienda en línea con catálogo de productos en computadora y celular",
    heroCta: "Ver precios",
    heroMessage: "Hola, quiero información sobre una tienda en línea para mi negocio.",
    heroTarget: "#planes",
    secondaryCta: { label: "Ver proyectos", href: "#proyectos" },
    metadataTitle: "Tiendas en Línea y E-commerce | Expándete Más",
    metadataDescription: "Lanza una tienda en línea con catálogo, pagos, control de stock y envíos para vender tus productos las 24 horas.",
    sections: [
      { kind: "cards", id: "proyectos", title: "Algunos proyectos que hemos desarrollado", cards: [
        { title: "Moda y estilo", description: "Catálogo visual por tallas y colores, carrito ágil y pagos integrados.", image: 3, imageAlt: "Tienda en línea de moda y accesorios" },
        { title: "Bienestar", description: "Líneas de productos, packs promocionales y cálculo de envíos.", image: 4, imageAlt: "Tienda en línea de productos de bienestar" },
        { title: "Hogar y diseño", description: "Categorías, fichas técnicas y gestión centralizada de inventario.", image: 5, imageAlt: "Tienda en línea de productos para el hogar" },
      ] },
      { kind: "features", title: "Tu negocio necesita un canal propio para vender sin límites", cards: [
        { title: "Catálogo disponible 24/7", description: "Tus clientes encuentran tus productos a cualquier hora.", image: 6, imageAlt: "Catálogo digital disponible en cualquier momento" },
        { title: "Cobros seguros y variados", description: "Ofrece métodos de pago que faciliten cada compra.", image: 7, imageAlt: "Pagos en línea seguros" },
        { title: "Control de pedidos y stock", description: "Organiza los pedidos y revisa la disponibilidad de productos.", image: 8, imageAlt: "Control de inventario de tienda en línea" },
        { title: "Mayor confianza al comprar", description: "Una experiencia clara y profesional para tus clientes.", image: 9, imageAlt: "Experiencia de compra en una tienda digital" },
      ] },
      { kind: "cards", theme: "blue", title: "Desarrollamos tiendas en línea según las necesidades de tu negocio", cards: [
        { title: "Catálogo con WhatsApp", description: "Muestra tus productos con precios y recibe pedidos directamente en WhatsApp.", image: 10, imageAlt: "Catálogo conectado con WhatsApp" },
        { title: "Tienda con pasarela de pagos", description: "Vende con carrito de compras y pagos con tarjeta, Yape o Plin.", image: 11, imageAlt: "Tienda en línea con pasarela de pagos" },
        { title: "Tienda multicategoría y B2B", description: "Catálogos amplios, precios por volumen e integraciones con pasarela o ERP.", image: 12, imageAlt: "Tienda en línea para venta mayorista" },
      ] },
      { kind: "features", title: "Todo lo que necesitas para vender por internet", cards: [
        { title: "Diseño adaptable", description: "Una vitrina moderna para celulares, tablets y computadoras.", image: 13, imageAlt: "Diseño adaptable de una tienda online" },
        { title: "Autoadministrable", description: "Sube productos, cambia precios y gestiona pedidos.", image: 14, imageAlt: "Panel para administrar productos y pedidos" },
        { title: "Carrito y pagos", description: "Acepta tarjetas, Yape, Plin, transferencias o cupones.", image: 15, imageAlt: "Carrito y pasarela de pagos" },
        { title: "Stock y variantes", description: "Controla tallas, colores y disponibilidad en tiempo real.", image: 16, imageAlt: "Control de stock y variantes" },
        { title: "Zonas y tarifas de envío", description: "Configura entregas por distrito, provincia o recojo en tienda.", image: 17, imageAlt: "Configuración de envíos por zona" },
        { title: "SEO y reportes", description: "Mejora la visibilidad y revisa ingresos y productos más vendidos.", image: 18, imageAlt: "Reportes de ventas de una tienda en línea" },
      ] },
      { kind: "steps", title: "Así desarrollamos tu tienda en línea", cards: [
        { title: "Diagnóstico y catálogo", description: "Organizamos categorías, productos, pagos y zonas de envío.", image: 19, imageAlt: "Organización de productos y categorías" },
        { title: "Diseño y configuración", description: "Creamos la vitrina de tu marca y configuramos pagos y delivery.", image: 20, imageAlt: "Diseño y configuración de una tienda online" },
        { title: "Pruebas de compra", description: "Simulamos pagos y revisamos el recorrido desde celular y computadora.", image: 21, imageAlt: "Pruebas de compra desde un dispositivo móvil" },
        { title: "Lanzamiento y entrega", description: "Conectamos tu dominio y SSL y te enseñamos a gestionar la tienda.", image: 22, imageAlt: "Lanzamiento de una tienda y capacitación" },
      ] },
      { kind: "plans", id: "planes", title: "Planes y precios", cards: [
        { title: "Plan Catálogo", description: "Catálogo digital y pedidos por WhatsApp.", price: "S/ 900", items: ["Dominio, hosting y SSL", "Carga inicial de hasta 25 productos", "Categorías y buscador", "Resumen de pedido directo a WhatsApp", "Diseño adaptable, capacitación y garantía"] },
        { title: "Plan Tienda Pro", description: "Tienda en línea con pasarela de pagos.", price: "S/ 1,600", label: "Más vendido", items: ["Dominio, hosting y SSL", "Carga de hasta 60 productos con variantes", "Carrito y checkout automatizado", "Tarjetas, Yape y Plin", "Envíos, cupones, SEO y reportes", "Capacitación y garantía"] },
        { title: "Plan Personalizado", description: "Tienda e-commerce a medida.", price: "Cotiza", items: ["Diseño personalizado y catálogo amplio", "Integraciones con ERP, facturación o CRM", "Precios mayoristas o listas B2B", "Múltiples almacenes y sucursales", "SEO avanzado y acompañamiento técnico"] },
      ] },
      { kind: "contact", id: "contacto", title: "Tu próximo paso para vender más comienza con tu tienda en línea.", description: "Cuéntanos sobre tus productos y cómo quieres vender. Te ayudaremos a elegir una tienda que se adapte a tu negocio." },
      { kind: "faq", title: "Preguntas frecuentes", cards: [
        { title: "¿Cómo se define la inversión de una tienda en línea?", description: "Depende del tipo de tienda, la cantidad inicial de productos y las integraciones de pago o envío que requiera tu negocio." },
        { title: "¿Qué métodos de pago puedo aceptar?", description: "Podemos integrar tarjetas, Yape, Plin, transferencias y pago contra entrega según tu operación." },
        { title: "¿Puedo actualizar productos y controlar stock?", description: "Sí. Tu tienda es autoadministrable: podrás editar productos, precios, variantes, ofertas y pedidos." },
        { title: "¿Cómo se configuran los envíos?", description: "Configuramos tarifas por zona, opción de recojo y reglas de envío gratis según tu operación." },
        { title: "¿Incluye dominio, hosting y SSL?", description: "Los planes incluyen configuración de dominio, alojamiento y certificado de seguridad SSL." },
        { title: "¿Puedo conectar la tienda con campañas?", description: "Sí. La tienda puede conectarse con Meta Ads, Google Ads y herramientas de analítica para medir visitas y compras." },
      ] },
    ],
  },
} satisfies Record<string, RedesignPageData>;
