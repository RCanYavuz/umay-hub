"use client";

import { useEffect, useState } from "react";
import { TeamProfile, ProjectPost } from "@/features/team-up/types";
import { getProfiles, getProjects } from "@/features/team-up/services/api";
import { ProfileCard } from "@/features/team-up/components/profile-card";
import { ProjectCard } from "@/features/team-up/components/project-card";
import { Loader2, UserPlus, Users, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TeamUpPage() {
  // State: Hangi sekmedeyiz? "people" veya "projects"
  const [activeTab, setActiveTab] = useState<"people" | "projects">("people");
  
  // Data State
  const [profiles, setProfiles] = useState<TeamProfile[]>([]);
  const [projects, setProjects] = useState<ProjectPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Verileri Çek
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Promise.all ile ikisini aynı anda çekiyoruz
        const [profilesData, projectsData] = await Promise.all([
            getProfiles(),
            getProjects()
        ]);
        setProfiles(profilesData);
        setProjects(projectsData);
      } catch (error) {
        console.error("Veriler çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container py-8 mx-auto">
      
      {/* Başlık */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Users className="h-8 w-8 text-primary" />
            Ekip & Proje Pazarı
          </h1>
          <p className="text-muted-foreground">
            İster ekibine arkadaş bul, ister hayalindeki projeye katıl.
          </p>
        </div>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          İlan Oluştur
        </Button>
      </div>

      {/* SEKME (TAB) YAPISI - MODERN GÖRÜNÜM */}
      <div className="flex justify-center mb-8">
        <div className="flex p-1 bg-muted rounded-lg border border-border">
            <button
                onClick={() => setActiveTab("people")}
                className={cn(
                    "px-6 py-2 rounded-md text-sm font-medium transition-all",
                    activeTab === "people" 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                )}
            >
                Yetenekler (Kişiler)
            </button>
            <button
                onClick={() => setActiveTab("projects")}
                className={cn(
                    "px-6 py-2 rounded-md text-sm font-medium transition-all",
                    activeTab === "projects" 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                )}
            >
                Projeler (Takımlar)
            </button>
        </div>
      </div>

      {/* İÇERİK ALANI */}
      <div>
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
            // Koşullu Render: Hangi sekme aktifse onu göster
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab === "people" ? (
                    profiles.length > 0 ? (
                        profiles.map((profile) => (
                            <ProfileCard key={profile.id} data={profile} />
                        ))
                    ) : (
                        <EmptyState message="Henüz profil bulunmuyor." />
                    )
                ) : (
                    projects.length > 0 ? (
                        projects.map((project) => (
                            <ProjectCard key={project.id} data={project} />
                        ))
                    ) : (
                        <EmptyState message="Henüz proje ilanı bulunmuyor." />
                    )
                )}
            </div>
        )}
      </div>
    </div>
  );
}

// Ufak bir yardımcı bileşen
function EmptyState({ message }: { message: string }) {
    return (
        <div className="col-span-full rounded-lg border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">{message}</p>
        </div>
    )
}