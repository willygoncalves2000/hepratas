"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/catalog";
import { Menu, X } from "lucide-react";

const navigationItems = [
  { href: "/colecao/aneis", label: "Loja" },
  { href: "/sobre", label: "Sobre" },
  { href: "/como-comprar", label: "Como comprar" },
  { href: "/cuidados-com-sua-joia", label: "Cuidados" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const visibleNavigationItems = navigationItems.slice(0, 3);
  const expandedNavigationItems = navigationItems.slice(3);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/85 backdrop-blur-md border-b border-box">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 grid grid-cols-[auto_1fr_auto] md:grid-cols-3 items-center gap-4">
        <div className="hidden md:block font-mono uppercase tracking-[0.25em] text-[0.65rem]">
          Envios para todo Brasil
        </div>
        <button
          aria-label="Abrir Menu"
          className="md:hidden p-2 -ml-2 rounded-full hover:bg-muted transition"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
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
            className="h-16 w-auto md:h-16"
          />
        </Link>

        <nav className="relative hidden h-11 justify-end md:flex">
          <div className="w-max group absolute right-0 top-1/2 z-50 flex -translate-y-1/2 items-center justify-end overflow-hidden rounded-lg border border-transparent bg-transparent px-5 py-3 text-[0.62rem] font-mono uppercase tracking-[0.18em] transition-all duration-300 ease-out hover:z-[60] hover:border-border/70 hover:bg-card/95 hover:shadow-[0_18px_55px_rgba(87,45,2,0.14)] hover:backdrop-blur-md focus-within:z-[60] focus-within:border-border/70 focus-within:bg-card/95 focus-within:shadow-[0_18px_55px_rgba(87,45,2,0.14)] focus-within:backdrop-blur-md">
            <div className="mr-0 flex w-max max-w-0 -translate-x-3 items-center gap-7 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:mr-7 group-hover:max-w-64 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:mr-7 group-focus-within:max-w-64 group-focus-within:translate-x-0 group-focus-within:opacity-100">
              {expandedNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-7">
              {visibleNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-5 text-sm font-mono uppercase tracking-[0.18em]">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/colecao/${category.slug}`}
                className="hover:text-primary"
              >
                {category.name}
              </Link>
            ))}
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
