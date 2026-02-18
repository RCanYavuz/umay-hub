import Link from "next/link";
import { ArrowLeft, GraduationCap, Mail, Lock, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2">
      
      {/* SOL TARAF: Görsel ve Slogan (Sadece Masaüstünde görünür) */}
      <div className="hidden lg:flex flex-col justify-between bg-zinc-900 text-white p-10 relative overflow-hidden">
        {/* Dekoratif Arka Plan */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
        
        <div className="relative z-10 flex items-center gap-2 font-bold text-xl">
            <GraduationCap className="h-6 w-6 text-primary" />
            UniPortal
        </div>

        <div className="relative z-10 space-y-4 max-w-lg">
            <h2 className="text-3xl font-bold leading-tight">
                "Kariyer yolculuğunda yalnız değilsin. Binlerce öğrenci ve fırsat seni bekliyor."
            </h2>
            <p className="text-zinc-400">
                — UniPortal Ekibi
            </p>
        </div>

        <div className="relative z-10 text-xs text-zinc-500">
            © 2026 Technomay. Tüm hakları saklıdır.
        </div>
      </div>

      {/* SAĞ TARAF: Giriş Formu */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          
          <Link href="/" className="absolute top-8 right-8 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
             <ArrowLeft className="h-4 w-4" /> Anasayfaya Dön
          </Link>

          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Tekrar Hoş Geldin</h1>
            <p className="text-sm text-muted-foreground">
              Hesabına erişmek için bilgilerini gir.
            </p>
          </div>

          <div className="grid gap-6">
            <form>
              <div className="grid gap-4">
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
                      autoCapitalize="none"
                      autoComplete="email"
                      autoCorrect="off"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium leading-none" htmlFor="password">
                        Şifre
                    </label>
                    <Link href="#" className="text-xs text-primary hover:underline">
                        Şifremi unuttum?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      id="password"
                      placeholder="••••••••"
                      type="password"
                      autoComplete="current-password"
                      className="flex h-10 w-full rounded-md border border-input bg-background pl-10 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </div>
                <Button>
                  Giriş Yap
                </Button>
              </div>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Veya şununla devam et
                </span>
              </div>
            </div>
            
            <Button variant="outline" className="gap-2">
              <Github className="h-4 w-4" /> GitHub ile Giriş
            </Button>
            
            <p className="px-8 text-center text-sm text-muted-foreground">
              Hesabın yok mu?{" "}
              <Link href="/register" className="underline underline-offset-4 hover:text-primary">
                Kayıt Ol
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}