import { Internship } from "../types";

// 1. MOCK VERİLERİMİZ (Bu veri havuzu her iki fonksiyon için de gerekli)
const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: "1",
    title: "Frontend Developer Stajyeri",
    company: "Technomay Yazılım",
    location: "İstanbul (Anadolu)",
    type: "Hybrid",
    category: "Yazılım",
    salary: "Asgari Ücret",
    postedAt: "2026-02-15",
    description: "Modern web teknolojileriyle (React, Next.js) proje geliştirecek stajyerler arıyoruz. Ekibimizle birlikte gerçek projelerde görev alacak, kod review süreçlerine katılacaksınız.",
    requirements: ["HTML/CSS/JS bilgisi", "React ekosistemine aşinalık", "Git kullanımı", "Öğrenmeye hevesli"],
  },
  {
    id: "2",
    title: "Sosyal Medya Asistanı",
    company: "Creative Agency",
    location: "İzmir",
    type: "Remote",
    category: "Pazarlama",
    postedAt: "2026-02-14",
    description: "Markalarımızın sosyal medya hesaplarını yönetecek, içerik takvimi oluşturacak yaratıcı ekip arkadaşlar.",
    requirements: ["Canva veya Photoshop", "Türkçeyi iyi kullanabilen", "Trendleri takip eden"],
  },
  {
    id: "3",
    title: "Gömülü Sistemler Stajyeri",
    company: "Savunma Sanayi A.Ş.",
    location: "Ankara",
    type: "On-site",
    category: "Mühendislik",
    salary: "Yemek + Yol",
    postedAt: "2026-02-10",
    description: "STM32 ve ARM mimarisi üzerine çalışacak uzun dönem stajyer arıyoruz.",
    requirements: ["C/C++", "Elektronik devre bilgisi", "Mikrodenetleyici programlama"],
  },
];

// 2. LİSTELEME İÇİN (getInternships) - Hata veren kısım burasıydı, geri getirdik.
export const getInternships = async (): Promise<Internship[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_INTERNSHIPS);
    }, 500);
  });
};

// 3. DETAY İÇİN (getInternshipById) - Yeni eklediğimiz kısım.
export const getInternshipById = async (id: string): Promise<Internship | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const internship = MOCK_INTERNSHIPS.find((item) => item.id === id);
      resolve(internship);
    }, 500);
  });
};