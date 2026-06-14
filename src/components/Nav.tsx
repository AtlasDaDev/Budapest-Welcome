import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageToggle, useT } from "@/i18n/LanguageContext";

export function Nav() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#szolgaltatasok", label: t.nav.services },
    { href: "#transzfer", label: t.nav.transfer },
    { href: "#lounge", label: t.nav.lounge },
    { href: "#arak", label: t.nav.prices },
    { href: "#foglalas", label: t.nav.booking },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong glow-gold" : "bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative h-9 w-9 rounded-full border border-gold/40 grid place-items-center">
              <div className="h-1.5 w-1.5 rounded-full bg-gold" />
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-md group-hover:bg-gold/30 transition" />
            </div>
            <div className="leading-tight">
              <div className="text-[10px] tracking-[0.35em] text-gold/80 uppercase">Budapest</div>
              <div className="font-display text-xl text-foreground -mt-0.5">Welcome</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative px-4 py-2 text-sm text-foreground/80 hover:text-gold transition-colors group"
              >
                {l.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle className="hidden sm:inline-flex" />
            <a
              href="#foglalas"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-sm font-medium text-gold hover:bg-gold hover:text-ink transition-all hover:glow-gold"
            >
              {t.nav.bookNow}
              <span aria-hidden>→</span>
            </a>

            <button
              aria-label="Menu"
              onClick={() => setOpen(!open)}
              className="lg:hidden h-10 w-10 grid place-items-center rounded-full border border-white/15"
            >
              <div className="space-y-1.5">
                <span className={`block h-px w-5 bg-foreground transition-all ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`block h-px w-5 bg-foreground transition-all ${open ? "opacity-0" : ""}`} />
                <span className={`block h-px w-5 bg-foreground transition-all ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-foreground/90 hover:text-gold border-b border-white/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3">
              <LanguageToggle />
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
