import Link from "next/link";
import { ArrowLeft, GraduationCap, Github, Mail, User, Lock, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2">
      
      {/* SOL TARAF: Görsel ve Slogan (Giriş Sayfası ile uyumlu ama farklı görsel) */}
      <div className="hidden lg:flex flex-col justify-between bg-zinc-900 text-white p-10 relative overflow-hidden">
        {/* Dekoratif Arka Plan */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
        
        <div className="relative z-10 flex items-center gap-2 font-bold text-xl">
            <GraduationCap className="h-6 w-6 text-primary" />
            UniPortal
        </div>

        <div className="relative z-10 space-y-4 max-w-lg">
            <h2 className="text-3xl font-bold leading-tight">
                "Geleceğini inşa etmeye bugün başla. Takımını kur, projeni geliştir."
            </h2>
            <p className="text-zinc-400">
                — UniPortal Topluluğu
            </p>
        </div>

        <div className="relative z-10 text-xs text-zinc-500">
            © 2026 Technomay. Tüm hakları saklıdır.
        </div>
      </div>

      {/* SAĞ TARAF: Kayıt Formu */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          
          <Link href="/" className="absolute top-8 right-8 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
             <ArrowLeft className="h-4 w-4" /> Anasayfaya Dön
          </Link>

          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Hesap Oluştur</h1>
            <p className="text-sm text-muted-foreground">
              Üniversite e-postan ile hemen aramıza katıl.
            </p>
          </div>

          <div className="grid gap-6">
            <form>
              <div className="grid gap-4">
                
                {/* Ad Soyad */}
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none" htmlFor="name">
                    Ad Soyad
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      id="name"
                      placeholder="Ali Yılmaz"
                      type="text"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Üniversite */}
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none" htmlFor="university">
                    Üniversite
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      id="university"
                      placeholder="İstanbul Teknik Üniversitesi"
                      type="text"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none" htmlFor="email">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      id="email"
                      placeholder="ornek@ogrenci.edu.tr"
                      type="email"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Şifre */}
                <div className="grid gap-2">
                  <label className="text-sm font-medium leading-none" htmlFor="password">
                      Şifre Belirle
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      id="password"
                      placeholder="••••••••"
                      type="password"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                <Button className="w-full">
                  Kayıt Ol ve Başla
                </Button>
              </div>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Veya
                </span>
              </div>
            </div>
            
            <Button variant="outline" className="gap-2">
              <Github className="h-4 w-4" /> GitHub ile Devam Et
            </Button>
            
            <p className="px-8 text-center text-sm text-muted-foreground">
              Zaten hesabın var mı?{" "}
              <Link href="/login" className="underline underline-offset-4 hover:text-primary">
                Giriş Yap
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}