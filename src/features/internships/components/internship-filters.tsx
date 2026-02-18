import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InternshipFilters() {
  return (
    <div className="space-y-6">
      {/* Arama Alanı */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Pozisyon veya şirket ara..." 
          // bg-background ve text-foreground ekledik
          className="w-full rounded-md border border-input bg-background text-foreground pl-9 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {/* Çalışma Şekli Filtresi */}
      <div>
        {/* text-slate-900 -> text-foreground */}
        <h3 className="mb-3 text-sm font-medium text-foreground">Çalışma Şekli</h3>
        <div className="space-y-2">
          {["Remote", "Hybrid", "On-site"].map((type) => (
            // text-slate-600 -> text-muted-foreground, hover:text-primary
            <label key={type} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-primary transition-colors">
              <input type="checkbox" className="rounded border-input text-primary focus:ring-primary bg-background" />
              {type}
            </label>
          ))}
        </div>
      </div>

      {/* Kategori Filtresi */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-foreground">Departman</h3>
        <div className="space-y-2">
          {["Yazılım", "Tasarım", "Pazarlama", "Mühendislik"].map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-primary transition-colors">
              <input type="checkbox" className="rounded border-input text-primary focus:ring-primary bg-background" />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <Button className="w-full" variant="outline">
        Filtreleri Temizle
      </Button>
    </div>
  );
}