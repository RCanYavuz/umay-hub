"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { TeamProfile, ProjectPost } from "@/features/team-up/types";
import { getProfileById, getProjectById } from "@/features/team-up/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApplyModal } from "@/components/modals/apply-modal"; // Modalı burada da kullanıyoruz!
import { Loader2, ArrowLeft, GraduationCap, MapPin, Briefcase, User, Users, Rocket, MessageSquare, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function TeamUpDetailPage() {
  const params = useParams();
  const id = params.id as string;

  // İki ihtimal var: Ya Profil ya Proje
  const [profile, setProfile] = useState<TeamProfile | null>(null);
  const [project, setProject] = useState<ProjectPost | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Önce Profil mi diye bak
        const profileData = await getProfileById(id);
        if (profileData) {
          setProfile(profileData);
        } else {
          // Değilse Proje mi diye bak
          const projectData = await getProjectById(id);
          setProject(projectData || null);
        }
      } catch (error) {
        console.error("Detay verisi çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  if (!profile && !project) return <div className="container py-12 text-center">Kayıt bulunamadı.</div>;

  // --- DURUM 1: EĞER BİR PROFİLSE (Kişi Detayı) ---
  if (profile) {
    const initials = profile.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase();

    return (
      <div className="container max-w-4xl py-8 mx-auto">
        <ApplyModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            title={`${profile.name} ile İletişim`} 
            type="Team" 
        />
        
        <Link href="/team-up" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Listeye Dön
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sol: Profil Kartı */}
            <div className="md:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 text-center space-y-4 sticky top-24">
                    <div className="h-32 w-32 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center text-4xl font-bold border-4 border-background shadow-lg">
                        {initials}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">{profile.name}</h1>
                        <p className="text-primary font-medium">{profile.role}</p>
                    </div>
                    <div className="flex justify-center gap-2">
                        <Badge variant={profile.availability === "Aktif Arıyor" ? "default" : "secondary"}>
                            {profile.availability}
                        </Badge>
                    </div>
                    <Button className="w-full gap-2" onClick={() => setIsModalOpen(true)}>
                        <MessageSquare className="h-4 w-4" /> Mesaj Gönder
                    </Button>
                </div>
            </div>

            {/* Sağ: Detaylar */}
            <div className="md:col-span-2 space-y-6">
                <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" /> Hakkında
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{profile.bio}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                            <span className="text-xs text-muted-foreground uppercase font-bold">Üniversite</span>
                            <div className="flex items-center gap-2 mt-1">
                                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{profile.university}</span>
                            </div>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                            <span className="text-xs text-muted-foreground uppercase font-bold">Aradığı Şey</span>
                            <div className="flex items-center gap-2 mt-1">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{profile.lookingFor}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-3">Yetenekler</h3>
                        <div className="flex flex-wrap gap-2">
                            {profile.skills.map(skill => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // --- DURUM 2: EĞER BİR PROJEYSE (Takım İlanı) ---
  if (project) {
    return (
      <div className="container max-w-4xl py-8 mx-auto">
        <ApplyModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            title={`${project.title} Ekibine Katıl`} 
            type="Team" 
        />

        <Link href="/team-up" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Listeye Dön
        </Link>

        <div className="bg-card border border-border rounded-xl p-8 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                <div>
                    <div className="flex gap-2 mb-3">
                        <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">{project.status}</Badge>
                        {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                    <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
                    <p className="text-muted-foreground">Proje Lideri: <span className="font-medium text-foreground">{project.leader}</span></p>
                </div>
                <div className="flex flex-col items-center bg-muted p-3 rounded-lg min-w-[100px]">
                    <span className="text-xs text-muted-foreground uppercase font-bold">Ekip</span>
                    <div className="flex items-center gap-1 text-xl font-bold mt-1">
                        <Users className="h-5 w-5" />
                        {project.teamSize} / {project.maxSize}
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <section>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <Rocket className="h-5 w-5 text-primary" /> Proje Detayı
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {project.description}
                    </p>
                </section>

                <section className="bg-muted/30 p-6 rounded-xl border border-border border-dashed">
                    <h3 className="text-lg font-semibold mb-4 text-center">Aranan Roller</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        {project.lookingForRoles.map(role => (
                            <div key={role} className="flex items-center gap-2 bg-background border border-border px-4 py-2 rounded-full shadow-sm">
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                <span className="font-medium">{role}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="flex justify-center pt-4">
                    <Button size="lg" className="px-8" onClick={() => setIsModalOpen(true)}>
                        Projeye Katılma İsteği Gönder
                    </Button>
                </div>
            </div>
        </div>
      </div>
    );
  }

  return null;
}