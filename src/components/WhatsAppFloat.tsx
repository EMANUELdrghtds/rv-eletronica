
"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(
        "Olá! Acessei o site da RV Eletrônica e gostaria de atendimento."
      )}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a RV Eletrônica pelo WhatsApp"
    >
      <MessageCircle size={28} />
      <span>Fale conosco</span>
    </a>
  );
}
