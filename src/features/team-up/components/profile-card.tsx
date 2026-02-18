import Link from "next/link"; // EKLENDİ
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TeamProfile } from "../types";
import { GraduationCap, MessageSquare } from "lucide-react";

interface ProfileCardProps {
  data: TeamProfile;
}

export function ProfileCard({ data }: ProfileCardProps) {
  const initials = data.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      
      {/* Üst Kısım: Avatar ve İsim */}
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
          {initials}
        </div>
        <div>
          <h3 className="font-bold text-lg leading-none">{data.name}</h3>
          <span className="text-sm text-primary font-medium">{data.role}</span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <GraduationCap className="h-3 w-3" />
            <span>{data.university}</span>
          </div>
        </div>
      </div>

      {/* Bio ve Arayış */}
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {data.bio}
        </p>
        <div className="text-xs bg-muted/50 p-2 rounded border border-border/50">
          <span className="font-semibold text-foreground">Arıyor: </span>
          <span className="text-muted-foreground">{data.lookingFor}</span>
        </div>
      </div>

      {/* Yetenekler (Skills) */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
        {data.skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs font-normal">
            {skill}
          </Badge>
        ))}
      </div>

      {/* Aksiyon Butonu - LINK EKLENDİ */}
      <div className="pt-4 mt-2">
        <Link href={`/team-up/${data.id}`} className="block w-full">
            <Button className="w-full gap-2" variant="outline">
            <MessageSquare className="h-4 w-4" />
            İletişime Geç
            </Button>
        </Link>
      </div>
    </div>
  );
}