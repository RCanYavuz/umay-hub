import { TeamProfile, ProjectPost } from "../types";

// 1. MOCK VERİLER: PROFİLLER (Kişiler)
const MOCK_PROFILES: TeamProfile[] = [
  {
    id: "1",
    name: "Ali Yılmaz",
    role: "Developer",
    university: "İstanbul Teknik Üniversitesi",
    skills: ["React", "Next.js", "TypeScript", "Tailwind"],
    bio: "Full-stack web geliştirme ile ilgileniyorum. Startup fikirleri olan bir ekibe dahil olmak istiyorum.",
    availability: "Aktif Arıyor",
    lookingFor: "SaaS projesi için Frontend veya Full-stack rolü."
  },
  {
    id: "2",
    name: "Ayşe Demir",
    role: "Designer",
    university: "Mimar Sinan GSÜ",
    skills: ["Figma", "UI/UX", "Adobe Illustrator"],
    bio: "Kullanıcı deneyimi odaklı arayüz tasarımları yapıyorum. Hackathonlara katılmayı severim.",
    availability: "Aktif Arıyor",
    lookingFor: "Teknofest Eğitim Teknolojileri yarışması için yazılımcı ekip arkadaşları."
  },
  {
    id: "3",
    name: "Mehmet Öz",
    role: "Engineer",
    university: "ODTÜ",
    skills: ["Python", "TensorFlow", "C++", "ROS"],
    bio: "Otonom sistemler ve yapay zeka üzerine çalışıyorum.",
    availability: "Projeye Kapalı",
    lookingFor: "Şu an aktif bir projedeyim."
  }
];

// 2. MOCK VERİLER: PROJELER (Takım İlanları)
const MOCK_PROJECTS: ProjectPost[] = [
  {
    id: "101",
    title: "Otonom Yangın Söndürme İHA'sı",
    description: "Teknofest Savaşan İHA kategorisi için görüntü işleme yapabilen drone geliştiriyoruz. Mekanik tasarım bitti, otonom uçuş yazılımı için destek lazım.",
    tags: ["Teknofest", "İHA", "Python"],
    lookingForRoles: ["Gömülü Yazılımcı", "AI Mühendisi"],
    teamSize: 3,
    maxSize: 5,
    status: "Aktif",
    leader: "Mehmet K."
  },
  {
    id: "102",
    title: "Kampüs İçi Yemek Paylaşım App",
    description: "Öğrencilerin artan yemeklerini paylaşabileceği bir mobil uygulama. Flutter ile yazıyoruz.",
    tags: ["Mobile App", "Sosyal Sorumluluk", "Flutter"],
    lookingForRoles: ["UI/UX Designer", "Backend Dev"],
    teamSize: 2,
    maxSize: 4,
    status: "Aktif",
    leader: "Ayşe D."
  }
];

// --- SERVİS FONKSİYONLARI ---

// Tüm Profilleri Getir
export const getProfiles = async (): Promise<TeamProfile[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PROFILES);
    }, 500);
  });
};

// Tüm Projeleri Getir
export const getProjects = async (): Promise<ProjectPost[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_PROJECTS);
    }, 500);
  });
};

// ID'ye Göre Tek Bir Profil Getir (Detay Sayfası İçin)
export const getProfileById = async (id: string): Promise<TeamProfile | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const profile = MOCK_PROFILES.find((p) => p.id === id);
      resolve(profile);
    }, 500);
  });
};

// ID'ye Göre Tek Bir Proje Getir (Detay Sayfası İçin)
export const getProjectById = async (id: string): Promise<ProjectPost | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = MOCK_PROJECTS.find((p) => p.id === id);
      resolve(project);
    }, 500);
  });
};