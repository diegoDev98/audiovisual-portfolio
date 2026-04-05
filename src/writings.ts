/**
 * Tus textos: cada entrada es una página del libro.
 * `link` es opcional — si está, se muestra un botón hacia el sitio externo.
 */
export type WritingLink = {
  href: string;
  label: string;
};

export type Writing = {
  id: string;
  title: string;
  /** Texto principal de la página (párrafo o fragmento). */
  body: string;
  link?: WritingLink;
};

export const WRITINGS: Writing[] = [
  {
    id: "1",
    title: "Sobre el silencio",
    body: "Las palabras son el primer plano de cualquier historia. Aquí comparto fragmentos de lo que escribo cuando el silencio se vuelve demasiado ruidoso.",
    link: {
      href: "https://medium.com",
      label: "Leer en Medium",
    },
  },
  // {
  //   id: "2",
  //   title: "Mirar dos veces",
  //   body:
  //     "Escribir es mirar dos veces: una para ver, otra para nombrar. La ficción enseña que la verdad también puede ser metáfora.",
  //   link: {
  //     href: "https://example.com",
  //     label: "Ver publicación",
  //   },
  // },
  // {
  //   id: "3",
  //   title: "Cierre",
  //   body:
  //     "Gracias por pasar estas páginas. Cada proyecto en este sitio es otra forma de seguir contando.",
  // },
];
