import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappUrl } from "@/data/whatsapp";
import type { RedesignCard, RedesignPageData, RedesignSection } from "@/data/redesign-pages";
import styles from "./redesign-detail-page.module.css";

function photoSrc(slug: string, image: number) {
  const folder = slug === "crea" ? "gestion-empresarial-crea" : slug === "afina" ? "capacitaciones-afina" : slug;
  return `/images/redesign/${folder}/image_${image}.webp`;
}

function Photo({ slug, image, alt, className = "" }: { slug: string; image: number; alt: string; className?: string }) {
  return <div className={`${styles.photo} ${className}`}><Image src={photoSrc(slug, image)} alt={alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 560px" /></div>;
}

function ActionLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const className = `${styles.action} ${light ? styles.actionLight : ""}`;
  return href.startsWith("/") || href.startsWith("#") ? <Link className={className} href={href}>{children}<span aria-hidden="true">↗</span></Link> : <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>;
}

function Card({ page, card, index, kind }: { page: RedesignPageData; card: RedesignCard; index: number; kind: RedesignSection["kind"] }) {
  const resourceCard = page.slug === "recursos-gratis" && kind === "cards" && card.image !== undefined && card.image <= 6;
  const itemMessage = resourceCard
    ? `Hola, quiero solicitar gratis el recurso: ${card.title}.`
    : `Hola, quiero información sobre ${card.title} de ${page.brand}.`;

  return (
    <article className={`${styles.card} ${kind === "steps" ? styles.stepCard : ""}`}>
      {card.image !== undefined && <Photo slug={page.slug} image={card.image} alt={card.imageAlt ?? card.title} className={styles.cardPhoto} />}
      <div className={styles.cardContent}>
        {card.label && <span className={styles.cardLabel}>{card.label}</span>}
        {kind === "steps" && <span className={styles.stepNumber}>PASO {String(index + 1).padStart(2, "0")}</span>}
        <h3>{card.title}</h3>
        {card.description && <p>{card.description}</p>}
        {card.price && <p className={styles.price}>{card.price}</p>}
        {card.items && <ul className={styles.checkList}>{card.items.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>}
        {resourceCard && <a className={styles.cardLink} href={whatsappUrl(itemMessage)} target="_blank" rel="noopener noreferrer">Solicitar gratis <span aria-hidden="true">↗</span></a>}
        {kind === "plans" && <a className={styles.cardLink} href={whatsappUrl(itemMessage)} target="_blank" rel="noopener noreferrer">Me interesa <span aria-hidden="true">↗</span></a>}
      </div>
    </article>
  );
}

function Section({ page, section, contactSlot }: { page: RedesignPageData; section: RedesignSection; contactSlot?: ReactNode }) {
  const themeClass = section.theme === "blue" ? styles.blueSection : section.theme === "light" ? styles.lightSection : styles.whiteSection;
  const id = section.id;

  if (section.kind === "faq") {
    return (
      <section className={`${styles.section} ${styles.lightSection}`} id={id} aria-labelledby={`${page.slug}-${id ?? "faq"}-title`}>
        <div className={`${styles.container} ${styles.faqContainer}`}>
          <header className={styles.sectionHeading}><p className={styles.eyebrow}>{page.brand}</p><h2 id={`${page.slug}-${id ?? "faq"}-title`}>{section.title}</h2></header>
          <div className={styles.questions}>{section.cards?.map((item) => <details key={item.title}><summary>{item.title}<span aria-hidden="true">＋</span></summary><p>{item.description}</p></details>)}</div>
        </div>
      </section>
    );
  }

  if (section.kind === "contact") {
    return (
      <section className={`${styles.section} ${styles.contactSection} ${themeClass}`} id={id} aria-labelledby={`${page.slug}-${id ?? "contact"}-title`}>
        <div className={`${styles.container} ${styles.contactGrid}`}>
          <div className={styles.contactCopy}>
            <p className={styles.eyebrow}>Conversemos</p><h2 id={`${page.slug}-${id ?? "contact"}-title`}>{section.title}</h2>
            {section.description && <p>{section.description}</p>}
            {section.points && <ul className={styles.checkList}>{section.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>}
            {!contactSlot && <ActionLink href={whatsappUrl(page.heroMessage)} light={section.theme === "blue"}>Conversar con un asesor</ActionLink>}
          </div>
          {contactSlot ? <div className={styles.formWrap}>{contactSlot}</div> : section.image !== undefined ? <Photo slug={page.slug} image={section.image} alt={section.imageAlt ?? section.title} className={styles.contactPhoto} /> : <div className={styles.contactNote}><span aria-hidden="true">✳</span><strong>Atención personalizada</strong><p>Conversemos sobre los objetivos y el siguiente paso para tu empresa.</p></div>}
        </div>
      </section>
    );
  }

  if (section.kind === "split") {
    const content = <div className={styles.splitCopy}><p className={styles.eyebrow}>{page.brand}</p><h2>{section.title}</h2>{section.description && <p className={styles.sectionDescription}>{section.description}</p>}{section.points && <ul className={styles.checkList}>{section.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>}</div>;
    return (
      <section className={`${styles.section} ${themeClass}`} id={id} aria-label={section.title}>
        <div className={`${styles.container} ${styles.splitGrid}`}>
          {section.image !== undefined && <Photo slug={page.slug} image={section.image} alt={section.imageAlt ?? section.title} className={styles.splitPhoto} />}
          {content}
        </div>
      </section>
    );
  }

  const cards = section.cards ?? [];
  const cardGrid = section.kind === "plans" ? styles.planGrid : section.kind === "steps" ? styles.stepsGrid : section.kind === "features" ? styles.featureGrid : styles.cardGrid;
  return (
    <section className={`${styles.section} ${themeClass}`} id={id} aria-labelledby={`${page.slug}-${id ?? section.title.replaceAll(" ", "-")}-title`}>
      <div className={styles.container}>
        <header className={styles.sectionHeading}><p className={styles.eyebrow}>{section.kind === "plans" ? "Opciones de inversión" : page.brand}</p><h2 id={`${page.slug}-${id ?? section.title.replaceAll(" ", "-")}-title`}>{section.title}</h2>{section.description && <p>{section.description}</p>}</header>
        <div className={cardGrid}>{cards.map((card, index) => <Card key={card.title} page={page} card={card} index={index} kind={section.kind} />)}</div>
        {section.kind === "plans" && <p className={styles.planNote}>La inversión publicitaria se paga por separado cuando corresponda. Escríbenos para revisar el alcance de tu proyecto.</p>}
      </div>
    </section>
  );
}

export function RedesignDetailPage({ page, contactSlot }: { page: RedesignPageData; contactSlot?: ReactNode }) {
  const primaryHref = page.heroTarget ?? (page.sections.some((section) => section.id === "planes")
    ? "#planes"
    : page.sections.some((section) => section.id === "catalogo")
      ? "#catalogo"
      : page.sections.some((section) => section.id === "unirme")
        ? "#unirme"
        : whatsappUrl(page.heroMessage));

  return (
    <main id="contenido" className={styles.page}>
      <section id="portada" className={styles.hero} aria-labelledby={`${page.slug}-title`}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{page.brand}</p>
            <h1 id={`${page.slug}-title`}>{page.title}</h1>
            <p className={styles.heroDescription}>{page.description}</p>
            <div className={styles.heroActions}><ActionLink href={primaryHref}>{page.heroCta}</ActionLink>{page.secondaryCta && <ActionLink href={page.secondaryCta.href} light>{page.secondaryCta.label}</ActionLink>}</div>
          </div>
          <Photo slug={page.slug} image={page.heroImage} alt={page.heroImageAlt} className={styles.heroPhoto} />
        </div>
      </section>
      {page.sections.map((section) => <Section key={section.id ?? section.title} page={page} section={section} contactSlot={section.kind === "contact" ? contactSlot : undefined} />)}
    </main>
  );
}
