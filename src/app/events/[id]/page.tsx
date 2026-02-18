"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Event } from "@/features/events/types";
import { getEventById } from "@/features/events/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, MapPin, Users, Video, ArrowLeft, Clock, Share2 } from "lucide-react";
import Link from "next/link";

export default function EventDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const data = await getEventById(id);
        setEvent(data || null);
      } catch (error) {
        console.error("Etkinlik detayı çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  
  if (!event) return <div className="container py-12 text-center">Etkinlik bulunamadı.</div>;

  // Tarih Formatlama
  const eventDate = new Date(event.date);
  const fullDate = eventDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
  const time = eventDate.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="container max-w-4xl py-8 mx-auto">
      <Link href="/events" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Tüm Etkinliklere Dön
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sol Taraf: Detaylar */}
        <div className="md:col-span-2 space-y-8">
            {/* Başlık Kartı */}
            <div>
                <div className="flex gap-2 mb-4">
                    <Badge>{event.category}</Badge>
                    <Badge variant="outline">{event.format}</Badge>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{event.title}</h1>
                <p className="text-lg text-muted-foreground">Düzenleyen: <span className="font-semibold text-foreground">{event.organizer}</span></p>
            </div>

            {/* Görsel Alanı (Placeholder) */}
            <div className="aspect-video w-full rounded-xl bg-muted/50 border border-border flex items-center justify-center text-muted-foreground">
                <span className="text-sm">Etkinlik Görseli / Afiş Alanı</span>
            </div>

            {/* Açıklama */}
            <section>
                <h3 className="text-xl font-bold mb-4">Etkinlik Detayları</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {event.description}
                </p>
            </section>
        </div>

        {/* Sağ Taraf: Bilet / Kayıt Kartı */}
        <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
                
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-6">
                    <h3 className="font-semibold text-lg text-center border-b border-border pb-4">Etkinlik Bilgileri</h3>
                    
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div>
                                <span className="block font-medium text-foreground">Tarih</span>
                                <span className="text-sm text-muted-foreground">{fullDate}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div>
                                <span className="block font-medium text-foreground">Saat</span>
                                <span className="text-sm text-muted-foreground">{time}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            {event.format === "Online" ? <Video className="h-5 w-5 text-primary shrink-0 mt-0.5" /> : <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />}
                            <div>
                                <span className="block font-medium text-foreground">Konum</span>
                                <span className="text-sm text-muted-foreground">{event.location}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Users className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div>
                                <span className="block font-medium text-foreground">Katılımcı</span>
                                <span className="text-sm text-muted-foreground">{event.attendees} Kişi Kayıtlı</span>
                            </div>
                        </div>
                    </div>

                    <Button className="w-full" size="lg">
                        Hemen Kaydol
                    </Button>
                    <Button variant="outline" className="w-full gap-2">
                        <Share2 className="h-4 w-4" /> Arkadaşınla Paylaş
                    </Button>
                </div>

                {/* Harita Placeholder (Sadece Fiziksel ise) */}
{event.format === "Fiziksel" && (
                    <div className="rounded-xl border border-border bg-muted overflow-hidden h-64 shadow-sm relative group">
                        
                        {/* Google Maps Embed (Ücretsiz Yöntem) */}
                        <iframe 
                            width="100%" 
                            height="100%" 
                            frameBorder="0" 
                            scrolling="no" 
                            marginHeight={0} 
                            marginWidth={0} 
                            // Adresi dinamik olarak buraya gömüyoruz
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(event.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                            className="filter grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>

                        {/* Üstüne şık bir etiket koyalım */}
                        <div className="absolute top-2 right-2 bg-background/90 backdrop-blur px-3 py-1 rounded-md text-xs font-semibold shadow-sm border border-border">
                            📍 {event.location}
                        </div>
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
}