
import Navbar from "@/components/Navbar";

import {
  Hero,
  Services,
  WorkGallery,
  WhyChooseUs,
  About,
  Contact,
  Footer,
} from "@/components/Sections";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <WorkGallery />
        <WhyChooseUs />
        <About />
        <Contact />
      </main>

      <Footer />

      <a
        className="floating-whatsapp"
        href={whatsappLink(
          "Olá! Acessei o site da RV Eletrônica e gostaria de atendimento."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale com a RV Eletrônica pelo WhatsApp"
      >
        <MessageCircle size={26} />
        <span>Fale conosco</span>
      </a>
    </>
  );
}
