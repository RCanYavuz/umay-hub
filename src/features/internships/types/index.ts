export type InternshipType = "Remote" | "Hybrid" | "On-site";
export type InternshipStatus = "Active" | "Closed";

export interface Internship {
  id: string;
  title: string;
  company: string;
  logoUrl?: string; // Şirket logosu (opsiyonel)
  location: string;
  type: InternshipType;
  category: string; // Yazılım, Pazarlama vb.
  salary?: string; // "5000 TL" veya "Asgari Ücret" (Opsiyonel)
  postedAt: string; // ISO date string
  deadline?: string;
  description: string;
  requirements: string[];
}