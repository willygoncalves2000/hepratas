import Link from "next/link";
import { GENERAL_WHATSAPP } from "@/lib/whatsapp";
import heroImg from "@/assets/hero.png";
import Image from "next/image";

export function HomeHero() {
  return (
    <section className="relative h-[88vh] w-full min-h-[560px] flex items-center overflow-hidden">
      <Image
        src={heroImg}
        alt="Anel em prata 925 sobre tecido bege"
        width={1920}
        height={1080}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="max-w-xl animate-reveal">
          <span className="eyebrow block mb-5 text-brand-graphite/75">
            Coleção 2026 · Prata 925
          </span>
          <h1 className="font-display text-[2.6rem] leading-[1.05] md:text-6xl lg:text-7xl text-balance text-foreground mb-6">
            A delicadeza da prata em sua pele.
          </h1>
          <p className="text-base md:text-lg text-brand-graphite/75 mb-9 max-w-md text-pretty">
            Joias minimalistas desenhadas para exaltar o brilho natural de quem
            as usa, com a durabilidade da prata 925 legítima.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={GENERAL_WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Comprar pelo WhatsApp
            </a>
            <Link href="/colecao/aneis" className="btn-ghost">
              Ver coleção
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
