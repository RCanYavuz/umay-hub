export type GrantType = "Hibe (Grant)" | "Kredi (Loan)" | "Yarışma Ödülü";
export type GrantStatus = "Başvuruya Açık" | "Yakında" | "Kapandı";

export interface Grant {
  id: string;
  title: string; // Örn: TÜBİTAK 1512
  organization: string; // Örn: TÜBİTAK, KOSGEB
  amount: string; // Örn: 900.000 TL
  type: GrantType;
  deadline: string;
  description: string;
  tags: string[]; // Örn: ["Girişimcilik", "AR-GE", "Lisans"]
  logoUrl?: string; // Kurum logosu için
}