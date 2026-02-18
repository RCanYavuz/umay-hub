import { Grant } from "../types";

// 1. MOCK VERİLER
const MOCK_GRANTS: Grant[] = [
  {
    id: "1",
    title: "1512 - Girişimcilik Destek Programı (BiGG)",
    organization: "TÜBİTAK",
    amount: "900.000 TL",
    type: "Hibe (Grant)",
    deadline: "2026-05-15",
    description: "Teknoloji ve yenilik odaklı iş fikirlerini, katma değer ve nitelikli istihdam yaratma potansiyeli yüksek teşebbüslere dönüştürebilmeleri için destek. Fikirden pazara kadar olan süreçte mentorluk ve hibe desteği sağlanır.",
    tags: ["Girişimcilik", "Teknoloji", "Şirketleşme"]
  },
  {
    id: "2",
    title: "İleri Girişimci Destek Programı",
    organization: "KOSGEB",
    amount: "375.000 TL",
    type: "Hibe (Grant)",
    deadline: "Sürekli Açık",
    description: "İmalat ve bilişim sektörlerinde faaliyet gösteren girişimcilerin desteklenmesi amacıyla oluşturulmuş program. Makine, teçhizat ve yazılım giderleri için geri ödemesiz destek.",
    tags: ["KOBİ", "İmalat", "Yazılım"]
  },
  {
    id: "3",
    title: "Genç Çiftçi Projelerinin Desteklenmesi",
    organization: "Tarım Bakanlığı",
    amount: "500.000 TL",
    type: "Hibe (Grant)",
    deadline: "2026-04-01",
    description: "Kırsal alanda yaşayan genç girişimcilerin tarımsal projelere yönelik hibe desteği. Hayvancılık, bitkisel üretim ve yöresel ürünler kapsam dahilindedir.",
    tags: ["Tarım", "Hayvancılık", "Kırsal Kalkınma"]
  }
];

// 2. TÜMÜNÜ GETİR
export const getGrants = async (): Promise<Grant[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_GRANTS);
    }, 500);
  });
};

// 3. TEKİL GETİR (YENİ)
export const getGrantById = async (id: string): Promise<Grant | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const grant = MOCK_GRANTS.find((item) => item.id === id);
      resolve(grant);
    }, 500);
  });
};