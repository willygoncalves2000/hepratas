import { GENERAL_WHATSAPP } from "@/lib/whatsapp";

export function HomeCTA() {
  return (
    <section className="pb-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="eyebrow">Atendimento</span>
        <h2 className="font-display text-3xl md:text-5xl mt-4 mb-6 text-balance">
          Vamos escolher juntas a sua próxima joia?
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Tire dúvidas, peça recomendações ou crie um pedido personalizado
          direto pelo nosso WhatsApp.
        </p>
        <a
          href={GENERAL_WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          Falar no WhatsApp
        </a>
      </div>
    </section>
  );
}
