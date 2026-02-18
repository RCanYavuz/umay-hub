export type TicketType = "Öneri" | "Şikayet" | "Hata Bildirimi" | "Destek";

export interface SupportTicket {
  type: TicketType;
  email: string; // Geri dönüş için
  message: string;
}