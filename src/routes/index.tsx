import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import heroImg from "@/assets/budapest-hero.jpg";
import { Nav } from "@/components/Nav";
import { Reveal, Stagger, itemVariants } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { useT } from "@/i18n/LanguageContext";
import arrivalImg from "@/assets/arrival.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Budapest Welcome — VIP Reptéri Szolgáltatás" },
      {
        name: "description",
        content:
          "Prémium VIP reptéri szolgáltatások a Budapest Liszt Ferenc Nemzetközi Repülőtéren — Fast Track, VIP Lounge, Hostess-kíséret és VIP Transzfer.",
      },
    ],
  }),
  component: Index,
});

const IMG = {
  travelling: "https://images.openai.com/static-rsc-4/2Z2b9rM-mzfgHcYkHAOKOeNXgrTXbzZlec2Hi5B-3lt9Cpo2coeiqHMYdxFX8__TWAs2knkfUSn4NjwQQHINiQO29K8-AgoiwSwpAxBBSsmyKFDDrmxIYjLCEm79Y15Jqmf9SKReYs1Xn5rHk1LKlu0M6eMLNf91dQ4ET4JaL0MD8m9na8xVziYOJzDervlA?purpose=fullsize",
  business: "https://images.openai.com/static-rsc-4/BjUWyu5OKx2mvLfRoUCSPtMpVq5_mIv1Vs29InFBis9F0Q8UdQOePTuisbKrn-9MDRM0XDwyyD8vafdYfIoXMbgwhPMuK1n7B4Eoa5jqoiCHF_dlWMrrLcV09rjdjbDv5XdM1mlN1r8kA4pEEfi2HfZdWePDVQLLoo-hHY1OlMBqc-h6CiELLnMPCseLVGQo?purpose=fullsize",
  allin: "https://images.openai.com/static-rsc-4/lA4YqXHs8hmkp6z8VxLIwO3Gip7tYEYrB9EQ8qwrjHTYstWFO59FQMkIOoSaG0bkQmbWKuWJnBdEeWeUpdbT736gd1tJUI3rPRauDOzyKfk7k-Cg_dGonGuwEqxCMxdBaOenzmVJq5AM2pdK8KA9hD_xIGQeyIgUxLvK6k3kcaxGlTRH82tV-dhQxD2cmfn8?purpose=fullsize",
  arrival: arrivalImg,
  lounge1: "https://budapestwelcome.com/wp-content/uploads/2023/11/lounge1.jpg",
  lounge2: "https://budapestwelcome.com/wp-content/uploads/2023/11/lounge2.jpg",
  eclass1: "https://budapestwelcome.com/wp-content/uploads/2024/07/eclass1.jpeg",
  eclass2: "https://budapestwelcome.com/wp-content/uploads/2024/07/eclass2.jpeg",
  eclass3: "https://budapestwelcome.com/wp-content/uploads/2024/07/eclass3.jpeg",
  eclassTransfer: "https://budapestwelcome.com/wp-content/uploads/2024/07/eclasstransfer-1024x335.png",
};

const SERVICE_IMAGES = [IMG.travelling, IMG.business, IMG.allin, IMG.arrival];

function Loader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <div className="text-[10px] tracking-[0.5em] text-gold/80 uppercase mb-3">Budapest</div>
            <div className="font-display text-5xl gold-text">Welcome</div>
            <motion.div
              className="hairline mt-6 mx-auto"
              initial={{ width: 0 }}
              animate={{ width: 160 }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Custom elegant cursor: dot + lagging ring, plus a small soft gold glow. */
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let gx = -100, gy = -100;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!ringRef.current) return;
      const hover =
        !!target?.closest('a, button, [role="button"], summary, label, input, select, textarea');
      ringRef.current.classList.toggle("is-hover", hover);
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      gx += (mx - gx) * 0.08;
      gy += (my - gy) * 0.08;
      if (ringRef.current) {
        const size = ringRef.current.classList.contains("is-hover") ? 28 : 17;
        ringRef.current.style.transform = `translate3d(${rx - size}px, ${ry - size}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${gx - 90}px, ${gy - 90}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[1] h-[180px] w-[180px] rounded-full opacity-50 mix-blend-screen hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.28), transparent 65%)",
        }}
      />
      <div ref={ringRef} aria-hidden className="bw-cursor-ring hidden md:block" />
      <div ref={dotRef} aria-hidden className="bw-cursor-dot hidden md:block" />
    </>
  );
}

function Hero() {
  const { t } = useT();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.15]);

  const headline = t.hero.headline;

  return (
    <section id="top" className="relative h-[100dvh] min-h-[700px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Budapest Liszt Ferenc International Airport"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink/60" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb absolute top-1/4 left-[15%] h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="orb absolute bottom-1/4 right-[10%] h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" style={{ animationDelay: "-7s" }} />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-7xl px-6 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-gold" />
          <span className="text-xs tracking-[0.4em] text-gold uppercase">{t.hero.eyebrow}</span>
        </motion.div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-5xl">
  {Array.from(headline).map((c, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 40, rotateX: -45 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        delay: 1.6 + i * 0.012,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="inline-block gold-text"
    >
      {c === " " ? "\u00A0" : c}
    </motion.span>
  ))}
</h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-foreground/80 leading-relaxed"
        >
          {t.hero.lead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#szolgaltatasok"
            className="bg-gold text-ink shadow-[0_0_40px_-10px_rgba(201,168,76,0.6)]"
          >
            {t.hero.ctaPrimary}
            <span aria-hidden>→</span>
          </MagneticButton>
          <MagneticButton href="#foglalas" className="glass text-foreground hover:text-gold">
            {t.hero.ctaSecondary}
          </MagneticButton>
        </motion.div>

        {/* Separate, distinct "Áraink" CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          className="mt-8 flex items-center gap-4"
        >
          <span className="hidden sm:block h-px w-10 bg-gold/50" />
          <a
            href="#arak"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/40 bg-ink/40 backdrop-blur px-6 py-3 text-sm uppercase tracking-[0.3em] text-gold transition-all duration-300 hover:bg-gold hover:text-ink hover:border-gold"
          >
            {t.hero.ctaPrices}
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/60"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-10 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}

function Marquee() {
  const { t } = useT();
  const row = [...t.marquee, ...t.marquee, ...t.marquee];
  return (
    <div className="relative py-8 border-y border-white/5 overflow-hidden">
      <div className="flex animate-marquee gap-16 whitespace-nowrap">
        {row.map((txt, i) => (
          <span key={i} className="font-display text-3xl md:text-5xl text-foreground/10 flex items-center gap-16">
            {txt}
            <span className="text-gold text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Redesigned "Bevezetés" — split editorial layout with stat plates and ornate frame. */
function About() {
  const { t } = useT();
  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      {/* decorative backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 -left-32 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky title column */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-gold" />
                <span className="text-[11px] tracking-[0.5em] text-gold uppercase">{t.about.eyebrow}</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
                {t.about.title}{" "}
                <span className="gold-text italic">{t.about.titleAccent}</span>{" "}
                {t.about.titleEnd}
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="hairline mt-8 origin-left"
              />

              {/* Stat plates */}
              <div className="mt-10 grid grid-cols-3 gap-3">
                {[
                  { k: "VIP", v: "Lounge" },
                  { k: "2A·2B", v: "Terminál" },
                  { k: "24/7", v: "Service" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="glass rounded-2xl p-4 text-center"
                  >
                    <div className="font-display text-2xl gold-text">{s.k}</div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/55 mt-1">{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex justify-start">
  <MagneticButton
    href="#arak"
    className="bg-gold text-ink shadow-[0_0_40px_-10px_rgba(201,168,76,0.6)]"
  >
    {t.about.pricesLink}
    <span aria-hidden>→</span>
  </MagneticButton>
</div>
            </div>
          </Reveal>

          {/* Content column with framed paragraphs */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-x-4 -inset-y-6 rounded-[2rem] border border-gold/10 pointer-events-none" />
            <Stagger className="relative space-y-6">
              {t.about.paragraphs.map((p, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative pl-6 border-l border-gold/20 hover:border-gold/60 transition-colors"
                >
                  <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                  <p className="text-foreground/80 leading-relaxed text-[15px] md:text-base">
                   <p className="text-foreground/80 leading-relaxed text-[15px] md:text-base">
  {p}
</p>
                  </p>
                </motion.div>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

const highlightIcons = ["⚡", "♛", "✦", "✈"];

function Highlights() {
  const { t } = useT();
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center mb-16">
          <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{t.highlights.eyebrow}</div>
          <h2 className="font-display text-4xl md:text-5xl">{t.highlights.title}</h2>
        </Reveal>

        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.highlights.items.map((h, i) => (
            <motion.div key={h.title} variants={itemVariants} className="h-full">
              <div className="glass rounded-2xl p-7 h-full flex flex-col group hover:border-gold/40 transition-colors relative overflow-hidden">
                <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gold/5 group-hover:bg-gold/20 transition-all blur-2xl" />
                <div className="relative flex-1 flex flex-col">
                  <div className="text-gold text-3xl mb-5">{highlightIcons[i]}</div>
                  <h3 className="font-display text-2xl mb-3">{h.title}</h3>
                  <p className="text-sm text-foreground/65 leading-relaxed">{h.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Services() {
  const { t } = useT();
  return (
    <section id="szolgaltatasok" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-16 flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{t.services.eyebrow}</div>
            <h2 className="font-display text-4xl md:text-6xl max-w-2xl leading-tight">{t.services.title}</h2>
          </div>
<MagneticButton
  href="#foglalas"
  className="bg-gold text-ink px-5 py-2.5 text-sm tracking-wider uppercase"
>
  {t.services.bookCta}
</MagneticButton>
        </Reveal>

        {/* Equal-height grid of service cards */}
        <Stagger className="grid md:grid-cols-2 gap-8">
          {t.services.list.map((s, i) => (
            <motion.article
              key={s.name}
              variants={itemVariants}
              className="glass rounded-3xl overflow-hidden flex flex-col h-full border border-white/5"
            >
              {/* Static image — no hover or mouse interaction */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={SERVICE_IMAGES[i]}
                  alt={s.name}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute top-5 left-5 glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] text-gold uppercase">
                  {String(i + 1).padStart(2, "0")} / {String(t.services.list.length).padStart(2, "0")}
                </div>
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="font-display text-3xl text-foreground">{s.name}</h3>
                </div>
              </div>

              {/* Tabs / details with separation gap */}
              <div className="p-6 md:p-8 flex-1 flex flex-col gap-3">
                {s.items.map((item) => (
                  <details
                    key={item.label}
                    className="group glass rounded-xl px-5 py-4 open:bg-gold/5 open:border-gold/30 transition-colors"
                  >
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                      <span className="font-medium text-foreground/95 group-open:text-gold transition-colors">
                        {item.label}
                      </span>
                      <span className="text-gold/70 group-open:rotate-45 transition-transform text-xl">+</span>
                    </summary>
                    <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{item.body}</p>
                  </details>
                ))}
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Transfer() {
  const { t } = useT();
  return (
    <section id="transzfer" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent" />
      <div className="mx-auto max-w-7xl px-6 relative">
        <Reveal>
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{t.transfer.eyebrow}</div>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              <span className="gold-text">{t.transfer.title}</span>
            </h2>
            <p className="mt-6 text-lg text-foreground/70">{t.transfer.lead}</p>
            <p className="mt-3 font-display text-2xl md:text-3xl text-foreground/90 italic">{t.transfer.tagline}</p>
            <p className="mt-6 text-foreground/65 max-w-2xl mx-auto">{t.transfer.body}</p>
          </div>
        </Reveal>

        <Stagger className="mt-16 grid md:grid-cols-3 gap-5">
          {t.transfer.blocks.map((b, i) => (
            <motion.div key={b.h} variants={itemVariants} className="h-full">
              <div className="glass rounded-2xl p-7 h-full flex flex-col">
                <div className="font-display text-5xl gold-text mb-4">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display text-xl mb-3">{b.h}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{b.p}</p>
              </div>
            </motion.div>
          ))}
        </Stagger>

        <Reveal className="mt-16">
          <p className="text-center text-foreground/70 mb-8">
            <strong className="text-foreground">{t.transfer.footer.bold}</strong> {t.transfer.footer.text}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[IMG.eclass1, IMG.eclass2, IMG.eclass3, IMG.eclassTransfer].map((src, i) => (
              <div key={src} className="rounded-2xl overflow-hidden glass aspect-[4/3]">
                <img
                  src={src}
                  alt={`Mercedes E-Class transfer ${i + 1}`}
                  className="h-full w-full object-cover select-none pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Lounge() {
  const { t } = useT();
  const loungeImgs = [IMG.lounge1, IMG.lounge2];

  return (
    <section id="lounge" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{t.lounge.eyebrow}</div>
          <h2 className="font-display text-4xl md:text-6xl gold-text">{t.lounge.title}</h2>
          <p className="mt-6 text-foreground/75 uppercase tracking-wider text-sm">{t.lounge.sub}</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-3 mb-10">
          {t.lounge.tiles.map((tile, i) => (
            <Reveal key={i}>
              <div className="relative rounded-3xl overflow-hidden h-[420px]">
                <img
                  src={loungeImgs[i]}
                  alt={tile.alt}
                  className="h-full w-full object-cover select-none pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 font-display text-2xl">{tile.alt}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.lounge.features.map((f) => (
            <motion.div key={f.h} variants={itemVariants} className="h-full">
              <div className="glass rounded-xl p-6 h-full hover:border-gold/40 transition group">
                <div className="flex items-start gap-3">
                  <div className="text-gold mt-1">✦</div>
                  <div>
                    <h4 className="font-display text-lg group-hover:text-gold transition">{f.h}</h4>
                    <p className="text-sm text-foreground/65 mt-2 leading-relaxed">{f.p}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function PriceTable({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="glass-strong rounded-3xl p-5 md:p-8 h-full flex flex-col">
      <h3 className="font-display text-2xl md:text-3xl mb-6">{title}</h3>

      {/* Desktop / md+ table — no internal scroll */}
      <div className="hidden md:block">
        <table className="w-full text-sm table-auto">
          <thead>
            <tr className="text-gold/90">
              {headers.map((h, i) => (
                <th
                  key={i}
                  className={`font-medium py-3 px-2 border-b border-gold/30 ${
                    i === 0 ? "text-left" : "text-right"
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-gold/5 transition-colors">
                {r.map((c, j) => (
                  <td
                    key={j}
                    className={`py-3 px-2 ${
                      j === 0 ? "font-medium text-foreground" : "text-right text-foreground/80"
                    }`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile — stacked cards, no horizontal scroll */}
      <div className="md:hidden space-y-4">
        {rows.map((r, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="font-medium text-foreground mb-3">{r[0]}</div>
            <dl className="grid grid-cols-1 gap-2">
              {r.slice(1).map((value, j) => (
                <div key={j} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-foreground/55">{headers[j + 1]}</dt>
                  <dd className="text-foreground/85 text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

function Prices() {
  const { t } = useT();
  const p1 = t.prices.table1;
  const p2 = t.prices.table2;
  return (
    <section id="arak" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center mb-16">
          <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{t.prices.eyebrow}</div>
          <h2 className="font-display text-4xl md:text-6xl">{t.prices.title}</h2>
        </Reveal>

        <Stagger className="grid lg:grid-cols-2 gap-6 items-stretch">
          <motion.div variants={itemVariants} className="h-full">
            <PriceTable
              title={p1.title}
              headers={p1.headers}
              rows={p1.rows}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="h-full">
            <PriceTable
              title={p2.title}
              headers={p2.headers}
              rows={p2.rows}
            />
          </motion.div>
        </Stagger>

        {/* Footnotes — below both tables */}
        <Reveal>
          <div className="mt-8 glass rounded-2xl px-6 py-5 text-xs text-foreground/65 leading-relaxed space-y-2">
            <p className="text-foreground/85"><strong>{p1.vat}</strong></p>
            <p className="mt-2"><em>{p1.surchargesLabel}</em></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {p1.surcharges.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p className="mt-2 italic">{p1.surchargesNote}</p>
            <p className="mt-3"><strong className="text-foreground/85">{p2.note}</strong></p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-foreground/55 mb-2">{label}</span>
      {children}
    </label>
  );
}

/** Fully styled custom select — matches the site's dark glass + gold aesthetic. */
function GoldSelect({ options, label }: { options: string[]; label: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options[0] ?? "");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full" aria-label={label}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="field flex items-center justify-between gap-2 text-left"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{selected}</span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          width="14" height="14" viewBox="0 0 14 14" fill="none"
          className="shrink-0 text-gold/70"
        >
          <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{
              transformOrigin: "top",
              background: "linear-gradient(135deg, rgba(10,14,26,0.97), rgba(14,18,32,0.95))",
              backdropFilter: "blur(24px)",
            }}
            className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-xl border border-gold/20 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.7)]"
          >
            {options.map((opt) => (
              <li
                key={opt}
                role="option"
                aria-selected={opt === selected}
                onClick={() => { setSelected(opt); setOpen(false); }}
                className={`
                  px-4 py-2.5 text-sm cursor-pointer transition-colors duration-100 flex items-center justify-between gap-2
                  ${opt === selected
                    ? "text-gold bg-gold/10"
                    : "text-foreground/80 hover:text-foreground hover:bg-white/[0.05]"
                  }
                `}
              >
                <span className="truncate">{opt}</span>
                {opt === selected && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 text-gold">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Booking() {
  const { t } = useT();
  const b = t.booking;
  const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
  const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

  return (
    <section id="foglalas" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] text-gold uppercase mb-3">{b.eyebrow}</div>
          <h2 className="font-display text-4xl md:text-6xl">{b.title}</h2>
        </Reveal>

        <Reveal>
          <form className="glass-strong rounded-3xl p-6 md:p-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-5">
              <Field label={b.package}>
                <GoldSelect options={b.packageOptions} label={b.package} />
              </Field>
              <Field label={b.transfer}>
                <GoldSelect options={b.transferOptions} label={b.transfer} />
              </Field>
              <Field label={b.from}><input className="field" placeholder={b.addressPh} /></Field>
              <Field label={b.to}><input className="field" placeholder={b.addressPh} /></Field>
              <Field label={b.pax}><input className="field" type="number" min={1} defaultValue={1} /></Field>
              <Field label={b.flight}><input className="field" placeholder={b.flightPh} /></Field>
              <Field label={b.luggage}><input className="field" placeholder={b.luggagePh} /></Field>
              <Field label={b.date}><input className="field" type="date" /></Field>
              <Field label={b.hour}>
                <GoldSelect options={hours} label={b.hour} />
              </Field>
              <Field label={b.minute}>
                <GoldSelect options={minutes} label={b.minute} />
              </Field>
            </div>

            <div>
              <h4 className="font-display text-lg text-gold mb-4 tracking-wider">{b.customerInfo}</h4>
              <div className="grid md:grid-cols-2 gap-5">
                <Field label={b.name}><input className="field" /></Field>
                <Field label={b.address}><input className="field" /></Field>
                <Field label={b.phone}><input className="field" type="tel" /></Field>
                <Field label={b.email}><input className="field" type="email" /></Field>
                <Field label={b.billingName}><input className="field" /></Field>
                <Field label={b.billingAddress}><input className="field" /></Field>
                <Field label={b.taxId}><input className="field" /></Field>
                <Field label={b.coupon}><input className="field" maxLength={7} placeholder="0 / 7" /></Field>
              </div>
            </div>

            <Field label={b.payment}>
              <GoldSelect options={b.paymentOptions} label={b.payment} />
            </Field>

            <div className="flex items-center gap-3 glass rounded-xl p-4">
              <input type="checkbox" id="rc" className="h-5 w-5 accent-[#c9a84c]" />
              <label htmlFor="rc" className="text-sm text-foreground/80">{b.captcha}</label>
            </div>

            <div className="flex justify-end">
              <MagneticButton as="button" type="submit" className="bg-gold text-ink">
                {b.submit}
                <span aria-hidden>→</span>
              </MagneticButton>
            </div>
          </form>
        </Reveal>
      </div>
      <style>{`
        .field {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 12px;
          padding: 12px 14px;
          color: var(--color-foreground);
          font-size: 14px;
          transition: all 0.2s;
        }
        .field:focus { outline: none; border-color: rgba(201,168,76,0.6); box-shadow: 0 0 0 3px rgba(201,168,76,0.15); }
        .field:hover { border-color: rgba(201,168,76,0.3); }
      `}</style>
    </section>
  );
}

function Footer() {
  const { t } = useT();
  const links = [
    { href: "#szolgaltatasok", label: t.nav.services },
    { href: "#transzfer", label: t.nav.transfer },
    { href: "#lounge", label: t.nav.lounge },
    { href: "#arak", label: t.nav.prices },
    { href: "#foglalas", label: t.nav.booking },
  ];

  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5 overflow-hidden">
      <svg className="absolute bottom-0 left-0 right-0 w-full h-32 text-gold/10" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden>
        <path
          fill="currentColor"
          d="M0,120 L0,80 L40,80 L40,60 L80,60 L80,75 L120,75 L120,40 L140,40 L140,30 L160,30 L160,40 L180,40 L180,70 L220,70 L220,55 L260,55 L260,75 L300,75 L300,50 L340,50 L340,35 L360,30 L380,35 L380,55 L420,55 L420,70 L460,70 L460,45 L500,45 L500,25 L520,20 L540,25 L540,50 L580,50 L580,70 L620,70 L620,55 L660,55 L660,75 L700,75 L700,40 L740,40 L740,55 L780,55 L780,75 L820,75 L820,50 L860,50 L860,70 L900,70 L900,55 L940,55 L940,75 L980,75 L980,45 L1020,45 L1020,65 L1060,65 L1060,80 L1100,80 L1100,55 L1140,55 L1140,75 L1200,75 L1200,120 Z"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-6 relative">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-gold uppercase">Budapest</div>
            <div className="font-display text-3xl gold-text">Welcome</div>
            <p className="mt-4 text-sm text-foreground/60 max-w-xs">{t.footer.tagline}</p>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.3em] text-gold uppercase mb-4">{t.footer.nav}</h5>
            <ul className="space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-foreground/70 hover:text-gold transition">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.3em] text-gold uppercase mb-4">{t.footer.follow}</h5>
            <div className="flex gap-3">
              {["Fb", "Ig", "In"].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="h-11 w-11 grid place-items-center rounded-full glass hover:border-gold/60 hover:text-gold text-foreground/80 text-xs font-medium"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline mb-6" />
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-foreground/50">
          <p>© {new Date().getFullYear()} Budapest Welcome — {t.footer.rights}</p>
          <p className="text-gold/70">{t.footer.made}</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="relative">
      <Loader />
      <CustomCursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Highlights />
      <Services />
      <Transfer />
      <Lounge />
      <Prices />
      <Booking />
      <Footer />
    </main>
  );
}
