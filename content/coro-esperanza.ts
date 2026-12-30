type ChoirPhoto = { src: string; alt: string; width: number; height: number };

type ChoirActivity = {
  title: string;
  date: string;
  place?: string;
  description: string;
  photos: readonly [ChoirPhoto, ...ChoirPhoto[]];
  source: { href: string; label: string };
};

export const choirTitle = "Coro Esperanza Paulo Freire";
export const choirDescription = "Un espacio de formación coral comunitaria para que niñas, niños y adolescentes desarrollen su voz, aprendan a escuchar y compartan la música.";

export const choirPortrait: ChoirPhoto = {
  src: "/images/coro-esperanza-paulo-freire.jpg",
  alt: "Integrantes del Coro Esperanza Paulo Freire reunidos al aire libre con sus guitarras",
  width: 1280,
  height: 963,
};

// Replace the files in public/images/coro or update their paths, dimensions and alt text here.
const conservatoryPhoto: ChoirPhoto = {
  src: "/images/coro/conservatorio-2026.jpg",
  alt: "El coro y la orquesta de guitarras en el escenario del Conservatorio Nacional de Música",
  width: 1600,
  height: 900,
};

export const choirPerformances: readonly [ChoirActivity, ...ChoirActivity[]] = [
  {
    title: "Concierto en el Conservatorio Nacional de Música",
    date: "2026-11-23",
    place: "Ciudad de México, México",
    description: "El coro compartió escenario con la Orquesta de Guitarras Érase Una Vez, después de preparar en conjunto el encuentro entre voces y guitarras.",
    photos: [conservatoryPhoto],
    source: {
      href: "https://www.facebook.com/media/set/?set=a.1169295742287761&type=3",
      label: "Ver álbum del Conservatorio en Facebook",
    },
  },
  {
    title: "Suite Guna Yala: estreno en Colombia",
    date: "2026-04-11",
    place: "Librería Prosa del Mundo · Bogotá, Colombia",
    description: "El coro interpretó la obra de Nadia Borislova en la Librería Prosa del Mundo como parte de Pandía 2026.",
    photos: [
      {
        src: "/images/coro/bogota-2026.jpg",
        alt: "Entrada de la Librería Prosa del Mundo con el cartel del estreno de Suite Guna Yala",
        width: 1024,
        height: 771,
      },
      {
        src: "/images/coro/bogota-coro-2026.jpg",
        alt: "Integrantes del coro cantan frente a su director dentro de la librería",
        width: 561,
        height: 1024,
      },
    ],
    source: {
      href: "/blog/escultista-11577-estreno-en-colombia-suite-guna-yala",
      label: "Leer la nota del estreno en el blog",
    },
  },
];

export const choirRehearsal: ChoirActivity = {
  title: "Ensayo con la Orquesta de Guitarras Érase Una Vez",
  date: "2026-11-14",
  description: "El coro ensayó con la orquesta bajo la dirección de Nadia Borislova, en preparación para el concierto del 23 de noviembre.",
  photos: [{
    src: "/images/coro/ensayo-2026.jpg",
    alt: "Integrantes del coro y guitarristas reunidos en el salón de ensayo",
    width: 1280,
    height: 960,
  }],
  source: {
    href: "https://www.facebook.com/media/set/?set=a.1163087592908576&type=3",
    label: "Ver álbum del ensayo en Facebook",
  },
};
