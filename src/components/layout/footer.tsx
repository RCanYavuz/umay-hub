import Link from "next/link"
import { GraduationCap } from "lucide-react"

export function Footer() {
  return (
    // bg-slate-50 yerine bg-muted kullandık.
    <footer className="border-t border-border bg-muted/50 mt-auto">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Marka Alanı */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl text-foreground">UniPortal</span>
            </Link>
            {/* text-slate-500 yerine text-muted-foreground */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              Üniversite öğrencilerinin kariyer ve sosyal gelişim yolculuğundaki en büyük destekçisi.
            </p>
          </div>

          {/* Link Sütunları */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Platform</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/internships" className="hover:text-primary transition-colors">Staj İlanları</Link></li>
              <li><Link href="/competitions" className="hover:text-primary transition-colors">Yarışmalar</Link></li>
              <li><Link href="/grants" className="hover:text-primary transition-colors">Hibe & Destek</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Topluluk</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/events" className="hover:text-primary transition-colors">Etkinlikler</Link></li>
              <li><Link href="/team-up" className="hover:text-primary transition-colors">Ekip Arkadaşı Bul</Link></li>
              <li><Link href="/help" className="hover:text-primary transition-colors">Yardım & Destek</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="font-semibold mb-4 text-foreground">Yasal</h3>
             <ul className="space-y-2 text-sm text-muted-foreground">
               <li><Link href="/privacy" className="hover:text-primary transition-colors">Gizlilik Politikası</Link></li>
               <li><Link href="/terms" className="hover:text-primary transition-colors">Kullanım Koşulları</Link></li>
             </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} UniPortal. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  )
}