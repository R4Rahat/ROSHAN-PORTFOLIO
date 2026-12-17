import { useEffect, useRef, useState } from "react";
import images from "./data/images";
import {
  CornerLabels,
  Counter,
  Reveal,
  SlideHeading,
  Squiggle,
} from "./components/ui";

/* ── Content below is taken verbatim from portfolio.html ─────────────── */
const NAV = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Creators", href: "#network" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const ROLES = [
  "influencer marketing",
  "performance ads",
  "D2C growth",
  "creator partnerships",
];

const BRANDS = [
  "8ease",
  "Youone",
  "Wellcore",
  "Garnier",
  "realme",
  "OPPO",
  "Vodafone Idea",
];

const STATS = [
  { n: 2083, suffix: "+", label: "Content creators in network" },
  { n: 18, suffix: "", label: "Projects completed" },
  { n: 2, suffix: "", label: "Ongoing D2C projects" },
  { n: 6, suffix: "", label: "Creator niches" },
];

const FACTS = [
  "Guwahati, Assam",
  "25 years old",
  "Freelance",
  "Barter & paid campaigns",
  "Specialized in barter campaigns"
];

const SKILLS = [
  {
    title: "Influencer Marketing",
    color: "#ffa31a",
    items: [
      "Barter collaborations",
      "Paid influencer campaigns",
      "Product seeding",
      "Creator discovery and sourcing",
      "Campaign management",
      "Brand partnerships",
    ],
  },
  {
    title: "Performance Marketing",
    color: "#3b82f6",
    items: [
      "Meta Ads (Facebook & Instagram)",
      "Google Ads",
      "Audience targeting",
      "Campaign optimisation",
      "Lead generation",
      "ROI and performance analysis",
    ],
  },
  {
    title: "D2C Brand Growth",
    color: "#22c55e",
    items: [
      "Product scaling strategies",
      "E-commerce marketing",
      "Customer acquisition",
      "Product promotion",
      "Paid advertising",
      "Brand positioning",
    ],
  },
  {
    title: "Digital Marketing",
    color: "#ec4899",
    items: [
      "Social media marketing",
      "Instagram marketing",
      "YouTube promotion",
      "Organic growth strategies",
      "Digital brand awareness",
      "Marketing strategy",
    ],
  },
];

const NICHES = [
  "Gaming",
  "Sports",
  "Fitness",
  "Skincare & Beauty",
  "Lifestyle",
  "Technology",
];

const PROJECTS = [
  {
    n: "18",
    title: "Projects Completed",
    ongoing: false,
    items: [
      "Influencer marketing",
      "Creator collaborations",
      "Digital advertising",
      "Brand promotion",
    ],
  },
  {
    n: "2",
    title: "Ongoing D2C Projects",
    ongoing: true,
    items: [
      "Product scaling",
      "Performance marketing",
      "Paid advertising and audience targeting",
      "Customer acquisition",
      "Digital growth strategies",
    ],
  },
];

const WHY = [
  "Access to 1,083+ content creators",
  "18 completed projects behind me",
  "2 projects managed right now",
  "Specialist in barter and product awareness campaigns",
  "Influencer and performance marketing in one place",
  "Real understanding of D2C brand growth",
];

const CONTACT = {
  email: "roshanisheere@gmail.com",
  phoneDisplay: "+91 60016 52003",
  phoneHref: "tel:+916001652003",
  whatsapp: "https://wa.me/916001652003",
  location: "Guwahati, Assam, India",
};

/* ── Hooks ported from portfolio.html ─────────────────────────────────── */

/** Typewriter for the rotating role line */
function useTypewriter(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wi = 0,
      ci = words[0].length,
      del = true,
      timer;
    const tick = () => {
      const w = words[wi];
      ci += del ? -1 : 1;
      setText(w.slice(0, ci));
      let sp = del ? 35 : 70;
      if (!del && ci === w.length) {
        del = true;
        sp = 1500;
      } else if (del && ci === 0) {
        del = false;
        wi = (wi + 1) % words.length;
        sp = 300;
      }
      timer = setTimeout(tick, sp);
    };
    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

/* ── Small pieces ─────────────────────────────────────────────────────── */

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
      className={`transition-transform duration-200 will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

function ToolBadges({ className = "" }) {
  const tools = [
    { label: "Meta", cls: "bg-[#1877f2] text-white -rotate-6" },
    { label: "G Ads", cls: "bg-white text-neutral-900 rotate-3" },
    {
      label: "IG",
      cls: "bg-gradient-to-br from-pink-500 via-orange-400 to-yellow-400 text-white -rotate-3",
    },
    { label: "YT", cls: "bg-[#ff0033] text-white rotate-6" },
  ];
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {tools.map((t) => (
        <span
          key={t.label}
          className={`font-display rounded-lg px-3 py-2 text-sm tracking-wide shadow-[0_8px_20px_rgba(0,0,0,0.45)] ring-1 ring-black/40 ${t.cls}`}
        >
          {t.label}
        </span>
      ))}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────── */

export default function App() {
  const role = useTypewriter(ROLES);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const glowRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    const onPointer = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const marqueeBrands = [...BRANDS, "And many more"];

  return (
    <div className="crumpled font-body min-h-screen text-[#f5f2ea] antialiased">
      {/* scroll progress + cursor glow + ambient orbs */}
      <div
        className="fixed top-0 left-0 z-[70] h-[3px] bg-gradient-to-r from-gold via-orange-400 to-yellow-300"
        style={{ width: `${progress}%` }}
      />
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,163,26,0.13),transparent_65%)]"
        style={{ left: "50%", top: "30%" }}
      />
      <div
        aria-hidden
        className="animate-drift pointer-events-none fixed -top-24 right-[-100px] z-0 h-[340px] w-[340px] rounded-full bg-gold/15 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-[5%] left-[-120px] z-0 h-[300px] w-[300px] rounded-full bg-white/[0.06] blur-[100px]"
      />

      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="font-display text-xl tracking-wide text-white"
          >
            Roshan<span className="text-gold">.</span>Khan
          </a>
          <ul className="hidden items-center gap-7 text-sm font-semibold text-white/60 md:flex">
            {NAV.map((l) => (
              <li key={l.href}>
                <a className="transition hover:text-gold" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="font-display hidden rounded-full bg-gold px-5 py-2.5 text-sm tracking-wide text-black uppercase shadow-[0_8px_25px_rgba(255,163,26,0.35)] transition hover:-translate-y-0.5 sm:inline-block"
            >
              Let’s Talk
            </a>
            <button
              className="text-white md:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M5 5l14 14M19 5L5 19" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
        {menuOpen && (
          <ul className="space-y-1 border-t border-white/10 px-6 py-4 text-sm font-semibold text-white/75 md:hidden">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  className="block py-2 hover:text-gold"
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="relative z-[1]">
        {/* ── HERO · “PORTFOLIO” slide ── */}
        <section
          id="top"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pt-10 pb-20 sm:px-8 lg:pt-16"
        >
          <CornerLabels />
          <Squiggle className="absolute top-10 right-[44%] hidden w-14 rotate-12 opacity-80 lg:block" />
          <Squiggle className="absolute bottom-10 left-[3%] w-14 -rotate-45 opacity-70" />
          <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <div className="mb-8 flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white/65">
                <span className="ping-soft h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
                Open for D2C &amp; creator campaigns
              </div>
              <div className="relative block w-fit">
                <h1 className="font-display text-[clamp(3.6rem,10vw,7.6rem)] leading-[0.95] tracking-wide text-white uppercase">
                  Portfolio
                </h1>
                <span className="font-script absolute -bottom-[0.42em] left-[20%] -rotate-3 text-[clamp(2.6rem,7vw,5.4rem)] leading-none whitespace-nowrap text-gold drop-shadow-[0_6px_24px_rgba(255,163,26,0.4)]">
                  Roshan Khan
                </span>
              </div>
              <p className="mt-16 text-lg font-semibold text-white/85 sm:mt-20">
                I do{" "}
                <em className="border-r-2 border-gold pr-1 text-gold not-italic">
                  {role}
                </em>
              </p>
              <p className="mt-4 max-w-[520px] leading-relaxed text-white/55">
                I help brands build visibility, win customers and scale, by
                pairing a 1,083+ creator network with performance advertising.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#contact"
                  className="font-display rounded-full bg-gold px-7 py-3.5 text-sm tracking-wide text-black uppercase shadow-[0_12px_35px_rgba(255,163,26,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(255,163,26,0.55)]"
                >
                  Work With Me
                </a>
                <a
                  href="#work"
                  className="font-display rounded-full border border-white/25 bg-white/[0.05] px-7 py-3.5 text-sm tracking-wide text-white uppercase transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                >
                  See My Experience
                </a>
              </div>
            </div>

            {/* Portrait collage */}
            <div className="relative mx-auto w-full max-w-[400px]">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-5 translate-y-5 rotate-[4deg] rounded-[28px] bg-gold"
              />
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-4 -translate-y-3 -rotate-[3deg] rounded-[28px] border-2 border-dashed border-gold/70"
              />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-white/20">
                <img
                  src={images.heroPortrait}
                  alt="Portrait of Roshan Khan in a pink shirt"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 15%" }}
                />
              </div>
              <ToolBadges className="absolute -top-5 -right-3 max-w-[150px] justify-end" />
              <div className="animate-float absolute top-[16%] -left-4 rounded-2xl border border-white/15 bg-black/75 px-4 py-3 text-sm font-extrabold backdrop-blur-md sm:-left-8">
                1,083+
                <small className="block text-[11px] font-medium text-white/55">
                  creators in network
                </small>
              </div>
              <div className="animate-float absolute -right-3 bottom-[14%] rounded-2xl border border-white/15 bg-black/75 px-4 py-3 text-sm font-extrabold backdrop-blur-md [animation-delay:-2.5s] sm:-right-7">
                18 projects
                <small className="block text-[11px] font-medium text-white/55">
                  completed
                </small>
              </div>
            </div>
          </div>
        </section>

        {/* ── BRANDS MARQUEE ── */}
        <div
          aria-label="Brands associated"
          className="relative overflow-hidden border-y border-white/10 bg-white/[0.03] py-6"
        >
          <div className="animate-marquee hover:[animation-play-state:paused] flex w-max items-center gap-14 pr-14">
            {[...marqueeBrands, ...marqueeBrands].map((b, i) => (
              <span key={i} className="flex items-center gap-14">
                <span
                  className={`font-display text-[clamp(1.6rem,3.5vw,2.6rem)] whitespace-nowrap uppercase ${
                    i % 3 === 2 ? "text-gold" : "text-outline"
                  }`}
                >
                  {b}
                </span>
                <span aria-hidden className="text-xs text-gold">
                  ◆
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* ── STATS ── */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-6 transition hover:border-gold/60 sm:p-7">
                  <Counter
                    to={s.n}
                    suffix={s.suffix}
                    className="font-display block text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-white"
                  />
                  <span className="mt-2 block text-sm text-white/55">
                    {s.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── ABOUT · “HELLO I'M” slide ── */}
        <section
          id="about"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
        >
          <CornerLabels />
          <Squiggle className="absolute top-24 left-[44%] hidden w-16 rotate-90 opacity-80 lg:block" />
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <SlideHeading title="Hello I’m" script="Roshan" />
              <div className="mt-14 space-y-4 leading-relaxed text-white/60">
                <p>
                  I’m Roshan Khan, a digital and influencer marketing
                  professional based in Guwahati, Assam. I specialise in
                  performance marketing, creator partnerships, barter
                  collaborations and D2C brand growth.
                </p>
                <p>
                  I help brands strengthen their digital presence, build product
                  awareness and acquire customers. I combine creator marketing
                  with paid advertising so reach turns into results.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {FACTS.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm transition hover:border-gold hover:text-gold"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal
              delay={120}
              className="relative mx-auto w-full max-w-[420px]"
            >
              <div className="group relative aspect-[4/5] -rotate-2 overflow-hidden rounded-[28px] border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.6)] transition duration-500 hover:rotate-0">
                <img
                  src={images.aboutPortrait}
                  alt="Roshan Khan smiling in a blue patterned shirt"
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-gold/25"
                />
              </div>
              <Squiggle className="absolute -bottom-6 -left-4 w-20 -rotate-12" />
            </Reveal>
          </div>
        </section>

        {/* ── SKILLS · “SKILLS & TOOLS” paper sheet ── */}
        <section
          id="skills"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
        >
          <CornerLabels />
          <Reveal>
            <SlideHeading title="Skills & Tools" script="What I do" />
            <p className="mt-14 max-w-[560px] leading-relaxed text-white/55">
              Four connected skill areas, so one person can plan the creators
              and run the ads.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="paper mt-12 -rotate-1 rounded-md p-7 sm:p-11">
              <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                {SKILLS.map((s) => (
                  <TiltCard key={s.title}>
                    <h3 className="font-display flex items-center gap-3 text-xl tracking-wide uppercase sm:text-2xl">
                      <span
                        aria-hidden
                        className="h-3.5 w-3.5 shrink-0 rotate-45"
                        style={{ background: s.color }}
                      />
                      {s.title}
                    </h3>
                    <ul className="mt-4 space-y-1.5 text-[15px] text-neutral-700">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="mt-[7px] h-2 w-2 shrink-0 rotate-45"
                            style={{ background: s.color }}
                          />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                ))}
              </div>
              <div className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-neutral-900/15 pt-7">
                <p className="font-display text-sm tracking-widest text-neutral-500 uppercase">
                  Platforms &amp; Tools
                </p>
                <ToolBadges />
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── NETWORK · “SOCIAL MEDIA” collage slide ── */}
        <section
          id="network"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
        >
          <CornerLabels />
          <Squiggle className="absolute top-20 right-[4%] w-16 rotate-45 opacity-80" />
          <Reveal>
            <SlideHeading title="Social Media" script="creator network" />
          </Reveal>
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <Counter
                to={2083}
                suffix="+"
                className="font-display block text-[clamp(4.5rem,11vw,8rem)] leading-none text-gold"
              />
              <p className="mt-4 max-w-[480px] leading-relaxed text-white/55">
                Content creators across six niches, ready for barter
                collaborations, product seeding, awareness drives and paid
                campaigns.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="flex flex-wrap gap-2.5">
                {NICHES.map((n) => (
                  <span
                    key={n}
                    className="font-display cursor-default rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm tracking-wide uppercase transition hover:-translate-y-1 hover:-rotate-2 hover:border-gold hover:bg-gold hover:text-black"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Niche collage — swap these photos in src/data/images.js */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {images.niches.map((n, i) => (
              <Reveal key={n.label} delay={(i % 3) * 90}>
                <figure
                  className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 ${i % 3 === 1 ? "md:translate-y-6" : ""}`}
                >
                  <img
                    src={n.src}
                    alt={n.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                  />
                  <figcaption className="font-display absolute right-4 bottom-3 left-4 text-base tracking-wide text-white uppercase sm:text-lg">
                    {n.label}
                    <span
                      aria-hidden
                      className="mt-1 block h-[3px] w-9 bg-gold transition-all duration-500 group-hover:w-16"
                    />
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── PROJECTS · “BRANDING” slide ── */}
        <section
          id="work"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
        >
          <CornerLabels />
          <Reveal>
            <SlideHeading title="Projects & Brands" script="Brands" />
            <p className="mt-14 max-w-[600px] leading-relaxed text-white/55">
              Experience across influencer marketing, creator collaborations,
              digital advertising and brand promotion. Advertising campaigns
              executed for 8ease, alongside other brand promotion and creator
              work.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 110}>
                <TiltCard
                  className={`h-full rounded-[26px] border p-8 sm:p-9 ${
                    p.ongoing
                      ? "border-gold/50 bg-gold/[0.06]"
                      : "border-white/12 bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-7xl leading-none ${p.ongoing ? "text-gold" : "text-white"}`}
                    >
                      {p.n}
                    </span>
                    {p.ongoing && (
                      <span className="font-display rounded-full bg-gold px-3.5 py-1.5 text-[11px] tracking-widest text-black uppercase">
                        Ongoing
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-4 text-2xl tracking-wide uppercase">
                    {p.title}
                  </h3>
                  <ul className="mt-4 space-y-1.5 text-[15px] text-white/60">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span
                          aria-hidden
                          className="mt-[8px] h-2 w-2 shrink-0 rotate-45 bg-gold"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Featured brand + brand strip */}
          <Reveal delay={100}>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-[26px] bg-gold px-8 py-7 text-black shadow-[0_20px_55px_rgba(255,163,26,0.3)]">
              <div className="space-y-4">
                <p className="font-display text-3xl tracking-wide uppercase sm:text-4xl">
                  8ease
                </p>
                <p className="mt-1 text-sm font-semibold text-black/65">
                  Advertising campaigns executed — alongside other brand
                  promotion &amp; creator work
                </p>
                <p className="font-display text-3xl tracking-wide uppercase sm:text-4xl">
                  kedil Money
                </p>
                <p className="mt-1 text-sm font-semibold text-black/65">
                  Advertising campaigns executed — alongside other brand
                  promotion &amp; creator work
                </p>
              </div>
              {/* <p className="font-script text-4xl sm:text-5xl">and many more…</p> */}
            </div>
          </Reveal>
        </section>

        {/* ── WHY + GALLERY ── */}
        <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <Reveal>
            <SlideHeading title="Why Work" script="with me" />
            <p className="mt-14 max-w-[560px] text-white/55">
              What you get when one freelancer handles both creators and ads.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w} delay={(i % 3) * 90}>
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-gold/60">
                  <span
                    aria-hidden
                    className="font-display grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-sm text-black"
                  >
                    ✓
                  </span>
                  <p className="text-[15px] leading-snug text-white/75">{w}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-24">
            <SlideHeading title="Beyond the Brief" script="a little of mine" />
            <p className="mt-14 text-white/55">
              Brands grow through people. Here’s a little of mine.
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-[760px] grid-cols-2 gap-4">
            {images.gallery.map((g, i) => (
              <Reveal key={g.src + i} delay={i * 120}>
                <figure
                  className={`group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/12 ${i === 1 ? "mt-8" : ""}`}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    style={{ objectPosition: g.objectPosition || "50% 50%" }}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70 transition group-hover:opacity-30"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CONTACT · “THANK YOU” torn-paper slide ── */}
        <section
          id="contact"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pt-20 sm:px-8"
        >
          <CornerLabels />
          <div className="relative text-center">
            <Squiggle className="absolute top-6 left-[8%] w-16 -rotate-12 opacity-80" />
            <Squiggle className="absolute right-[8%] bottom-24 w-16 rotate-45 opacity-80" />
            <Reveal>
              <p className="font-script text-[clamp(2.4rem,6vw,4rem)] text-gold">
                Thank you for your attention
              </p>
              <h2 className="font-display mt-2 text-[clamp(2rem,9vw,6rem)] leading-[0.95] tracking-wide text-white uppercase">
                Let’s Grow <span className="text-gold">Your Brand</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] leading-relaxed text-white/60">
                Tell me about your product and your goal. I’ll come back with a
                creator and ads plan.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-display rounded-full bg-gold px-7 py-3.5 text-sm tracking-wide text-black uppercase shadow-[0_12px_35px_rgba(255,163,26,0.4)] transition hover:-translate-y-0.5"
                >
                  Email Me
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-sm tracking-wide text-white uppercase transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                >
                  WhatsApp
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="font-display rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-sm tracking-wide text-white uppercase transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                >
                  Call
                </a>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[15px] font-semibold text-white/65">
                <a
                  className="transition hover:text-gold"
                  href={`mailto:${CONTACT.email}`}
                >
                  {CONTACT.email}
                </a>
                <a
                  className="transition hover:text-gold"
                  href={CONTACT.phoneHref}
                >
                  {CONTACT.phoneDisplay}
                </a>
                <span>{CONTACT.location}</span>
              </div>
            </Reveal>
          </div>

          {/* Torn-paper footer strip, like the reference’s last slide */}
          <div className="relative mt-20">
            <svg
              viewBox="0 0 1200 46"
              preserveAspectRatio="none"
              aria-hidden
              className="block h-[34px] w-full sm:h-[46px]"
            >
              <path
                d="M0 46 L0 30 L52 22 L89 34 L141 12 L168 20 L214 30 L257 16 L301 26 L338 18 L392 36 L431 24 L470 14 L512 28 L555 20 L598 34 L647 18 L683 26 L728 12 L764 30 L812 22 L849 36 L902 16 L938 28 L981 20 L1020 32 L1068 14 L1104 26 L1148 18 L1200 27 L1200 46 Z"
                fill="#f4f1ea"
              />
            </svg>
            <div className="paper !shadow-none px-6 pt-5 pb-9 text-center">
              <p className="font-display text-lg tracking-wide text-neutral-900 uppercase">
                Roshan<span className="text-gold">.</span>Khan
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-1.5 text-sm font-semibold text-neutral-600">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-black"
                >
                  {CONTACT.email}
                </a>
                <a href={CONTACT.phoneHref} className="hover:text-black">
                  {CONTACT.phoneDisplay}
                </a>
                <span>{CONTACT.location}</span>
              </div>
              <p className="mt-4 text-xs text-neutral-500">
                © 2026 Roshan Khan. Digital &amp; influencer marketing.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
