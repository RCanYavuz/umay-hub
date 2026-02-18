export type Role = "Developer" | "Designer" | "Product Manager" | "Marketing" | "Engineer";
export type Availability = "Aktif Arıyor" | "Projeye Kapalı";

export interface TeamProfile {
  id: string;
  name: string;
  role: Role;
  university: string; // Örn: İTÜ, ODTÜ
  skills: string[]; // Örn: ["React", "Node.js", "Figma"]
  bio: string;
  avatarUrl?: string; // Profil fotoğrafı (opsiyonel)
  availability: Availability;
  lookingFor: string; // Örn: "Teknofest için takım arkadaşı"
}
export interface ProjectPost {
  id: string;
  title: string;
  description: string;
  tags: string[]; // Örn: ["Teknofest", "Sağlık", "Yapay Zeka"]
  lookingForRoles: string[]; // Örn: ["Backend Dev", "UI Designer"]
  teamSize: number; // Şu anki kişi sayısı
  maxSize: number; // Hedeflenen kişi sayısı
  status: "Aktif" | "Tamamlandı";
  leader: string; // Proje liderinin adı
}