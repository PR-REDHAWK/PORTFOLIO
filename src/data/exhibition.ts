export interface ExhibitionChapter {
  index: number;
  roman: string;
  number: string;
  id: string;
  legacyId?: string;
  title: string;
  shortTitle: string;
  roleLabel: string;
  painting: {
    title: string;
    artist: string;
    year: string;
    src: string;
    alt: string;
    objectPosition: string;
    mobileObjectPosition: string;
    fallbackCanvas: string;
  };
  palette: {
    backdropColor: string;
    accentColor: string;
    textColor: string;
    mutedColor: string;
    scrimGradient: string;
  };
}

export const exhibitionChapters: ExhibitionChapter[] = [
  {
    index: 0,
    roman: "I",
    number: "01",
    id: "beginning",
    legacyId: "hero",
    title: "The Beginning",
    shortTitle: "Beginning",
    roleLabel: "Introduction",
    painting: {
      title: "The Voyage of Life: Childhood",
      artist: "Thomas Cole",
      year: "1842",
      src: "/paintings/The Voyage of Life Childhood.png",
      alt: "The Voyage of Life: Childhood by Thomas Cole (1842) — a golden boat guided by an angel emerging from a dark cavern into a sunlit dawn landscape.",
      objectPosition: "45% 58%",
      mobileObjectPosition: "33% 70%",
      fallbackCanvas: "#17130e",
    },
    palette: {
      backdropColor: "#14110d",
      accentColor: "#d4af63",
      textColor: "#f6f0e4",
      mutedColor: "#d3c6af",
      scrimGradient:
        "linear-gradient(108deg, rgba(14, 11, 8, 0.86) 0%, rgba(16, 13, 9, 0.56) 36%, rgba(16, 13, 9, 0.14) 68%, rgba(14, 12, 9, 0.28) 100%)",
    },
  },
  {
    index: 1,
    roman: "II",
    number: "02",
    id: "explorer",
    legacyId: "about",
    title: "The Explorer",
    shortTitle: "Explorer",
    roleLabel: "About Me",
    painting: {
      title: "Wanderer Above the Sea of Fog",
      artist: "Caspar David Friedrich",
      year: "c. 1818",
      src: "/paintings/Wanderer Above the Sea of Fog .jpg",
      alt: "Wanderer Above the Sea of Fog by Caspar David Friedrich — a figure standing atop a rocky precipice overlooking misty mountain ridges.",
      objectPosition: "50% 30%",
      mobileObjectPosition: "50% 22%",
      fallbackCanvas: "#1a2024",
    },
    palette: {
      backdropColor: "#14191d",
      accentColor: "#cbb489",
      textColor: "#f2efe8",
      mutedColor: "#c0c9cd",
      scrimGradient:
        "linear-gradient(90deg, rgba(13, 17, 20, 0.44) 0%, rgba(15, 20, 24, 0.24) 30%, rgba(18, 24, 28, 0.06) 50%, rgba(15, 20, 24, 0.24) 70%, rgba(13, 17, 20, 0.46) 100%)",
    },
  },
  {
    index: 2,
    roman: "III",
    number: "03",
    id: "workshop",
    legacyId: "skills",
    title: "The Workshop",
    shortTitle: "Workshop",
    roleLabel: "Technical Craft",
    painting: {
      title: "Galleria Nazionale di Parma",
      artist: "Musei di Parma",
      year: "Classical Architecture",
      src: "/paintings/Musei di Parma.png",
      alt: "Musei di Parma — neoclassical marble colonnade gallery lined with framed Renaissance paintings leading to a central sculpture.",
      objectPosition: "50% 42%",
      mobileObjectPosition: "50% 38%",
      fallbackCanvas: "#1a1612",
    },
    palette: {
      backdropColor: "#171410",
      accentColor: "#cca766",
      textColor: "#f4eee3",
      mutedColor: "#c9bfa8",
      scrimGradient:
        "linear-gradient(180deg, rgba(18, 15, 11, 0.30) 0%, rgba(18, 15, 11, 0.42) 45%, rgba(14, 11, 8, 0.70) 100%)",
    },
  },
  {
    index: 3,
    roman: "IV",
    number: "04",
    id: "discovery",
    legacyId: "projects",
    title: "The Discovery",
    shortTitle: "Discovery",
    roleLabel: "Featured Work",
    painting: {
      title: "Disputation of the Holy Sacrament",
      artist: "Raphael",
      year: "1509–1510",
      src: "/paintings/Disputation of the Holy Sacrament.jpg",
      alt: "Disputation of the Holy Sacrament by Raphael — monumental Renaissance fresco uniting architectural symmetry and intellectual discourse.",
      objectPosition: "50% 34%",
      mobileObjectPosition: "50% 30%",
      fallbackCanvas: "#18140e",
    },
    palette: {
      backdropColor: "#17140f",
      accentColor: "#d3ac64",
      textColor: "#f5efe3",
      mutedColor: "#cbbfa9",
      scrimGradient:
        "linear-gradient(180deg, rgba(16, 13, 9, 0.28) 0%, rgba(16, 13, 9, 0.42) 42%, rgba(13, 10, 7, 0.72) 100%)",
    },
  },
  {
    index: 4,
    roman: "V",
    number: "05",
    id: "academy",
    legacyId: "achievements",
    title: "The Academy",
    shortTitle: "Academy",
    roleLabel: "Milestones",
    painting: {
      title: "The School of Athens",
      artist: "Raphael",
      year: "1509–1511",
      src: "/paintings/The School of Athens.jpg",
      alt: "The School of Athens by Raphael — vaulted classical academy hall filled with scholars, mathematicians, and philosophers.",
      objectPosition: "50% 36%",
      mobileObjectPosition: "50% 34%",
      fallbackCanvas: "#1b1610",
    },
    palette: {
      backdropColor: "#191510",
      accentColor: "#d1a85e",
      textColor: "#f5efe4",
      mutedColor: "#cabfa9",
      scrimGradient:
        "linear-gradient(180deg, rgba(18, 15, 11, 0.28) 0%, rgba(18, 15, 11, 0.42) 44%, rgba(14, 11, 8, 0.72) 100%)",
    },
  },
  {
    index: 5,
    roman: "VI",
    number: "06",
    id: "horizon",
    legacyId: "contact",
    title: "Beyond the Horizon",
    shortTitle: "Horizon",
    roleLabel: "Contact",
    painting: {
      title: "The Starry Night",
      artist: "Vincent van Gogh",
      year: "1889",
      src: "/paintings/The Starry Night .jpg",
      alt: "The Starry Night by Vincent van Gogh — swirling nocturnal cobalt sky illuminated by golden stars and crescent moon above a quiet village.",
      objectPosition: "50% 42%",
      mobileObjectPosition: "58% 42%",
      fallbackCanvas: "#0a1322",
    },
    palette: {
      backdropColor: "#0a1322",
      accentColor: "#e2be67",
      textColor: "#f3f1ea",
      mutedColor: "#c0cde0",
      scrimGradient:
        "linear-gradient(180deg, rgba(8, 14, 26, 0.28) 0%, rgba(9, 16, 30, 0.40) 44%, rgba(7, 12, 22, 0.74) 100%)",
    },
  },
];
