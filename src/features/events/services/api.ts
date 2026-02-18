import { Event } from "../types";

// 1. MOCK VERİLER
const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "Geleceğin Mühendisleri Zirvesi",
    organizer: "IEEE Öğrenci Kolu",
    date: "2026-03-15T10:00:00",
    location: "Merkez Kampüs, Konferans Salonu A",
    format: "Fiziksel",
    category: "Kariyer",
    description: "Sektörün önde gelen mühendisleriyle tanışma ve network fırsatı. ASELSAN ve TUSAŞ yöneticileri konuşmacı olarak katılacak. Öğle arası ikramlarımız olacaktır.",
    attendees: 120
  },
  {
    id: "2",
    title: "React & Next.js Workshop",
    organizer: "Yazılım Topluluğu",
    date: "2026-03-20T19:00:00",
    location: "Google Meet",
    format: "Online",
    category: "Workshop",
    description: "Sıfırdan modern web uygulaması geliştirmeyi öğreniyoruz. Bilgisayarını kap gel! Katılımcılara workshop sonunda sertifika verilecektir.",
    attendees: 450
  },
  {
    id: "3",
    title: "Bahar Şenliği Konseri",
    organizer: "Kültür ve Sanat Kulübü",
    date: "2026-05-02T18:00:00",
    location: "Stadyum",
    format: "Fiziksel",
    category: "Sosyal",
    description: "Sınavlar bitti, eğlence başladı! Ünlü gruplar ve sürpriz etkinlikler tüm gün devam edecek.",
    attendees: 5000
  }
];

// 2. TÜMÜNÜ GETİR
export const getEvents = async (): Promise<Event[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_EVENTS);
    }, 500);
  });
};

// 3. TEKİL GETİR (YENİ)
export const getEventById = async (id: string): Promise<Event | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const event = MOCK_EVENTS.find((item) => item.id === id);
      resolve(event);
    }, 500);
  });
};