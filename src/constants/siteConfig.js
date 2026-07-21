// Central place for every real-world business fact used across the site.
// Update this file if the business details ever change — nothing else should
// need to change.

export const SITE = {
  name: "SHREE SHYAM Construction & Consultancy",
  shortName: "Shree Shyam",
  tagline: "Engineer | Architect | Contractor",
  owner: "Pro. Er. Manish Yaduwanshi",
  ownerTitle: "Architectural Designer & Founder",
  category: "Construction, Architecture & Civil Engineering Consultancy",
  phone: "08982298089",
  phoneHref: "tel:+918982298089",
  whatsappHref: "https://wa.me/918982298089",
  rating: 4.9,
  reviewCount: 120,
  address: {
    line1: "Sai Nagar Colony",
    line2: "Seoni Malwa",
    city: "Seoni Malwa",
    state: "Madhya Pradesh",
    pincode: "461223",
    country: "India",
    full: "Sai Nagar Colony, Seoni Malwa, Madhya Pradesh 461223, India",
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Sai+Nagar+Colony,+Seoni+Malwa,+Madhya+Pradesh+461223&output=embed",
  mapDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Sai+Nagar+Colony,+Seoni+Malwa,+Madhya+Pradesh+461223",
  businessHours: [
    { day: "Monday – Saturday", hours: "9:00 AM – 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM – 2:00 PM" },
  ],
  paymentsAccepted: ["Credit Cards", "Debit Cards", "Cash", "UPI"],
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
  url: "https://www.shreeshyamconstruction.in",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { label: "Projects Completed", value: 240, suffix: "+" },
  { label: "Happy Clients", value: 210, suffix: "+" },
  { label: "Years of Experience", value: 12, suffix: "+" },
  { label: "Engineers & Architects", value: 18, suffix: "+" },
];

export const PROCESS_STEPS = [
  {
    code: "DWG.01",
    title: "Consultation",
    description:
      "We discuss your plot, budget and vision to scope the right solution.",
  },
  {
    code: "DWG.02",
    title: "Planning",
    description:
      "Site survey, requirement mapping and a clear project brief.",
  },
  {
    code: "DWG.03",
    title: "Architecture",
    description:
      "2D/3D drawings, elevation design and structural layout finalised.",
  },
  {
    code: "DWG.04",
    title: "Approval",
    description:
      "Nazri Naksha and Online NOC handled end-to-end for building permission.",
  },
  {
    code: "DWG.05",
    title: "Construction",
    description:
      "Material sourcing, site supervision and quality-checked execution.",
  },
  {
    code: "DWG.06",
    title: "Completion",
    description: "Final inspection, handover and after-handover support.",
  },
];
