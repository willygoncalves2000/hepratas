import { GENERAL_WHATSAPP } from "@/lib/whatsapp";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="grid gap-12 md:grid-cols-3 mb-16">
          <div>
            <Link
              href="/"
              className="justify-self-center"
              aria-label="HE Pratas - pagina inicial"
            >
              <Image
                src="/logo_horizontal_he-pratas.png"
                alt="HE Pratas"
                width={132}
                height={66}
                priority
                className="h-9 w-auto md:h-16"
              />
            </Link>
            <p className="text-background/60 text-sm max-w-xs leading-relaxed">
              Sua dose diária de brilho e sofisticação em prata 925 legítima.
            </p>
          </div>

          <div className="space-y-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <p className="text-background/40 mb-4">Navegação</p>
            <Link
              href="/como-comprar"
              className="block hover:text-primary transition"
            >
              Como comprar
            </Link>
            <Link
              href="/cuidados"
              className="block hover:text-primary transition"
            >
              Cuidados com sua joia
            </Link>
            <Link href="/sobre" className="block hover:text-primary transition">
              Sobre a HE Pratas
            </Link>
            <Link
              href="/contato"
              className="block hover:text-primary transition"
            >
              Contato
            </Link>
          </div>

          <div className="space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/40">
              Atendimento personalizado
            </p>
            <a
              href={GENERAL_WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-block px-7 py-4 border border-background/25 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] hover:bg-background hover:text-foreground transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-background/30">
          <span>© {new Date().getFullYear()} HE Pratas</span>
          <span>Brilho que permanece</span>
        </div>
      </div>
    </footer>
  );
}
