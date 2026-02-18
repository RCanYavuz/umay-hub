import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Ghost, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-8 text-center px-4">
      
      {/* İkon ve Animasyon */}
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-primary/20 blur-xl animate-pulse"></div>
        <div className="relative bg-background p-6 rounded-full border border-border shadow-2xl">
            <Ghost className="h-20 w-20 text-primary animate-bounce" />
        </div>
      </div>

      <div className="space-y-2 max-w-md">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          404
        </h1>
        <h2 className="text-2xl font-semibold tracking-tight">
          Oops! Burası biraz ıssız.
        </h2>
        <p className="text-muted-foreground">
          Aradığın sayfa ya silinmiş, ya taşınmış ya da hiç var olmamış. Belki de bir kara deliğe düşmüştür? 🌌
        </p>
      </div>

      <div className="flex gap-4">
        <Link href="/">
            <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Geri Dön
            </Button>
        </Link>
        <Link href="/">
            <Button className="gap-2">
                <Home className="h-4 w-4" /> Anasayfaya Işınlan
            </Button>
        </Link>
      </div>

    </div>
  );
}