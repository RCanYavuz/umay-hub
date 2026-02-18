import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Trophy, Briefcase, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 py-8">
      
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12 md:py-20">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground">
          Geleceğini <span className="text-primary">Bugünden</span> Tasarla
        </h1>
        {/* text-slate-600 yerine text-muted-foreground kullandık */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Stajlar, yarışmalar, etkinlikler ve proje arkadaşları... 
          Üniversite hayatını bir üst seviyeye taşıman için gereken her şey burada.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/internships">
            <Button size="lg" className="gap-2">
              İlanlara Göz At <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/auth/register">
            {/* secondary variantı zaten dark mode uyumlu */}
            <Button variant="secondary" size="lg">
              Hemen Katıl
            </Button>
          </Link>
        </div>
      </section>

      {/* Özellikler Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Kart 1 */}
        {/* bg-white yerine bg-card, border-slate-XXX yerine border-border */}
        <div className="flex flex-col items-center text-center p-6 border border-border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200 rounded-full flex items-center justify-center mb-4">
            <Briefcase className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Staj Fırsatları</h3>
          <p className="text-muted-foreground">En iyi şirketlerin staj ilanlarına tek tıkla ulaş ve başvur.</p>
        </div>

        {/* Kart 2 */}
        <div className="flex flex-col items-center text-center p-6 border border-border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-200 rounded-full flex items-center justify-center mb-4">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Yarışmalar</h3>
          <p className="text-muted-foreground">Teknofest ve hackathonlar seni bekliyor. Ekibini kur, ödülleri kap.</p>
        </div>

        {/* Kart 3 */}
        <div className="flex flex-col items-center text-center p-6 border border-border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200 rounded-full flex items-center justify-center mb-4">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Ekip Arkadaşı</h3>
          <p className="text-muted-foreground">Projelerin için yetenekli takım arkadaşları bul ve networkünü genişlet.</p>
        </div>
      </section>

    </div>
  );
}