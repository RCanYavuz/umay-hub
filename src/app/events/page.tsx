"use client";

import { useEffect, useState } from "react";
import { Event } from "@/features/events/types";
import { getEvents } from "@/features/events/services/api";
import { EventCard } from "@/features/events/components/event-card";
import { Loader2, CalendarDays } from "lucide-react";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error("Etkinlik verileri çekilemedi", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container py-8 mx-auto max-w-4xl">
      
      {/* Sayfa Başlığı */}
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <CalendarDays className="h-8 w-8" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Etkinlik Takvimi</h1>
            <p className="text-muted-foreground">
            Kampüs hayatını kaçırma! Kulüp etkinlikleri, seminerler ve partiler.
            </p>
        </div>
      </div>

      {/* Liste */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : events.length > 0 ? (
          <div className="flex flex-col gap-4">
            {events.map((event) => (
              <EventCard key={event.id} data={event} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">Şu an planlanmış etkinlik bulunmuyor.</p>
          </div>
        )}
      </div>
    </div>
  );
}