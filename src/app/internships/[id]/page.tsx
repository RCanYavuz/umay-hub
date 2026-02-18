"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // URL'den ID'yi okumak için
import { Internship } from "@/features/internships/types";
import { getInternshipById } from "@/features/internships/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApplyModal } from "@/components/modals/apply-modal"; // Modal Bileşeni
import { Loader2, MapPin, Clock, Building2, ArrowLeft, CheckCircle2, Share2 } from "lucide-react";
import Link from "next/link";

export default function InternshipDetailPage() {
  const params = useParams(); // URL'deki [id] parametresini alır
  const id = params.id as string;

  const [internship, setInternship] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state'i

  // Veriyi Çekme İşlemi
  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const data = await getInternshipById(id);
        setInternship(data || null);
      } catch (error) {
        console.error("İlan detayı çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Yükleniyor Durumu
  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // İlan Bulunamadı Durumu
  if (!internship) {
    return (
      <div className="container py-12 text-center">
        <h2 className="text-2xl font-bold">İlan Bulunamadı</h2>
        <p className="text-muted-foreground mb-4">Aradığınız ilan yayından kaldırılmış olabilir.</p>
        <Link href="/internships">
            <Button variant="outline">Listeye Dön</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-8 mx-auto">
      
      {/* BAŞVURU MODALI (Gizli, state true olunca açılır) */}
      <ApplyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={internship.title}
        type="Job"
      />

      {/* Geri Dön Butonu */}
      <Link href="/internships" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Tüm İlanlara Dön
      </Link>

      {/* Başlık Alanı (Header) */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-border">
        <div className="flex gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl font-bold text-muted-foreground border border-border">
                {internship.company.charAt(0)}
            </div>
            <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">{internship.title}</h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        <span className="font-medium text-foreground">{internship.company}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{internship.location}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{internship.postedAt} tarihinde yayınlandı</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex gap-3">
            <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
            </Button>
            {/* Modal'ı Tetikleyen Buton */}
            <Button size="lg" className="w-full md:w-auto" onClick={() => setIsModalOpen(true)}>
                Şimdi Başvur
            </Button>
        </div>
      </div>

      {/* İçerik Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        
        {/* Sol Kolon: Ana İçerik */}
        <div className="md:col-span-2 space-y-8">
            <section>
                <h3 className="text-xl font-semibold text-foreground mb-4">Pozisyon Hakkında</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {internship.description}
                </p>
            </section>

            <section>
                <h3 className="text-xl font-semibold text-foreground mb-4">Aranan Nitelikler</h3>
                <ul className="space-y-3">
                    {internship.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{req}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>

        {/* Sağ Kolon: Özet Bilgi Kartı */}
        <div className="md:col-span-1">
            <div className="rounded-xl border border-border bg-card p-6 space-y-6 sticky top-24 shadow-sm">
                <h3 className="font-semibold text-foreground">İlan Özeti</h3>
                
                <div className="space-y-4">
                    <div>
                        <span className="text-xs text-muted-foreground uppercase font-medium">Çalışma Şekli</span>
                        <div className="mt-1">
                            <Badge variant="secondary">{internship.type}</Badge>
                        </div>
                    </div>

                    <div>
                        <span className="text-xs text-muted-foreground uppercase font-medium">Departman</span>
                        <p className="text-foreground font-medium mt-1">{internship.category}</p>
                    </div>

                    {internship.salary && (
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-medium">Maaş / İmkanlar</span>
                            <p className="text-foreground font-medium mt-1">{internship.salary}</p>
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-border">
                    {/* Modal'ı Tetikleyen İkinci Buton */}
                    <Button className="w-full" size="lg" onClick={() => setIsModalOpen(true)}>
                        Şimdi Başvur
                    </Button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}