import { Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Logo from "../components/Logo";
import Container from "../components/Container";
import { SITE, NAV_LINKS } from "../constants/siteConfig";
import { SERVICES } from "../constants/services";

const SOCIALS = [
  { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
  { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <Container className="relative grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="dark" />
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Trusted engineering and architectural consultancy for residential,
            commercial and industrial projects across Madhya Pradesh.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-secondary hover:text-secondary"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.title}>
                <a href="#services" className="transition-colors hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              <span>{SITE.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              <span>
                {SITE.businessHours.map((slot) => (
                  <span key={slot.day} className="block">
                    {slot.day}: {slot.hours}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Designed &amp; engineered with care for {SITE.address.city}.</p>
        </Container>
      </div>
    </footer>
  );
}
