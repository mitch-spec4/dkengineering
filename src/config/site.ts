// Central place for business details used across the site.
// Update these values here and every page picks them up.

export const FOUNDED_YEAR = 1986;
export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED_YEAR;

export const site = {
  name: "DK Engineering",
  legalName: "DK Engineering Co Ltd",
  email: "info@dkengineering.co.ke",
  phones: [
    { display: "+254 708 426 920", tel: "+254708426920" },
    { display: "+254 793 540 258", tel: "+254793540258" },
  ],
  whatsapp: "254722782627",
  address: "Embakasi North, Airport Road, Off Mombasa Road, Nairobi",
  mapsUrl: "https://www.google.com/maps/place/D+K+Engineering/@-1.3226,36.8972,17z/data=!3m1!4b1!4m6!3m5!1s0x182f11b58a0ddf6d:0x2ba01011e5e2b0a0!8m2!3d-1.3226!4d36.8972",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.4!2d36.8972!3d-1.3226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11b58a0ddf6d%3A0x2ba01011e5e2b0a0!2sD%20K%20Engineering!5e0!3m2!1sen!2ske!4v1710000000000",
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
