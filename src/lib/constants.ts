
export const BUSINESS = {
  name: "RV Eletrônica",
  city: "Cachoeirinha - RS",
  address: "Rua Barão do Cotegipe, 227",
  whatsappDisplay: "(51) 99280-8040",
  whatsappNumber: "5551992808040",
};

export const whatsappLink = (
  message = "Olá! Gostaria de conhecer os serviços da RV Eletrônica para celulares e televisores."
) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
