import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Container from "../components/Container";
import useScrollPosition from "../hooks/useScrollPosition";
import useActiveSection from "../hooks/useActiveSection";
import { NAV_LINKS, SITE } from "../constants/siteConfig";
import { cn } from "../utils/cn";

export default function Navbar() {
  const { scrolled } = useScrollPosition(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(NAV_LINKS.map((link) => link.href.replace("#", "")));

  function handleLinkClick() {
    setMenuOpen(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ",
        scrolled ? "glass-surface shadow-lg shadow-primary/10" : "bg-transparent"
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Logo variant="dark" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-2 py-2 text-sm font-medium tracking-wide transition-colors",
                  isActive ? "text-secondary" : "text-white/85 hover:text-white"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-secondary transition-transform duration-300",
                    isActive && "scale-x-100"
                  )}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-secondary"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {SITE.phone}
          </a>
          {/* <Button as="a" href="#contact" variant="primary" className="text-xs">
            Get Free Consultation
          </Button> */}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden bg-primary  transition-[max-height] duration-500 ease-in-out lg:hidden",
          menuOpen ? "max-h-[32rem]" : "max-h-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-3 text-sm font-medium text-white/90 hover:bg-white/5 hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
          <Button as="a" href="#contact" onClick={handleLinkClick} variant="primary" className="mt-2 w-full">
            Get Free Consultation
          </Button>
        </Container>
      </div>
    </header>
  );
}
