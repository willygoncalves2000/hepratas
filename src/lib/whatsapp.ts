export const WHATSAPP_NUMBER = "5537999923212"; // TODO: substitua pelo numero real da HE Pratas
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function whatsappUrl(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function productWhatsappUrl(productName: string, slug: string) {
  const link =
    typeof window !== "undefined"
      ? `${window.location.origin}/produto/${slug}`
      : `${SITE_URL}/produto/${slug}`;

  return whatsappUrl(
    `Ola! Tenho interesse na peça "${productName}" da HE Pratas. Pode me ajudar? ${link}`,
  );
}

export const GENERAL_WHATSAPP = whatsappUrl(
  "Ola! Gostaria de conhecer as joias da HE Pratas.",
);
