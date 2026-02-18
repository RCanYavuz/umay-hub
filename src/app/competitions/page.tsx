"use client";

import { useEffect, useState } from "react";
import { Competition } from "@/features/competitions/types";
import { getCompetitions } from "@/features/competitions/services/api";
import { CompetitionCard } from "@/features/competitions/components/competition-card";
import { Loader2, Trophy } from "lucide-react";

export default function CompetitionsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCompetitions();
        setCompetitions(data);
      } catch (error) {
        console.error("Yarışma verileri çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container py-8 mx-auto">
      
      {/* Hero Section */}
      <div className="relative mb-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-12 md:px-12 md:py-16 overflow-hidden text-white shadow-lg">
        {/* Dekoratif Arka Plan */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Trophy className="h-6 w-6 text-yellow-300" />
             </div>
             <span className="font-semibold text-blue-100 tracking-wide">YARIŞMA VE HACKATHONLAR</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Sınırlarını Zorla, <br/> Ödülleri Kazan.
          </h1>
          <p className="text-lg text-blue-100 max-w-lg">
            Türkiye'nin ve dünyanın en prestijli teknoloji yarışmalarına katıl, 
            yeteneğini kanıtla ve büyük ödüllerin sahibi ol.
          </p>
        </div>
      </div>

      {/* Liste */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Aktif Başvurular</h2>
        
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : competitions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitions.map((comp) => (
              <CompetitionCard key={comp.id} data={comp} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">Şu an aktif yarışma bulunmuyor.</p>
          </div>
        )}
      </div>
    </div>
  );
}