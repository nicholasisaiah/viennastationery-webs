export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleId: string;
  image: string;
  contribution: string;
  contributionId: string;
  obsessedWith: string;
  obsessedWithId: string;
}

export const TEAM_DATA: TeamMember[] = [
  {
    id: "t1",
    name: "Carmen Jessalyn Tjong Malik",
    role: "VISUAL DESIGN",
    roleId: "DESAIN VISUAL",
    image: "/team/carmen.jpg",
    contribution:
      '"Every color, every curve, every little detail you see here — that\'s all mine."',
    contributionId:
      '"Setiap warna, setiap lekukan, dan setiap detail kecil yang kamu lihat di sini — semuanya hasil sentuhanku."',
    obsessedWith: "Aesthetic Pinterest boards",
    obsessedWithId: "Moodboard Pinterest estetik",
  },
  {
    id: "t2",
    name: "Hendri",
    role: "CREATIVE DIRECTION",
    roleId: "ARAHAN KREATIF",
    image: "/team/hendri.jpg",
    contribution:
      '"Shaping the story and soul of Vienna — from mood boards to the voice behind every word."',
    contributionId:
      '"Merangkai cerita dan jiwa Vienna — mulai dari moodboard hingga nada di balik setiap untaian kata."',
    obsessedWith: "Storytelling & visual narratives",
    obsessedWithId: "Storytelling & narasi visual",
  },
  {
    id: "t3",
    name: "Nicholas Isaiah",
    role: "WEB DEVELOPMENT",
    roleId: "PENGEMBANGAN WEB",
    image: "/team/nicholas.jpg",
    contribution:
      '"Building every pixel of this website — from database to deployment."',
    contributionId:
      '"Membangun setiap piksel dari website ini — mulai dari arsitektur database hingga tayang sempurna."',
    obsessedWith: "Building things that actually work",
    obsessedWithId: "Membangun sistem yang benar-benar berjalan mulus",
  },
];
