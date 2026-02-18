export type CompetitionStatus = "Başvurular Açık" | "Değerlendiriliyor" | "Tamamlandı";

export interface Competition {
  id: string;
  title: string;
  organizer: string; // Örn: T3 Vakfı, Google
  deadline: string; // YYYY-MM-DD formatında
  prize: string; // Örn: 100.000 TL
  category: string; // Örn: İHA, Hackathon, FinTech
  teamSize: string; // Örn: "2-5 Kişi" veya "Bireysel"
  status: CompetitionStatus;
  description: string;
}