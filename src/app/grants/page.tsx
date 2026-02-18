"use client";

import { useEffect, useState } from "react";
import { Grant } from "@/features/grants/types";
import { getGrants } from "@/features/grants/services/api";
import { GrantCard } from "@/features/grants/components/grant-card";
import { Loader2, Rocket } from "lucide-react";

export default function GrantsPage() {
  const [grants, setGrants] = useState<Grant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getGrants();
        setGrants(data);
      } catch (error) {
        console.error("Hibe verileri çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container py-8 mx-auto">
      {/* Sayfa Başlığı */}
      <div className="mb-10 text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Rocket className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Girişimcilik ve Hibe Destekleri
        </h1>
        <p className="text-muted-foreground text-lg">
          Fikrini işe dönüştürmek için ihtiyacın olan sermaye burada. 
          TÜBİTAK, KOSGEB ve daha fazlası.
        </p>
      </div>

      {/* İçerik Alanı */}
      <div className="mt-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : grants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grants.map((grant) => (
              <GrantCard key={grant.id} data={grant} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">Şu an aktif hibe programı bulunmuyor.</p>
          </div>
        )}
      </div>
    </div>
  );
}