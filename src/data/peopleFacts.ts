export interface PeopleFact {
  id: string;
  category: string;
  categoryId: string;
  content: string;
  contentId: string;
  bgClass: string;
  rotation: number;
  isWide?: boolean;
}

export const PEOPLE_FACTS: PeopleFact[] = [
  {
    id: "f1",
    category: "FAVORITE STATIONERY",
    categoryId: "ALAT TULIS FAVORIT",
    content: "Smooth 0.5mm gel pens and pastel gradient sticky notes.",
    contentId: "Pulpen gel hitam 0.5mm yang lancar dan sticky notes warna gradasi pastel.",
    bgClass: "bg-white text-vienna-text-heading border border-vienna-lavender/40",
    rotation: -2,
  },
  {
    id: "f2",
    category: "DESIGN WEAKNESS",
    categoryId: "KEBIASAAN DESAIN",
    content: "Adding 'just one more' heart icon & washi tape accent.",
    contentId: "Selalu tergoda menambahkan 'satu lagi' ikon hati ♡ & stiker washi tape.",
    bgClass: "bg-vienna-blush text-vienna-text-heading",
    rotation: 2,
  },
  {
    id: "f3",
    category: "CREATIVE FUEL",
    categoryId: "BAHAN BAKAR KREATIF",
    content: "Iced matcha lattes and late-night brainstorming sessions.",
    contentId: "Segelas es matcha dan diskusi ide seru selepas kelas kuliah.",
    bgClass: "bg-vienna-offwhite text-vienna-text-heading border border-vienna-lavender/40",
    rotation: -1,
  },
  {
    id: "f4",
    category: "DESK ESSENTIAL",
    categoryId: "WAJIB ADA DI MEJA",
    content: "A pastel ring binder that keeps every project neatly sorted.",
    contentId: "Binder pastel ring yang menjaga semua catatan kuliah tetap rapi.",
    bgClass: "bg-white text-vienna-text-heading border border-vienna-lavender/40",
    rotation: 3,
  },
  {
    id: "f5",
    category: "SOMETHING WE LEARNED",
    categoryId: "SATU HAL YANG KAMI PELAJARI",
    content:
      "\"The web doesn't have to be cold. It can feel as warm as a handwritten letter if you put your heart into it.\"",
    contentId:
      "\"Sebuah website tidak harus terasa kaku dan dingin. Ia bisa terasa sehangat surat tulisan tangan jika dibuat dengan sepenuh hati.\"",
    bgClass: "bg-vienna-lavender-card text-vienna-text-heading",
    rotation: 0,
    isWide: true,
  },
];
