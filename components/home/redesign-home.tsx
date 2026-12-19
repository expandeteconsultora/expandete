import Image from "next/image";
import Link from "next/link";
import styles from "./redesign-home.module.css";

const image = (number: number) => `/images/redesign-inicio/image_${number}.webp`;

const marketingServices = [
  { title: "Agenda Rentable", description: "Conecta tus redes sociales con un sitio web para potenciar las oportunidades de agendamiento y venta.", image: 3, href: "/agenda-rentable" },
  { title: "Impulso Comercial", description: "Atrae clientes mediante campañas publicitarias en redes sociales y convierte más conversaciones en ventas.", image: 4, href: "/impulso-comercial" },
];

const webServices = [
  { title: "Diseño y desarrollo de sitios web", description: "Comunica el valor de tu empresa, fortalece tu presencia digital y genera oportunidades comerciales.", image: 5, href: "/sitios-web" },
  { title: "Tiendas en línea", description: "Presenta tus productos, gestiona pedidos y facilita las compras online durante todo el día.", image: 6, href: "/tiendas-en-linea" },
];

const systems = [
  ["Dirección empresarial", "Estrategia, planificación, objetivos y liderazgo."],
  ["Gestión financiera", "Control financiero, costos, presupuestos y rentabilidad."],
  ["Marketing y ventas", "Procesos comerciales para atraer y atender clientes."],
  ["Operaciones", "Procesos claros para coordinar el trabajo diario."],
  ["Tecnología e inteligencia artificial", "Herramientas digitales y automatización aplicadas a la gestión."],
] as const;

const capabilities = [
  ["Producción audiovisual", "Videos y fotografías."],
  ["Diseño publicitario", "Piezas para comunicar tu marca."],
  ["Campañas digitales", "Publicidad para llegar a más clientes."],
  ["Automatizaciones de WhatsApp", "Atención y venta."],
  ["Páginas web de captación", "Conversión y citas."],
] as const;

const team = [
  { name: "Abraham Miranda", role: "Dirección y estrategia", detail: "Consultor en crecimiento y gestión empresarial", image: 21 },
  { name: "Karen", role: "Comunidad y productos digitales", detail: "Diseño de experiencias formativas y recursos", image: 22 },
  { name: "Marco", role: "Producción audiovisual", detail: "Dirección visual, video y contenido digital", image: 23 },
];

const questions = [
  ["¿Qué servicios ofrece Expándete Más?", "Acompañamos el crecimiento de tu empresa con marketing digital, producción audiovisual, sitios web, sistemas de gestión empresarial, capacitación y soluciones tecnológicas."],
  ["¿Cómo sé qué solución necesita mi empresa?", "Empezamos por entender tus objetivos, tu operación y tu equipo. Así podemos recomendarte el camino que mejor responda a las necesidades de tu negocio."],
  ["¿Puedo contratar un servicio específico?", "Sí. Puedes elegir el servicio que necesitas y sumar otras soluciones cuando tu empresa esté lista."],
  ["¿Trabajan con empresas de distintas ciudades?", "Sí. Coordinamos proyectos remotos en todo el país y jornadas presenciales cuando el servicio lo requiere."],
  ["¿Cómo puedo conversar con el equipo?", "Escríbenos por WhatsApp desde el botón de contacto para contarnos qué necesita tu empresa."],
] as const;

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`${styles.photo} ${className}`}><Image src={src} alt={alt} fill sizes="(max-width: 767px) 92vw, (max-width: 1100px) 46vw, 600px" /></div>;
}

export function RedesignHome() {
  return (
    <main id="contenido" className={styles.home}>
      <section id="portada" className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Acompañamos el crecimiento de tu empresa</p>
            <h1 id="home-title">Generamos <span>crecimiento</span> empresarial.</h1>
            <p className={styles.heroLead}>Te acompañamos en cada etapa del crecimiento de tu empresa con nuestros servicios de:</p>
            <div className={styles.quickLinks} aria-label="Áreas de solución">
              <a href="#servicios-marketing">Marketing</a>
              <a href="#servicios-gestion">Gestión empresarial</a>
              <a href="#servicios-tecnologia">Tecnología</a>
              <a href="#servicios-capacitacion">Capacitación</a>
            </div>
          </div>
          <Photo src={image(2)} alt="Equipo de Expándete Más y herramientas para impulsar negocios" className={styles.heroPhoto} />
        </div>
      </section>

      <section id="servicios" className={styles.marketing} aria-labelledby="marketing-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="marketing-title">Cada empresa tiene sus desafíos</h2>
            <p>Para aumentar tus ventas, esto hacemos con Marketing Digital</p>
          </div>
          <div className={styles.capabilityBlock}>
            <p className={styles.capabilityTitle}>Conectamos estrategia, creatividad y tecnología</p>
            <div className={styles.capabilities}>{capabilities.map(([title, detail]) => <div key={title}><span aria-hidden="true">✳</span><h3>{title}</h3><p>{detail}</p></div>)}</div>
          </div>
          <p className={styles.sectionKicker}>Elige el servicio de marketing digital que mejor se adapta a tu empresa</p>
          <div className={styles.serviceGrid}>{marketingServices.map((service) => <article className={styles.serviceCard} key={service.title}>
            <Photo src={image(service.image)} alt={service.title} />
            <div className={styles.serviceText}><h3>{service.title}</h3><p>{service.description}</p><Link href={service.href}>Conocer servicio <span aria-hidden="true">↗</span></Link></div>
          </article>)}</div>
        </div>
      </section>

      <section id="servicios-web" className={styles.webServices} aria-labelledby="web-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><h2 id="web-title">Tus redes sociales fueron el comienzo. ¡Multiplica tus oportunidades de venta!</h2></div>
          <div className={styles.serviceGrid}>{webServices.map((service) => <article className={styles.serviceCard} key={service.title}>
            <Photo src={image(service.image)} alt={service.title} />
            <div className={styles.serviceText}><h3>{service.title}</h3><p>{service.description}</p><Link href={service.href}>Conocer servicio <span aria-hidden="true">↗</span></Link></div>
          </article>)}</div>
        </div>
      </section>

      <section id="servicios-gestion" className={styles.management} aria-labelledby="management-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><h2 id="management-title">¿Tu empresa crece, pero cada vez tienes más problemas para gestionarla?</h2><p>Mejoramos integralmente la gestión de tu empresa mediante cinco sistemas que trabajan de manera coordinada.</p></div>
          <div className={styles.systems}>{systems.map(([title, detail], index) => <article key={title}><Photo src={image(index + 7)} alt={title} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
          <div className={styles.center}><Link className={styles.blueButton} href="/crea">Conoce CREA <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section id="servicios-capacitacion" className={styles.training} aria-labelledby="training-title">
        <div className={styles.container + " " + styles.split}>
          <div><p className={styles.eyebrow}>Capacitación empresarial</p><h2 id="training-title">¿Tus colaboradores necesitan más habilidades para asumir nuevos retos?</h2><p>Capacitaciones prácticas orientadas a mejorar su desempeño y convertir nuevos conocimientos en mejores resultados.</p><Link className={styles.greenButton} href="/afina">Conoce AFINA <span aria-hidden="true">↗</span></Link></div>
          <Photo src={image(12)} alt="Capacitación práctica de un equipo empresarial" />
        </div>
      </section>

      <section id="servicios-tecnologia" className={styles.technology} aria-labelledby="technology-title">
        <div className={styles.container + " " + styles.split}>
          <Photo src={image(13)} alt="Herramientas digitales y tecnología aplicada a una empresa" />
          <div><p className={styles.eyebrow}>Tecnología para tu operación</p><h2 id="technology-title">¿Sientes que la tecnología de tu empresa ya no responde a sus necesidades?</h2><h3>Soluciones tecnológicas</h3><p>Implementamos herramientas digitales y soluciones adaptadas a tu operación para simplificar procesos, organizar información y facilitar la toma de decisiones.</p><a className={styles.blueButton} href="#contacto-footer">Conversemos <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      <section id="club" className={styles.club} aria-labelledby="club-title">
        <div className={styles.container + " " + styles.clubGrid}>
          <div><p className={styles.eyebrow}>Club Expándete Más</p><h2 id="club-title">Emprendedor, potencia tus habilidades.</h2><p>Un espacio de aprendizaje y desarrollo para fortalecer tus habilidades y avanzar con herramientas prácticas.</p><div className={styles.topics}>{[[14,"Marketing estratégico"],[15,"Videos con inteligencia artificial"],[16,"Publicidad digital"]].map(([number,label])=><article key={label}><Photo src={image(number as number)} alt={label as string}/><h3>{label}</h3></article>)}</div><p className={styles.clubNote}>Aprende con videos grabados y transmisiones en vivo junto al acompañamiento del Club.</p></div>
          <Photo src={image(14)} alt="Aprendizaje en marketing y desarrollo empresarial" className={styles.clubPhoto} />
        </div>
      </section>

      <section id="recursos" className={styles.resources} aria-labelledby="resources-title">
        <div className={styles.container + " " + styles.split}>
          <Photo src={image(17)} alt="Materiales y recursos digitales para emprendedores" />
          <div><p className={styles.eyebrow}>Herramientas para aplicar</p><h2 id="resources-title">Recursos digitales</h2><p>Gratuitos y listos para aplicar en tu emprendimiento.</p><Link href="/recursos-gratis" className={styles.blueButton}>Explorar recursos <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section id="gimnasio" className={styles.gym} aria-labelledby="gym-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>Aprende y conecta</p><h2 id="gym-title">El Gimnasio Empresarial</h2><p>Un espacio gratuito para fortalecer tus conocimientos y mantenerte conectado con contenidos de crecimiento empresarial.</p></div>
          <div className={styles.gymGrid}>{[[18,"Transmisiones en vivo","Sesiones en directo con enfoque práctico para fortalecer tu criterio empresarial."],[19,"Podcast y contenidos","Episodios y contenidos formativos para mantener tu aprendizaje en movimiento."],[20,"Comunidad","Recibe los enlaces de cada transmisión en vivo y nuevos contenidos."]].map(([number,title,detail])=><article key={title as string}><Photo src={image(number as number)} alt={title as string}/><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
          <div className={styles.center}><Link className={styles.greenButton} href="/gimnasio-empresarial">Conoce el Gimnasio Empresarial <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className={styles.teamSection} aria-labelledby="team-title">
        <div className={styles.container}><div className={styles.sectionHeading}><p className={styles.eyebrow}>Personas que acompañan tu crecimiento</p><h2 id="team-title">Nuestro equipo</h2></div><div className={styles.teamGrid}>{team.map((person) => <article key={person.name}><Photo src={image(person.image)} alt={person.name}/><h3>{person.name}</h3><p className={styles.teamRole}>{person.role}</p><p>{person.detail}</p></article>)}</div></div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.container + " " + styles.faqContainer}><div className={styles.sectionHeading}><p className={styles.eyebrow}>Estamos para ayudarte</p><h2 id="faq-title">Preguntas frecuentes</h2></div><div className={styles.questions}>{questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">⌄</span></summary><p>{answer}</p></details>)}</div></div>
      </section>
    </main>
  );
}
