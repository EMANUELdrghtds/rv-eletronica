
import Image from "next/image";

import {
  Smartphone,
  Tv,
  ShieldCheck,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Navigation,
  Wrench,
  Clock3,
} from "lucide-react";

import { BUSINESS, whatsappLink } from "@/lib/constants";

const logo = "/images/logo.webp";

const addressQuery = `${BUSINESS.address}, ${BUSINESS.city}, Brasil`;

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`;

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(addressQuery)}&output=embed`;

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">RV ELETRÔNICA</span>

          <h1>
            Tecnologia e cuidado para seus
            <span> aparelhos.</span>
          </h1>

          <p>
            Soluções e atendimento para celulares e televisores.
            Conte com a RV Eletrônica para cuidar dos seus aparelhos.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />
              Fale pelo WhatsApp
            </a>

            <a className="btn btn-outline" href="#servicos">
              Conheça os serviços
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hero-trust">
            <span><ShieldCheck size={17} /> Atendimento transparente</span>
            <span><MapPin size={17} /> Cachoeirinha - RS</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />

          <div className="device device-phone">
            <div className="phone-camera" />
            <div className="phone-screen">
              <Image src={logo} alt="RV Eletrônica" width={220} height={220} />
            </div>
          </div>

          <div className="device device-tv">
            <div className="tv-screen">
              <Image src={logo} alt="RV Eletrônica" width={240} height={240} />
            </div>
            <div className="tv-stand" />
          </div>

          <div className="visual-label">
            <Wrench size={18} />
            <span>Assistência eletrônica</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section services-section" id="servicos">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">O QUE FAZEMOS</span>
          <h2>
            Nossos <span>serviços.</span>
          </h2>
          <p>
            Atendimento para diferentes necessidades, com atenção a cada aparelho.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon">
              <Smartphone size={30} />
            </div>

            <h3>Assistência para celulares</h3>

            <p>
              Atendimento e manutenção de celulares, buscando soluções
              para os problemas do seu aparelho.
            </p>

            <a
              href={whatsappLink("Olá! Gostaria de informações sobre assistência para celular.")}
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              Solicitar atendimento <ArrowUpRight size={17} />
            </a>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <Tv size={30} />
            </div>

            <h3>Serviços para televisores</h3>

            <p>
              Avaliação e manutenção de televisores para ajudar você
              a recuperar seu equipamento.
            </p>

            <a
              href={whatsappLink("Olá! Gostaria de informações sobre manutenção de televisão.")}
              target="_blank"
              rel="noopener noreferrer"
              className="service-link"
            >
              Solicitar atendimento <ArrowUpRight size={17} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function WorkGallery() {
  const works = [
    {
      title: "Manutenção de celulares",
      description: "Confira o antes e depois de um celular.",
      image: "/images/celulares-antes-depois.webp",
      alt: "Antes e depois da manutenção de celular da RV Eletrônica",
    },
    {
      title: "Manutenção de televisores",
      description: "Confira o antes e depois de uma televisão.",
      image: "/images/televisores-antes-depois.webp",
      alt: "Antes e depois da manutenção de televisão da RV Eletrônica",
    },
  ];

  return (
    <section className="section work-section" id="trabalhos">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">NOSSO TRABALHO</span>
          <h2>
            Resultados que <span>fazem a diferença.</span>
          </h2>
          <p>
            Confira alguns exemplos de serviços realizados pela RV Eletrônica.
          </p>
        </div>

        <div className="work-grid">
          {works.map((work) => (
            <article className="work-card" key={work.image}>
              <div className="work-art">
                <Image
                  src={work.image}
                  alt={work.alt}
                  width={1080}
                  height={1080}
                  sizes="(max-width: 650px) 100vw, 50vw"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>

              <div className="work-info">
                <h3>{work.title}</h3>
                <p>{work.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const benefits = [
    {
      icon: <ShieldCheck size={26} />,
      title: "Atendimento transparente",
      description: "Orientação clara para você entender o serviço necessário.",
    },
    {
      icon: <Smartphone size={26} />,
      title: "Celulares e televisores",
      description: "Atendimento para diferentes aparelhos eletrônicos.",
    },
    {
      icon: <MessageCircle size={26} />,
      title: "Contato fácil",
      description: "Converse diretamente com a equipe pelo WhatsApp.",
    },
    {
      icon: <MapPin size={26} />,
      title: "Atendimento presencial",
      description: "Estamos em Cachoeirinha, no Rio Grande do Sul.",
    },
  ];

  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">NOSSO COMPROMISSO</span>
          <h2>
            Por que escolher a RV Eletrônica<span>.</span>
          </h2>
          <p>
            Tecnologia, atenção e transparência em cada atendimento.
          </p>
        </div>

        <div className="why-grid">
          {benefits.map((benefit) => (
            <article className="why-card" key={benefit.title}>
              <div className="why-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section about-section" id="sobre">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-monogram">
            <Image
              src={logo}
              alt="Logo RV Eletrônica"
              width={320}
              height={320}
            />
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">QUEM SOMOS</span>

          <h2>
            Conheça a <span>RV Eletrônica.</span>
          </h2>

          <p>
            A RV Eletrônica oferece atendimento para quem busca soluções
            em celulares e televisores. Nosso objetivo é atender cada
            cliente com atenção, clareza e responsabilidade.
          </p>

          <p>
            Estamos localizados em Cachoeirinha, no Rio Grande do Sul,
            prontos para receber você.
          </p>

          <a className="btn btn-primary" href={whatsappLink()}>
            Entre em contato <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact-section" id="contato">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">FALE CONOSCO</span>
          <h2>
            Estamos prontos para <span>atender você.</span>
          </h2>
          <p>
            Entre em contato ou venha conhecer nosso endereço.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <div className="contact-item">
              <div className="contact-icon">
                <MessageCircle size={23} />
              </div>
              <div>
                <h3>WhatsApp</h3>
                <p>{BUSINESS.whatsappDisplay}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <MapPin size={23} />
              </div>
              <div>
                <h3>Endereço</h3>
                <p>{BUSINESS.address}</p>
                <p>{BUSINESS.city}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Clock3 size={23} />
              </div>
              <div>
                <h3>Atendimento</h3>
                <p>Consulte a disponibilidade pelo WhatsApp.</p>
              </div>
            </div>

            <a
              className="btn btn-primary contact-button"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />
              Chamar no WhatsApp
            </a>

            <a
              className="maps-link"
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver rota no Google Maps <Navigation size={17} />
            </a>
          </div>

          <div className="rv-map">
            <iframe
              src={mapsEmbed}
              title="Localização da RV Eletrônica"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#inicio" className="footer-brand">
          <Image src={logo} alt="RV Eletrônica" width={130} height={60} />
        </a>

        <p>
          © {new Date().getFullYear()} RV Eletrônica. Todos os direitos reservados.
        </p>

        <a href="#inicio" className="back-top">
          Voltar ao início ↑
        </a>
      </div>
    </footer>
  );
}
