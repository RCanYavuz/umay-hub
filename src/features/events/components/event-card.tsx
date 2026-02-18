import Link from "next/link"; // Link eklendi
import { MapPin, Users, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Event } from "../types";

interface EventCardProps {
  data: Event;
}

export function EventCard({ data }: EventCardProps) {
  const eventDate = new Date(data.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleString('tr-TR', { month: 'long' });
  const time = eventDate.toLocaleString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="group flex flex-col md:flex-row gap-6 rounded-xl border border-border bg-card text-card-foreground p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      
      {/* Sol Taraf: Tarih Kutusu */}
      <div className="flex flex-col items-center justify-center h-24 w-24 md:h-auto md:w-32 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
        <span className="text-3xl font-bold">{day}</span>
        <span className="text-sm font-medium uppercase">{month}</span>
        <span className="mt-1 text-xs text-muted-foreground">{time}</span>
      </div>

      {/* Sağ Taraf: Detaylar */}
      <div className="flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
                {data.category}
            </Badge>
            {data.format === "Online" ? (
                <Badge variant="secondary" className="gap-1">
                    <Video className="h-3 w-3" /> Online
                </Badge>
            ) : (
                <Badge variant="secondary" className="gap-1">
                    <MapPin className="h-3 w-3" /> Fiziksel
                </Badge>
            )}
        </div>

        <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
          {data.title}
        </h3>
        
        <p className="text-sm font-medium text-muted-foreground">
          Düzenleyen: <span className="text-foreground">{data.organizer}</span>
        </p>

        <p className="line-clamp-2 text-sm text-muted-foreground mt-1">
          {data.description}
        </p>

        {/* Alt Bilgi ve Buton */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{data.attendees} Katılımcı</span>
            </div>
            
            {/* LINK EKLENDİ */}
            <Link href={`/events/${data.id}`}>
                <Button size="sm">İncele & Kaydol</Button>
            </Link>
        </div>
      </div>
    </div>
  );
}