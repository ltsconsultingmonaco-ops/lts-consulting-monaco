import { SITE } from "@/config/site";

const message = "Bonjour, j’ai une demande concernant une autorisation à Monaco.";

export function WhatsAppButton() {
  const href = `https://wa.me/${SITE.whatsappPhone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="fixed bottom-4 right-4 z-50 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-black shadow-xl transition hover:scale-[1.02]"
    >
      WhatsApp
    </a>
  );
}
