"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Competition } from "@/features/competitions/types";
import { getCompetitionById } from "@/features/competitions/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, Trophy, Users, Clock, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function CompetitionDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [comp, setComp] = useState<Competition | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const data = await getCompetitionById(id);
        setComp(data || null);
      } catch (error) {
        console.error("Yarışma detayı çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  
  if (!comp) return <div className="container py-12 text-center">Yarışma bulunamadı.</div>;

  // Gün hesaplama
  const daysLeft = Math.ceil(Math.abs(new Date(comp.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="container max-w-5xl py-8 mx-auto">
      <Link href="/competitions" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Tüm Yarışmalara Dön
      </Link>

      {/* Üst Banner Kartı */}
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-12 text-center md:text-left shadow-sm">
        {/* Arkaplan Efekti */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-2xl">
                <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">{comp.category}</Badge>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">{comp.title}</h1>
                <p className="text-lg text-muted-foreground font-medium">Düzenleyen: {comp.organizer}</p>
            </div>

            {/* Kalan Süre Kutusu */}
            <div className="flex flex-col items-center justify-center p-4 bg-background/50 backdrop-blur-sm rounded-xl border border-border min-w-[140px]">
                <Clock className="h-6 w-6 text-orange-500 mb-2" />
                <span className="text-2xl font-bold text-foreground">{daysLeft}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Gün Kaldı</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        
        {/* Detaylar */}
        <div className="md:col-span-2 space-y-8">
            <section className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Yarışma Hakkında
                </h3>
                <p className="text-muted-foreground leading-relaxed">{comp.description}</p>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-card p-6 rounded-xl border border-border flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                        <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Büyük Ödül</p>
                        <p className="text-xl font-bold text-foreground">{comp.prize}</p>
                    </div>
                 </div>

                 <div className="bg-card p-6 rounded-xl border border-border flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                        <Users className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Takım Yapısı</p>
                        <p className="text-xl font-bold text-foreground">{comp.teamSize}</p>
                    </div>
                 </div>
            </section>
        </div>

        {/* Yan Panel (Aksiyon) */}
        <div className="md:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24 space-y-6 shadow-sm">
                <h3 className="font-semibold text-foreground">Başvuru Bilgileri</h3>
                
                <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="text-sm text-muted-foreground">Son Başvuru</span>
                        <span className="font-medium">{comp.deadline}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                        <span className="text-sm text-muted-foreground">Durum</span>
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                            {comp.status}
                        </Badge>
                    </div>
                </div>

                <Button className="w-full gap-2" size="lg">
                    Başvuruyu Tamamla <ExternalLink className="h-4 w-4" />
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                    Başvuru için resmi siteye yönlendirileceksiniz.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}