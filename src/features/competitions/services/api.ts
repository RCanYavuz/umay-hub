import { Competition } from "../types";

// 1. MOCK VERİLER
const MOCK_COMPETITIONS: Competition[] = [
  {
    id: "1",
    title: "TEKNOFEST 2026 - Savaşan İHA Yarışması",
    organizer: "T3 Vakfı",
    deadline: "2026-06-30",
    prize: "500.000 TL",
    category: "Havacılık & Uzay",
    teamSize: "3-6 Kişi",
    status: "Başvurular Açık",
    description: "İnsansız hava araçlarının otonom olarak hava hedeflerine kilitlenme ve imha görevlerini simüle ettiği prestijli yarışma. Takımlar, geliştirdikleri otonom yazılımlar ve mekanik tasarımlarla gökyüzünde kıyasıya mücadele edecekler."
  },
  {
    id: "2",
    title: "Global AI Hackathon",
    organizer: "OpenAI Community",
    deadline: "2026-03-20",
    prize: "10.000 $",
    category: "Yapay Zeka",
    teamSize: "2-4 Kişi",
    status: "Başvurular Açık",
    description: "48 saat içinde en yaratıcı Generative AI uygulamasını geliştiren ekip büyük ödülün sahibi olacak. Jüri koltuğunda sektörün önde gelen yapay zeka mühendisleri oturuyor."
  },
  {
    id: "3",
    title: "Smart City Ideathon",
    organizer: "İBB Tech",
    deadline: "2026-04-15",
    prize: "50.000 TL + Kuluçka",
    category: "Akıllı Şehirler",
    teamSize: "Bireysel / Ekip",
    status: "Başvurular Açık",
    description: "İstanbul'un ulaşım ve altyapı sorunlarına dijital çözümler üretecek fikir maratonu. Kazanan ekiplere Zemin İstanbul'da ofis desteği sağlanacak."
  }
];

// 2. TÜMÜNÜ GETİR
export const getCompetitions = async (): Promise<Competition[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_COMPETITIONS);
    }, 500);
  });
};

// 3. TEKİL GETİR (YENİ)
export const getCompetitionById = async (id: string): Promise<Competition | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const comp = MOCK_COMPETITIONS.find((item) => item.id === id);
      resolve(comp);
    }, 500);
  });
};