import Link from "next/link"; // Link bileşeni eklendi (Sayfa yönlendirmesi için şart)
import { ArrowUpRight, Banknote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Grant } from "../types";

interface GrantCardProps {
  data: Grant;
}

export function GrantCard({ data }: GrantCardProps) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      
      {/* Üst Kısım: Kurum ve Süre */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="bg-background text-muted-foreground border-border">
          {data.organization}
        </Badge>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            data.deadline === "Sürekli Açık" 
            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
            : "bg-muted text-muted-foreground"
        }`}>
          {data.deadline}
        </span>
      </div>

      {/* Orta Kısım: Başlık ve Para Miktarı */}
      <div className="space-y-2">
        <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
          {data.title}
        </h3>
        
        <div className="flex items-center gap-2 text-2xl font-bold text-primary">
          <Banknote className="h-6 w-6" />
          {data.amount}
        </div>
      </div>

      {/* Açıklama */}
      <p className="line-clamp-2 text-sm text-muted-foreground">
        {data.description}
      </p>

      {/* Etiketler (Tags) */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {data.tags.map((tag) => (
          <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md">
            #{tag}
          </span>
        ))}
      </div>

      {/* Aksiyon Butonu - Link ile Sarmalandı */}
      <div className="pt-4 mt-2 border-t border-border">
        {/* href kısmında data.id kullanarak dinamik yönlendirme yapıyoruz */}
        <Link href={`/grants/${data.id}`} className="block w-full">
            <Button className="w-full gap-2 group-hover:bg-primary group-hover:text-primary-foreground" variant="secondary">
              Başvuru Detayları
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Button>
        </Link>
      </div>
    </div>
  );
}