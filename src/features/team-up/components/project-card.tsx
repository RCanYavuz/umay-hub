import Link from "next/link"; // EKLENDİ
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectPost } from "../types";
import { Users, ArrowRight } from "lucide-react";

interface ProjectCardProps {
  data: ProjectPost;
}

export function ProjectCard({ data }: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      
      {/* Üst Kısım: Başlık ve Doluluk */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
           <Badge variant="outline" className="mb-2 w-fit bg-primary/10 text-primary border-primary/20">
              {data.status}
           </Badge>
           <h3 className="font-bold text-lg leading-tight">{data.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium bg-muted px-2 py-1 rounded-full text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>{data.teamSize}/{data.maxSize}</span>
        </div>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-2">
        {data.description}
      </p>

      {/* Aranan Roller */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-foreground">Aranan Roller:</span>
        <div className="flex flex-wrap gap-1.5">
            {data.lookingForRoles.map((role) => (
                <Badge key={role} variant="destructive" className="text-xs">
                    {role}
                </Badge>
            ))}
        </div>
      </div>

      {/* Etiketler ve Aksiyon - LINK EKLENDİ */}
      <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/50">
         <div className="flex -space-x-2">
            {[...Array(data.teamSize)].map((_, i) => (
                <div key={i} className="h-6 w-6 rounded-full border-2 border-background bg-slate-300 dark:bg-slate-700 flex items-center justify-center text-[8px]">
                   User
                </div>
            ))}
         </div>
         
         <Link href={`/team-up/${data.id}`}>
             <Button size="sm" className="gap-2">
                Projeye Katıl <ArrowRight className="h-3 w-3" />
             </Button>
         </Link>
      </div>
    </div>
  );
}