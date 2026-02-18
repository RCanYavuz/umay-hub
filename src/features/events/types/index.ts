export type EventFormat = "Online" | "Fiziksel" | "Hibrit";
export type EventCategory = "Teknoloji" | "Kariyer" | "Sosyal" | "Workshop";

export interface Event {
  id: string;
  title: string;
  organizer: string; // Örn: IEEE ODTÜ, GDG İstanbul
  date: string; // ISO String (2026-04-15T14:00:00)
  location: string; // Örn: Kültür Kongre Merkezi veya Zoom Linki
  format: EventFormat;
  category: EventCategory;
  description: string;
  attendees: number; // Katılımcı sayısı
  imageUrl?: string; // Etkinlik afişi (opsiyonel)
}