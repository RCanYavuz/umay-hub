import Link from "next/link"; // Link import edildi
import { Calendar, Trophy, Users, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Competition } from "../types";

interface CompetitionCardProps {
  data: Competition;
}

export function CompetitionCard({ data }: CompetitionCardProps) {
  // Basit gün farkı hesaplama
  const calculateDaysLeft = (deadline: string) => {
    const today = new Date();
    const end = new Date(deadline);
    const diffTime = Math.abs(end.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = calculateDaysLeft(data.deadline);

  return (
    <div className="group flex flex-col gap-4 rounded-xl border border-border bg-card text-card-foreground p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      
      {/* Üst Kısım */}
      <div className="flex items-center justify-between">
        <Badge variant="secondary" className="text-secondary-foreground">
          {data.category}
        </Badge>
        
        <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2.5 py-1 rounded-full">
          <Clock className="h-3.5 w-3.5" />
          <span>{daysLeft} Gün Kaldı</span>
        </div>
      </div>

      {/* Başlık */}
      <div>
        <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
          {data.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {data.organizer}
        </p>
      </div>

      {/* Grid Bilgiler */}
      <div className="grid grid-cols-2 gap-3 py-2">
        <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 border border-border/50">
          <Trophy className="h-4 w-4 text-yellow-500" />
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase">Ödül</span>
            <span className="text-sm font-semibold">{data.prize}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 border border-border/50">
          <Users className="h-4 w-4 text-blue-500" />
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase">Takım</span>
            <span className="text-sm font-semibold">{data.teamSize}</span>
          </div>
        </div>
      </div>

      {/* DÜZELTİLEN KISIM: Butonu Link ile sarmaladık */}
      <div className="mt-auto pt-2">
        <Link href={`/competitions/${data.id}`} className="block w-full">
            <Button className="w-full">
            Başvuruyu Tamamla
            </Button>
        </Link>
      </div>
    </div>
  );
}