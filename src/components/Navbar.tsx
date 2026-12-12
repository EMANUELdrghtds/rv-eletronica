
"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/constants";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav
        className="nav container"
        aria-label="Navegação principal"
      >
        <a
          className="brand"
          href="#inicio"
          aria-label="RV Eletrônica - início"
        >
          <Image
            src="/images/logo.webp"
            alt="Logo oficial da RV Eletrônica"
            width={64}
            height={64}
            priority
            style={{
              width: "58px",
              height: "58px",
              objectFit: "contain",
              borderRadius: "8px",
              background: "#000",
            }}
          />

          <span>
            RV <b>ELETRÔNICA</b>
          </span>
        </a>

        <div className="desktop-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} />
          WhatsApp
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            Fale pelo WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
