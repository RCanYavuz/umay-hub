"use client";

import { useState } from "react";
import { X, UploadCloud, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string; // "Frontend Stajı" veya "Teknofest Takımı" gibi
  type: "Job" | "Team" | "Event"; // Başvuru tipi
}

export function ApplyModal({ isOpen, onClose, title, type }: ApplyModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // API isteği simülasyonu
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1500);
  };

  const handleClose = () => {
    setStep("form");
    setNote("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-md rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Kapatma Butonu */}
        <button 
          onClick={handleClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* --- ADIM 1: FORM --- */}
        {step === "form" && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="space-y-2 text-center">
              <h3 className="text-xl font-bold tracking-tight">Başvurunu Tamamla</h3>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{title}</span> için başvuruyorsun.
              </p>
            </div>

            {/* CV Yükleme Alanı */}
            <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-muted/50 transition-colors cursor-pointer group">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <UploadCloud className="h-5 w-5" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-medium">CV Yükle veya Sürükle</p>
                <p className="text-xs text-muted-foreground">PDF, DOCX (Max 5MB)</p>
              </div>
            </div>

            {/* Not Alanı */}
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Kısa Bir Not Ekle (Opsiyonel)
              </label>
              <textarea 
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Neden seni seçmeliyiz?"
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" className="w-full" onClick={handleClose}>
                Vazgeç
              </Button>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gönderiliyor
                  </>
                ) : (
                  "Başvuruyu Gönder"
                )}
              </Button>
            </div>
          </form>
        )}

        {/* --- ADIM 2: BAŞARILI --- */}
        {step === "success" && (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-foreground">Harika! 🎉</h3>
              <p className="text-muted-foreground max-w-[260px] mx-auto">
                Başvurunu aldık. İlgili ekip inceledikten sonra sana e-posta yoluyla dönüş yapacak.
              </p>
            </div>

            <div className="w-full pt-4">
              <Button onClick={handleClose} className="w-full" variant="outline">
                Tamamdır
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}