export interface TimelineStep {
  stepNumber: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  bgClass: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    stepNumber: "01",
    title: "Idea",
    titleId: "Ide Awal",
    description: "Sparked from a college assignment & late-night notes in 2026",
    descriptionId: "Berawal dari tugas kuliah & coretan diskusi larut malam di tahun 2026",
    bgClass: "bg-vienna-paper-gray border border-vienna-lavender/40",
  },
  {
    stepNumber: "02",
    title: "Moodboards",
    titleId: "Moodboard",
    description: "Pinning 400+ references of pastel stationery & vintage labels",
    descriptionId: "Mengumpulkan ratusan referensi warna pastel & tekstur jurnal estetik",
    bgClass: "bg-vienna-blush",
  },
  {
    stepNumber: "03",
    title: "Designing",
    titleId: "Desain Visual",
    description: "Finding the 'perfect' warm cream #FAF9F6 & soft rose palette",
    descriptionId: "Meracik perpaduan warna krem hangat & rose lembut khas Vienna",
    bgClass: "bg-white border border-vienna-lavender/40",
  },
  {
    stepNumber: "04",
    title: "Building",
    titleId: "Pengembangan",
    description: "Translating scrapbook aesthetics into clean Next.js code",
    descriptionId: "Menerjemahkan estetika scrapbook menjadi kode web modern yang responsif",
    bgClass: "bg-vienna-offwhite border border-vienna-lavender/40",
  },
  {
    stepNumber: "05",
    title: "Tiny Details",
    titleId: "Detail Kecil",
    description: "Adding washi tape accents, polaroid frames, and grainy textures",
    descriptionId: "Menambahkan aksen washi tape, bingkai polaroid, dan tekstur kertas",
    bgClass: "bg-vienna-lavender-card",
  },
  {
    stepNumber: "06",
    title: "Finally Here",
    titleId: "Hadir Untukmu",
    description: "Welcome to our little creative corner on the web",
    descriptionId: "Selamat datang di sudut kreatif kecil kami di dunia digital",
    bgClass: "bg-vienna-pink-pastel",
  },
];
