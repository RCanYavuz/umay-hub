import Link from "next/link";
import { MapPin, Building2, Clock, Banknote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Internship } from "../types";

interface InternshipCardProps {
  data: Internship;
}

export function InternshipCard({ data }: InternshipCardProps) {
  return (
    // bg-white -> bg-card
    // border -> border-border (otomatik zaten ama belirgin olsun)
    <div className="group flex flex-col gap-4 rounded-xl border border-border bg-card text-card-foreground p-5 shadow-sm transition-all hover:shadow-md">
      
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          {/* Logo alanı bg-slate-100 -> bg-muted */}
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-xl font-bold text-muted-foreground">
            {data.company.charAt(0)}
          </div>
          <div>
            {/* text-slate-900 -> text-foreground */}
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {data.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="h-3.5 w-3.5" />
              <span>{data.company}</span>
            </div>
          </div>
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {data.postedAt}
        </span>
      </div>

      {/* Orta Kısım - Badge'ler zaten düzgün, text-slate-600'ü düzeltelim */}
      <div className="flex flex-wrap gap-2">
         {/* ... Badge kısımları aynı kalsın ... */}
      </div>

      <p className="line-clamp-2 text-sm text-muted-foreground">
        {data.description}
      </p>

      {/* Alt Kısım: Aksiyon */}
      <div className="mt-auto pt-2">
        <Link href={`/internships/${data.id}`} className="w-full">
            <Button className="w-full bg-slate-900 hover:bg-blue-600 transition-colors">
                İlanı İncele
            </Button>
        </Link>
      </div>
    </div>
  );
}