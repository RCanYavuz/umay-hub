import Link from "next/link";
import { Menu } from "lucide-react"; // GraduationCap'i kaldırdık, özel logo yaptık
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle"; 
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const navLinks = [
    { href: "/internships", label: "Stajlar" }, // İsimleri kısalttım, daha modern durur
    { href: "/competitions", label: "Yarışmalar" },
    { href: "/grants", label: "Hibe & Destek" },
    { href: "/events", label: "Etkinlikler" },
    { href: "/team-up", label: "Ekip Kur" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4">
        
        {/* LOGO: UMAY DESIGN */}
        <Link href="/" className="flex items-center gap-2 group">
          {/* Logo İkonu */}
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black text-xl shadow-lg shadow-orange-500/20 transition-transform group-hover:scale-110 group-hover:rotate-3">
            U
          </div>
          {/* Logo Yazısı */}
          <span className="font-bold text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
            umay
          </span>
        </Link>

        {/* DESKTOP NAVİGASYON */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary hover:font-semibold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* SAĞ TARAF */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary">Giriş Yap</Button>
            </Link>
            <Link href="/register">
              <Button className="shadow-lg shadow-orange-500/20">Kayıt Ol</Button>
            </Link>
          </div>

          <ModeToggle />

          {/* MOBİL MENÜ */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 mt-8">
                  {/* Mobil Logo */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold">U</div>
                    <span className="font-bold text-xl">umay</span>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <hr className="border-border" />
                  <div className="flex flex-col gap-3">
                    <Link href="/login" className="w-full">
                        <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/10">Giriş Yap</Button>
                    </Link>
                    <Link href="/register" className="w-full">
                        <Button className="w-full">Kayıt Ol</Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}