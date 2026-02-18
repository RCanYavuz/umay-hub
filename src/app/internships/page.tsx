"use client";

import { useEffect, useState } from "react";
import { Internship } from "@/features/internships/types";
import { getInternships } from "@/features/internships/services/api";
import { InternshipCard } from "@/features/internships/components/internship-card";
import { InternshipFilters } from "@/features/internships/components/internship-filters";
import { Loader2 } from "lucide-react";

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getInternships();
        setInternships(data);
      } catch (error) {
        console.error("Veri çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container py-8 mx-auto">
      {/* Sayfa Başlığı */}
      <div className="mb-8 space-y-2">
        {/* text-slate-900 -> text-foreground (Burası düzeldi) */}
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Staj İlanları</h1>
        {/* text-slate-500 -> text-muted-foreground */}
        <p className="text-muted-foreground">
          Kariyerine harika bir başlangıç yapman için en güncel fırsatlar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="sticky top-24">
             <InternshipFilters />
          </div>
        </aside>

        <main className="md:col-span-3">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : internships.length > 0 ? (
            <div className="grid gap-4">
              {internships.map((internship) => (
                <InternshipCard key={internship.id} data={internship} />
              ))}
            </div>
          ) : (
            // Border ve text renklerini düzelttik
            <div className="rounded-lg border border-dashed border-border p-8 text-center">
              <p className="text-muted-foreground">Şu an aktif ilan bulunmuyor.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}