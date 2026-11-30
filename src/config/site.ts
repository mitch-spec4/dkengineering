// Central place for business details used across the site.
// Update these values here and every page picks them up.

export const FOUNDED_YEAR = 1986;
export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED_YEAR;

export const site = {
  name: "DK Engineering",
  legalName: "DK Engineering Co Ltd",
  email: "michchore@gmail.com",
  phones: [
    { display: "+254 708 426 920", tel: "+254708426920" },
    { display: "+254 793 540 258", tel: "+254793540258" },
  ],
  whatsapp: "254722782627",
  address: "Embakasi North, Airport Road, Nairobi",
  mapsUrl: "https://www.google.com/maps/place/DK+Engineering+Co+Ltd/@-1.3197,36.8969,17z",
  // Add the real page URLs here. Links with an empty URL are not shown.
  socials: [
    { label: "Facebook", url: "" },
    { label: "X / Twitter", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "Instagram", url: "" },
  ],
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailtoLink = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
