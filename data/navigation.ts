export const navigation = [
  { label: "Descubre", href: "/#portada" },
  {
    label: "Servicios",
    children: [
      { label: "Agenda Rentable", href: "/agenda-rentable" },
      { label: "Impulso Comercial", href: "/impulso-comercial" },
      { label: "Sitios Web", href: "/sitios-web" },
      { label: "Tiendas en Línea", href: "/tiendas-en-linea" },
      { label: "CREA · Gestión empresarial", href: "/crea" },
      { label: "AFINA · Capacitación", href: "/afina" },
    ],
  },
  {
    label: "Cursos",
    children: [
      { label: "Publicidad en redes sociales", href: "/cursos/publicidad-en-redes-sociales" },
    ],
  },
  { label: "Gimnasio Empresarial", href: "/gimnasio-empresarial" },
  { label: "Recursos Gratis", href: "/recursos-gratis" },
  { label: "Club Expándete Más", href: "/#club" },
] as const;
