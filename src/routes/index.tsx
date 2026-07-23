import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect, createContext, useContext } from "react";
import {
  Star,
  Sparkles,
  Users,
  UserRound,
  Calendar,
  BookOpen,
  Calculator,
  FlaskConical,
  Code2,
  Palette,
  Globe2,
  Music,
  Mic,
  Lightbulb,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Stethoscope,
  Microscope,
  Bot,
  IndianRupee,
  PlayCircle,
  Building,
  MapPin,
} from "lucide-react";
import heroVideo from "@/assets/video_gwr_video_mvp.mp4";
import mentorAvatar from "@/assets/mentor-avatar.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import result1 from "@/assets/result-1.jpg";
import result2 from "@/assets/result-2.jpg";
import result3 from "@/assets/result-3.jpg";
import result4 from "@/assets/result-4.jpg";
import appLogo from "@/assets/logo.jpeg";
import popupBg from "../../pop-up-clean.png";
import { translations, Language } from "@/locales/landing";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.en;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [lang, setLang] = useState<Language>('en');

  const value = {
    lang,
    setLang,
    t: translations[lang]
  };

  return (
    <LanguageContext.Provider value={value}>
      <div className="min-h-screen bg-background text-foreground">
      <Header onOpenDemo={() => setIsBookingModalOpen(true)} />
      <main>
        <Hero onOpenDemo={() => setIsBookingModalOpen(true)} />
        <TrustBar />
        <WhyChooseUs />
        <HowItWorks />
        <ProgramTiers onOpenDemo={() => setIsBookingModalOpen(true)} />
        <SubjectsGrid />
        <Testimonials />
        <Results />
        <FAQ />
        <FooterCta onOpenDemo={() => setIsBookingModalOpen(true)} />
      </main>
      <Footer />
      <StickyDemo onOpenDemo={() => setIsBookingModalOpen(true)} />
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      </div>
    </LanguageContext.Provider>
  );
}

/* ---------- Reusable ---------- */

function PrimaryButton({
  children,
  size = "md",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: "md" | "lg" }) {
  const sizes = size === "lg" ? "h-14 px-8 text-base" : "h-12 px-6 text-sm";
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-accent font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 ${sizes} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function GhostButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-border bg-white px-6 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-deep">
          <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
        </span>
      )}
      <h2 className="mt-5 text-4xl font-black text-primary-deep sm:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

/* ---------- Header ---------- */

function Header({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  
  const nav = [
    { label: t.header.home, href: "#top" },
    { label: t.header.programs, href: "#programs" },
    { label: t.header.about, href: "#how" },
    { label: t.header.faq, href: "#faq" },
    { label: t.header.contact, href: "#contact" },
  ];
  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border/60 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img src={appLogo} alt="i2i Online" className="h-14 sm:h-20 w-auto object-contain mix-blend-multiply" />
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={(e) => {
                if (n.href === "#top") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (n.href.startsWith("#")) {
                  e.preventDefault();
                  document.querySelector(n.href)?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="rounded-xl px-4 py-2 text-sm font-bold text-primary-deep/80 transition-colors hover:bg-primary-soft hover:text-primary-deep"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
            className="flex items-center gap-1 rounded-lg border border-primary/20 bg-primary-soft/50 px-2 py-1 text-xs font-bold text-primary transition-all hover:bg-primary-soft"
          >
            <Globe2 className="h-4 w-4" />
            <span>{lang === 'en' ? 'EN' : 'TA'}</span>
          </button>
          <Link
            to="/login"
            className="inline-flex h-12 items-center justify-center rounded-2xl border-2 border-primary/20 bg-transparent px-6 text-sm font-bold text-primary-deep transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
          >
            {t.header.login}
          </Link>
          <PrimaryButton onClick={onOpenDemo}>{t.header.bookDemo}</PrimaryButton>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-white text-primary-deep md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-bold text-primary-deep hover:bg-primary-soft"
              >
                {n.label}
              </a>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl border-2 border-primary/20 bg-transparent px-4 py-3 text-center text-base font-bold text-primary-deep transition-all hover:border-primary/40 hover:bg-primary-soft"
            >
              {t.header.login}
            </Link>
            <PrimaryButton className="mt-2 w-full" onClick={onOpenDemo}>{t.header.bookDemo}</PrimaryButton>
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-primary-soft/50 px-4 py-3 text-base font-bold text-primary transition-all hover:bg-primary-soft"
            >
              <Globe2 className="h-5 w-5" />
              <span>{lang === 'en' ? 'Switch to Tamil' : 'Switch to English'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero({ onOpenDemo }: { onOpenDemo: () => void }) {
  const { t } = useLanguage();
  const [showPopup, setShowPopup] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000); // 10 seconds
    return () => clearTimeout(timer);
  }, []);

  const handleVideoEnded = () => {
    if (!hasScrolledRef.current) {
      hasScrolledRef.current = true;
      
      // Scroll to a bit upper part of the content
      const offset = 80; // height of the fixed header
      const element = document.getElementById('hero-content');
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }

    // Restart the video manually so it loops
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <>
      <section className="relative h-[calc(100vh-80px)] w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={heroVideo}
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnded}
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/20 via-transparent to-primary-deep/80" />
      </section>

      <section ref={contentRef} id="hero-content" className="relative bg-primary-deep pb-24 pt-16 overflow-hidden">
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {t.hero.title1}
            <span className="relative inline-block">
              <span className="relative z-10">{t.hero.title2}</span>
              <span className="absolute inset-x-0 bottom-1 h-3 -z-0 bg-accent/80" />
            </span>{" "}
            {t.hero.title3}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <PrimaryButton size="lg" onClick={onOpenDemo} className="w-full sm:w-64 shrink-0 px-4 text-lg">
              {t.hero.bookDemo} <ArrowRight className="h-6 w-6 shrink-0" />
            </PrimaryButton>
            <GhostButton
              className="w-full sm:w-64 !h-14 !text-lg shrink-0 px-4 bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white hover:border-white/40"
              onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t.hero.howItWorks}
            </GhostButton>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <div className="flex h-24 w-full sm:w-[320px] items-center justify-center gap-5 rounded-3xl bg-white/10 border border-white/20 px-6 shadow-soft">
              <div className="flex shrink-0">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-accent text-accent" />
                ))}
              </div>
              <div className="text-left">
                <div className="text-lg font-black text-white whitespace-nowrap">4.9 / 5</div>
                <div className="text-sm font-medium text-white/80 whitespace-nowrap">2,400+ reviews</div>
              </div>
            </div>

            <div className="flex h-24 w-full sm:w-[320px] items-center justify-center gap-8 rounded-3xl bg-white/10 border border-white/20 px-6 text-center shadow-soft">
              <div className="shrink-0">
                <div className="text-3xl font-black text-white whitespace-nowrap">500+</div>
                <div className="text-sm font-medium text-white/80 whitespace-nowrap">mentored</div>
              </div>
              <div className="h-12 w-px bg-white/20 shrink-0" />
              <div className="shrink-0">
                <div className="text-3xl font-black text-white whitespace-nowrap">98%</div>
                <div className="text-sm font-medium text-white/80 whitespace-nowrap">satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Upskilling Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
          <div
            className="relative w-full max-w-xl min-h-[450px] flex flex-col justify-center rounded-3xl p-10 shadow-2xl border border-border animate-in zoom-in-95 duration-300 mx-4 bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: `url(${popupBg})`, backgroundColor: 'white' }}
          >
            {/* Overlay to ensure text readability over image */}
            <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]"></div>

            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 z-20 text-primary-deep hover:text-primary-deep transition-colors bg-white/50 hover:bg-white rounded-full p-2"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative z-10 flex flex-col items-center">
              <h3 className="mb-4 mt-6 text-center text-4xl font-black text-primary-deep leading-tight drop-shadow-sm">
                Start upskilling today
              </h3>
              <p className="mb-10 text-center text-lg font-bold text-primary-deep/90 max-w-md drop-shadow-sm">
                Give your child the advantage they deserve with our personalized courses.
              </p>

              <PrimaryButton className="w-full max-w-xs mt-30 !h-16 !text-xl shadow-xl hover:scale-105" onClick={() => {
                setShowPopup(false);
                onOpenDemo();
              }}>
                Register for demo class
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="shrink-0">
      <div className="text-3xl font-black text-primary-deep whitespace-nowrap">{number}</div>
      <div className="text-sm font-medium text-muted-foreground whitespace-nowrap">{label}</div>
    </div>
  );
}

/* ---------- Trust bar ---------- */

function TrustBar() {
  const { t } = useLanguage();
  const logos = [
    "Mount Litra Zee School",
    "Frontline Millennium CBSE School",
    "M.G.V. Global Academy School and Junior College (ICSE & ISC)",
  ];
  const row = [...logos, ...logos];
  return (
    <section className="border-y border-border bg-white py-10">
      <div className="mx-auto max-w-7xl overflow-hidden px-4">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {t.trustbar.title}
        </p>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
          <div className="flex w-max animate-marquee gap-12">
            {row.map((name, i) => (
              <div
                key={i}
                className="flex h-12 shrink-0 items-center gap-2 text-lg font-black tracking-tight text-primary-deep/40"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-deep/10 text-xs">
                  {name[0]}
                </span>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Choose Us ---------- */

function WhyChooseUs() {
  const { t } = useLanguage();
  const features = [
    {
      icon: UserRound,
      title: t.whyChooseUs.c1.title,
      desc: t.whyChooseUs.c1.desc
    },
    {
      icon: Calendar,
      title: t.whyChooseUs.c2.title,
      desc: t.whyChooseUs.c2.desc
    },
    {
      icon: IndianRupee,
      title: t.whyChooseUs.c3.title,
      desc: t.whyChooseUs.c3.desc
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.whyChooseUs.title}
          subtitle={t.whyChooseUs.subtitle}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative rounded-3xl border border-border bg-primary-soft/30 p-8 shadow-soft transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift"
            >
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl border-2 border-primary/20 bg-white text-primary transition-colors group-hover:bg-accent-soft">
                <f.icon className="h-8 w-8" strokeWidth={2} />
              </div>
              <h3 className="mt-6 text-2xl font-black text-primary-deep">{f.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

function HowItWorks() {
  const { t } = useLanguage();
  const steps = [
    {
      icon: BookOpen,
      title: t.howItWorks.c1.title,
      desc: t.howItWorks.c1.desc,
    },
    {
      icon: UserRound,
      title: t.howItWorks.c2.title,
      desc: t.howItWorks.c2.desc,
    },
    {
      icon: Calendar,
      title: t.howItWorks.c3.title,
      desc: t.howItWorks.c3.desc,
    },
  ];
  return (
    <section id="how" className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.howItWorks.title}
          subtitle={t.howItWorks.subtitle}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-3xl border border-border bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="absolute right-6 top-6 text-6xl font-black text-primary-soft">
                0{i + 1}
              </div>
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl border-2 border-primary/20 bg-primary-soft text-primary">
                <s.icon className="h-8 w-8" strokeWidth={2} />
              </div>
              <h3 className="mt-6 text-2xl font-black text-primary-deep">{s.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Programs ---------- */

function ProgramTiers({ onOpenDemo }: { onOpenDemo: () => void }) {
  const { t } = useLanguage();
  const tiers = [
    {
      badge: t.programs.tier1.badge,
      title: t.programs.tier1.title,
      price: t.programs.tier1.price,
      icon: UserRound,
      accent: "premium" as const,
      features: t.programs.tier1.features,
      isPremium: true,
    },
    {
      badge: t.programs.tier2.badge,
      title: t.programs.tier2.title,
      price: t.programs.tier2.price,
      icon: Users,
      accent: "yellow" as const,
      features: t.programs.tier2.features,
      isPremium: false,
    },
    {
      badge: t.programs.tier3.badge,
      title: t.programs.tier3.title,
      price: t.programs.tier3.price,
      icon: PlayCircle,
      accent: "primary" as const,
      features: t.programs.tier3.features,
      isPremium: false,
    },
    {
      badge: t.programs.tier4.badge,
      title: t.programs.tier4.title,
      price: t.programs.tier4.price,
      icon: Building,
      accent: "primary" as const,
      features: t.programs.tier4.features,
      isPremium: false,
    },
  ];
  return (
    <section id="programs" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.programs.title}
          subtitle={t.programs.subtitle}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-4 md:grid-cols-2">
          {tiers.map((tItem) => {
            const isYellow = tItem.accent === "yellow";
            const isPremium = tItem.isPremium;
            return (
              <div
                key={tItem.title}
                className={`relative overflow-hidden rounded-3xl border p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift ${
                  isPremium
                    ? "border-[#FFC93C] bg-gradient-to-br from-[#122A5E] to-[#1E40AF] shadow-2xl transform lg:-translate-y-4 ring-4 ring-[#FFC93C]/30"
                    : isYellow
                    ? "border-accent/40 bg-accent-soft"
                    : "border-border bg-white"
                  }`}
              >
                {isPremium && (
                  <div className="absolute top-0 right-0 rounded-bl-3xl bg-[#FFC93C] px-4 py-2 font-black text-[#122A5E] text-xs uppercase tracking-widest shadow-md">
                    {t.programs.premiumBadge}
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${
                      isPremium ? "bg-[#FFC93C] text-[#122A5E]" :
                      isYellow ? "bg-accent text-primary-deep" : "bg-primary text-white"
                      }`}
                  >
                    <tItem.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                      isPremium
                      ? "bg-white/10 text-white border border-white/20 mt-8"
                      : isYellow
                      ? "bg-white text-primary-deep mt-1"
                      : "bg-primary-soft text-primary-deep mt-1"
                      }`}
                  >
                    {tItem.badge}
                  </span>
                </div>

                <h3 className={`mt-6 text-2xl font-black ${isPremium ? "text-white" : "text-primary-deep"} sm:text-3xl`}>
                  {tItem.title}
                </h3>
                <p className={`mt-2 text-base font-bold ${isPremium ? "text-[#FFC93C]" : "text-primary/70"}`}>{tItem.price}</p>

                <ul className="mt-6 space-y-3">
                  {tItem.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          isPremium ? "bg-[#FFC93C] text-[#122A5E]" :
                          isYellow ? "bg-primary text-white" : "bg-accent text-primary-deep"
                          }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={`text-sm ${isPremium ? "text-white/90" : "text-muted-foreground"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {isPremium ? (
                    <button onClick={onOpenDemo} className={`w-full inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold transition-all hover:-translate-y-0.5 bg-[#FFC93C] text-[#122A5E] hover:bg-yellow-400 shadow-yellow ring-4 ring-[#FFC93C]/20`}>
                      {t.programs.bookDemo} <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <Link to="/login" className={`w-full inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold transition-all hover:-translate-y-0.5 ${isYellow ? "bg-primary text-white shadow-soft" : "border-2 border-primary/20 bg-transparent text-primary-deep hover:border-primary/40 hover:bg-primary-soft"}`}>
                      {t.programs.getStarted} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Subjects grid ---------- */

function SubjectsGrid() {
  const { t } = useLanguage();
  const [level, setLevel] = useState<"junior" | "senior">("junior");
  const junior = [
    { icon: Calculator, label: t.subjects.junior[0] },
    { icon: BookOpen, label: t.subjects.junior[1] },
    { icon: Palette, label: t.subjects.junior[2] },
    { icon: FlaskConical, label: t.subjects.junior[3] },
    { icon: Globe2, label: t.subjects.junior[4] },
    { icon: Music, label: t.subjects.junior[5] },
    { icon: Code2, label: t.subjects.junior[6] },
    { icon: Mic, label: t.subjects.junior[7] },
  ];
  const senior = [
    { icon: Calculator, label: t.subjects.senior[0] },
    { icon: FlaskConical, label: t.subjects.senior[1] },
    { icon: Code2, label: t.subjects.senior[2] },
    { icon: Globe2, label: t.subjects.senior[3] },
    { icon: Stethoscope, label: t.subjects.senior[4] },
    { icon: Microscope, label: t.subjects.senior[5] },
    { icon: Palette, label: t.subjects.senior[6] },
    { icon: Bot, label: t.subjects.senior[7] },
  ];
  const subjects = level === "junior" ? junior : senior;

  return (
    <section className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.subjects.title}
        />

        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-2xl border border-border bg-white p-1.5 shadow-soft">
            {(["junior", "senior"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`h-11 rounded-xl px-6 text-sm font-bold transition-all ${level === l
                  ? "bg-primary text-white shadow-soft"
                  : "text-primary-deep hover:bg-primary-soft"
                  }`}
              >
                {l === "junior" ? t.subjects.juniorTab : t.subjects.seniorTab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {subjects.map((s) => (
            <div
              key={s.label}
              className="group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift"
            >
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-accent-soft text-primary transition-colors group-hover:bg-accent">
                <s.icon className="h-8 w-8" strokeWidth={2} />
              </div>
              <span className="text-center text-base font-bold text-primary-deep">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

function Testimonials() {
  const { t } = useLanguage();
  const items = [
    {
      quote: t.testimonials.quotes[0].q,
      name: t.testimonials.quotes[0].name,
      role: t.testimonials.quotes[0].role,
      photo: testimonial1,
      rating: 5,
    },
    {
      quote: t.testimonials.quotes[1].q,
      name: t.testimonials.quotes[1].name,
      role: t.testimonials.quotes[1].role,
      photo: testimonial2,
      rating: 5,
    },
    {
      quote: t.testimonials.quotes[2].q,
      name: t.testimonials.quotes[2].name,
      role: t.testimonials.quotes[2].role,
      photo: testimonial3,
      rating: 5,
    },
    {
      quote: t.testimonials.quotes[3].q,
      name: t.testimonials.quotes[3].name,
      role: t.testimonials.quotes[3].role,
      photo: testimonial1,
      rating: 5,
    },
  ];
  const [i, setI] = useState(0);
  const prev = () => setI((v) => (v - 1 + items.length) % items.length);
  const next = () => setI((v) => (v + 1) % items.length);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.testimonials.title}
        />

        <div className="mt-14 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${i * 100}%)` }}
          >
            {items.map((t, idx) => (
              <div key={idx} className="w-full shrink-0 px-2 sm:px-4">
                <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-white p-8 shadow-lift sm:p-12">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, k) => (
                      <Star key={k} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-6 text-2xl font-bold leading-snug text-primary-deep sm:text-3xl">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      src={t.photo}
                      alt={t.name}
                      loading="lazy"
                      width={512}
                      height={512}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-bold text-primary-deep">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous"
            className="grid h-12 w-12 place-items-center rounded-full border border-border bg-white text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-soft"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Go to slide ${k + 1}`}
                className={`h-2.5 rounded-full transition-all ${i === k ? "w-8 bg-primary" : "w-2.5 bg-primary/20"
                  }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next"
            className="grid h-12 w-12 place-items-center rounded-full border border-border bg-white text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-soft"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Results ---------- */

function Results() {
  const { t } = useLanguage();
  const shots = [
    { src: result1, label: t.results.labels[0], tag: t.results.tags[0] },
    { src: result2, label: t.results.labels[1], tag: t.results.tags[1] },
    { src: result3, label: t.results.labels[2], tag: t.results.tags[2] },
    { src: result4, label: t.results.labels[3], tag: t.results.tags[3] },
  ];
  return (
    <section className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title={t.results.title}
          subtitle={t.results.subtitle}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shots.map((s, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-3xl shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift ${idx === 0 ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""
                }`}
            >
              <img
                src={s.src}
                alt={s.label}
                loading="lazy"
                width={800}
                height={800}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-deep/80 to-transparent p-5">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-deep">
                  {s.tag}
                </span>
                <div className="mt-2 text-lg font-bold text-white">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

function FAQ() {
  const { t } = useLanguage();
  const faqs = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
    { q: t.faq.q6, a: t.faq.a6 },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader title={t.faq.title} />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border transition-all ${isOpen
                  ? "border-primary/30 bg-primary-soft/40 shadow-soft"
                  : "border-border bg-white"
                  }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-primary-deep">{f.q}</span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all ${isOpen ? "rotate-180 bg-primary text-white" : "bg-primary-soft text-primary"
                      }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-base leading-relaxed text-muted-foreground">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer CTA ---------- */

function FooterCta({ onOpenDemo }: { onOpenDemo: () => void }) {
  const { t } = useLanguage();
  return (
    <section id="contact" className="bg-white pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-10 shadow-lift sm:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
                {t.footerCta.title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/80">
                {t.footerCta.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton size="lg" onClick={onOpenDemo}>
                  {t.footerCta.btn} <ArrowRight className="h-5 w-5" />
                </PrimaryButton>
                <button className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20">
                  {t.footerCta.btn2}
                </button>
              </div>
            </div>
            <div className="hidden justify-self-end lg:block">
              <div className="grid h-56 w-56 place-items-center rounded-[2rem] bg-accent shadow-yellow">
                <div className="text-center">
                  <div className="text-6xl font-black text-primary-deep">{t.footerCta.stat}</div>
                  <div className="mt-1 text-sm font-bold uppercase tracking-widest text-primary-deep/80">
                    {t.footerCta.statText}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg font-black text-white">
                i2i
              </span>
              <span className="text-xl font-black text-primary-deep">i2i Online</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {t.footer.desc}
            </p>
          </div>
          <div>
            <div className="text-sm font-black uppercase tracking-widest text-primary-deep">
              {t.footer.explore}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a className="hover:text-primary" href="#programs">{t.header.programs}</a></li>
              <li><a className="hover:text-primary" href="#how">{t.hero.howItWorks}</a></li>
              <li><a className="hover:text-primary" href="#faq">{t.header.faq}</a></li>
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <div className="text-sm font-black uppercase tracking-widest text-primary-deep">
                {t.footer.contact}
              </div>
              <a
                href="https://share.google/sLwiMGFbBFTnwAUAk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors text-primary-deep font-medium bg-primary-soft/50 px-2.5 py-1 rounded-full text-xs"
                title="Open in Google Maps"
              >
                <MapPin className="h-3 w-3" />
                <span>{t.footer.view}</span>
              </a>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>hello@i2ionline.com</li>
              <li>+91 90000 00000</li>
            </ul>
            <div className="mt-5 h-32 w-full max-w-[280px] overflow-hidden rounded-2xl border-2 border-primary/10 bg-primary-soft/30 shadow-soft relative group">
              <iframe
                src="https://maps.google.com/maps?q=i2i%20ACADEMY%20Tirupur&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105 pointer-events-none"
              />
              <a
                href="https://share.google/sLwiMGFbBFTnwAUAk"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10"
                aria-label="Open location in Google Maps"
              />
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} {t.footer.madeWithCare}</div>
          <div className="flex gap-6 items-center">
            <a href="#" className="hover:text-primary">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Sticky demo widget ---------- */

function StickyDemo({ onOpenDemo }: { onOpenDemo: () => void }) {
  const [open, setOpen] = useState(true);
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-accent text-primary-deep shadow-yellow"
        aria-label="Open demo widget"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }
  return (
    <div className="fixed bottom-5 right-5 z-30 max-w-[calc(100vw-2.5rem)]">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-white p-3 pr-4 shadow-lift">
        <button
          onClick={() => setOpen(false)}
          className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border border-border bg-white text-primary-deep shadow-soft"
          aria-label="Close"
        >
          <X className="h-3 w-3" />
        </button>
        <div className="relative">
          <img
            src={mentorAvatar}
            alt="Your mentor"
            width={512}
            height={512}
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover"
          />
          <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full border-2 border-white bg-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-deep" />
          </span>
        </div>
        <div className="hidden sm:block">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-accent text-accent" />
            ))}
            <span className="ml-1 text-xs font-bold text-primary-deep">5.0</span>
          </div>
          <div className="text-xs text-muted-foreground">Chat with a mentor</div>
        </div>
        <button onClick={onOpenDemo} className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-primary-deep shadow-yellow transition-all hover:-translate-y-0.5">
          Book demo
        </button>
      </div>
    </div>
  );
}

/* ---------- Booking Modal ---------- */

function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [phone, setPhone] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [email, setEmail] = useState("");

  const isNameValid = name.trim() !== "";
  const isParentPhoneValid = parentPhone.length === 10;
  const isPhoneValid = phone === "" || phone.length === 10;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isComplete = isNameValid && studentClass !== "" && isParentPhoneValid && isEmailValid && isPhoneValid;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-deep/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-lift animate-in zoom-in-95 duration-200 relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-primary-deep">Book a free demo</h2>
          <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-primary-soft transition-colors text-primary-deep">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Student Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                const val = e.target.value.replace(/[^A-Za-z\s]/g, "");
                setName(val);
              }}
              placeholder="Enter student's name"
              className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Class</label>
            <div className="relative">
              <select
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full appearance-none rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="" disabled>Select a class</option>
                {[...Array(10)].map((_, i) => (
                  <option key={i + 3} value={i + 3}>Class {i + 3}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Phone Number (Optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                if (val.length <= 10) setPhone(val);
              }}
              placeholder="Enter 10-digit phone number"
              className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Parent Phone Number</label>
            <input
              type="tel"
              value={parentPhone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                if (val.length <= 10) setParentPhone(val);
              }}
              placeholder="Enter 10-digit parent's phone number"
              className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Parent Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@example.com"
              className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="pt-4">
            <button
              disabled={!isComplete}
              onClick={() => {
                onClose();
                navigate({ to: "/book-demo" as any });
              }}
              className="w-full inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-6 text-sm font-bold text-primary-deep shadow-yellow transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none"
            >
              Schedule my Demo Class
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
