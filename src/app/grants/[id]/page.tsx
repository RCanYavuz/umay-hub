"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Grant } from "@/features/grants/types";
import { getGrantById } from "@/features/grants/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Banknote, Calendar, Building2, ArrowLeft, CheckCircle, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function GrantDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [grant, setGrant] = useState<Grant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const data = await getGrantById(id);
        setGrant(data || null);
      } catch (error) {
        console.error("Hibe detayı çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  
  if (!grant) return <div className="container py-12 text-center">Hibe programı bulunamadı.</div>;

  return (
    <div className="container max-w-4xl py-8 mx-auto">
      <Link href="/grants" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Tüm Hibelere Dön
      </Link>

      {/* Ana Başlık ve Tutar Kartı */}
      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm mb-8 relative overflow-hidden">
        {/* Dekoratif Arka Plan */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6 md:items-center">
            <div className="space-y-3">
                <div className="flex gap-2">
                    <Badge variant="outline">{grant.organization}</Badge>
                    <Badge variant="secondary">{grant.type}</Badge>
                </div>
                <h1 className="text-3xl font-bold text-foreground">{grant.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Son Başvuru: {grant.deadline}</span>
                </div>
            </div>

            {/* Fiyat Kutusu */}
            <div className="flex flex-col items-end justify-center px-6 py-4 bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 rounded-xl">
                <span className="text-sm text-green-700 dark:text-green-400 font-medium mb-1">Destek Üst Limiti</span>
                <div className="flex items-center gap-2 text-3xl font-bold text-green-600 dark:text-green-400">
                    <Banknote className="h-8 w-8" />
                    {grant.amount}
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sol Taraf: Açıklama */}
        <div className="md:col-span-2 space-y-8">
            <section>
                <h3 className="text-xl font-semibold mb-4">Program Hakkında</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                    {grant.description}
                </p>
            </section>

            <section>
                <h3 className="text-xl font-semibold mb-4">Kimler Başvurabilir?</h3>
                <div className="space-y-3">
                    {/* Mock Data'da requirements olmadığı için genel maddeler koyuyorum */}
                    <div className="flex gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                        <span className="text-muted-foreground">T.C. vatandaşı olan girişimciler</span>
                    </div>
                    <div className="flex gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                        <span className="text-muted-foreground">Şirket kurulumunu tamamlamamış veya yeni kurmuş olanlar</span>
                    </div>
                    <div className="flex gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                        <span className="text-muted-foreground">Yenilikçi ve teknolojik iş fikrine sahip olanlar</span>
                    </div>
                </div>
            </section>
        </div>

        {/* Sağ Taraf: Etiketler ve Başvuru */}
        <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <h4 className="font-semibold mb-3">Odak Alanları</h4>
                    <div className="flex flex-wrap gap-2">
                        {grant.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">#{tag}</Badge>
                        ))}
                    </div>
                </div>

                <Button size="lg" className="w-full gap-2 text-lg h-12">
                    Resmi Siteye Git <ExternalLink className="h-5 w-5" />
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}