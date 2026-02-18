"use client";

import { useState } from "react";
import { MessageSquarePlus, X, Send, Loader2, CheckCircle2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TicketType } from "../types";
import { cn } from "@/lib/utils";

// Şimdilik örnek alıcı listemiz
const RECIPIENTS = ["Technomay", "TBMM", "Rektörlük", "Öğrenci İşleri"];

export function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form State
  const [type, setType] = useState<TicketType>("Öneri");
  const [recipient, setRecipient] = useState("Technomay"); // Varsayılan alıcı
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Backend'e gidecek veri paketi (Simülasyon)
    const payload = {
      type,
      recipient, // Yeni eklediğimiz alan
      email,
      message
    };
    
    console.log("Gönderilen Destek Talebi:", payload);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsOpen(false);
        setMessage("");
        setEmail("");
        setType("Öneri");
        setRecipient("Technomay"); // Resetle
      }, 2500);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      
      {/* 1. FORM PENCERESİ */}
      <div
        className={cn(
          "w-80 md:w-96 rounded-xl border border-border bg-card shadow-2xl transition-all duration-300 origin-bottom-right overflow-hidden",
          isOpen 
            ? "opacity-100 scale-100 translate-y-0" 
            : "opacity-0 scale-95 translate-y-4 pointer-events-none h-0"
        )}
      >
        {/* Header */}
        <div className="bg-primary px-4 py-3 flex items-center justify-between">
          <h3 className="text-primary-foreground font-semibold flex items-center gap-2">
            <MessageSquarePlus className="h-4 w-4" />
            Bize Ulaşın
          </h3>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-3 animate-in fade-in zoom-in">
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="font-semibold text-foreground">Mesajın İletildi!</h4>
              <p className="text-sm text-muted-foreground">
                Bildirimin <span className="font-bold text-foreground">{recipient}</span> birimine başarıyla yönlendirildi.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* KONU SEÇİMİ */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Konu</label>
                <div className="grid grid-cols-4 gap-2">
                  {["Öneri", "Şikayet", "Hata", "Destek"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t as TicketType)}
                      className={cn(
                        "text-[10px] md:text-xs border rounded px-1 py-1.5 transition-colors truncate",
                        type === t 
                          ? "bg-primary/10 border-primary text-primary font-medium" 
                          : "border-input text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* YENİ EKLENEN KISIM: ALICI SEÇİMİ */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                    <Building2 className="h-3 w-3" />
                    İletilecek Kurum / Birim
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {RECIPIENTS.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRecipient(r)}
                      className={cn(
                        "text-xs border rounded px-2 py-2 transition-colors text-left",
                        recipient === r 
                          ? "bg-primary/10 border-primary text-primary font-medium" 
                          : "border-input text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* EMAIL */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">E-posta Adresin</label>
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="iletisim@ornek.com"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {/* MESAJ */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Mesajın</label>
                <textarea 
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Lütfen detaylı bilgi verin..."
                  className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gönderiliyor...
                  </>
                ) : (
                  <>
                    Gönder <Send className="ml-2 h-3 w-3" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* FAB BUTONU */}
      <Button
        size="icon"
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-transform hover:scale-105",
          isOpen ? "rotate-90 bg-muted text-muted-foreground hover:bg-muted/80" : "bg-primary text-primary-foreground"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
            <X className="h-6 w-6" />
        ) : (
            <MessageSquarePlus className="h-6 w-6" />
        )}
      </Button>
    </div>
  );
}