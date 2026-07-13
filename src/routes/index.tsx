import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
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
} from "lucide-react";
import heroVideo from "@/assets/hero-bg.mp4";
import mentorAvatar from "@/assets/mentor-avatar.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import result1 from "@/assets/result-1.jpg";
import result2 from "@/assets/result-2.jpg";
import result3 from "@/assets/result-3.jpg";
import result4 from "@/assets/result-4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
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
  const nav = [
    { label: "Home", href: "#top" },
    { label: "Programs", href: "#programs" },
    { label: "About", href: "#how" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border/60 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a 
          href="#top" 
          className="flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-soft">
            i2i
          </span>
          <span className="text-xl font-black tracking-tight text-primary-deep">
            i2i <span className="text-accent-foreground/70">Online</span>
          </span>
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
          <Link
            to="/login"
            className="inline-flex h-12 items-center justify-center rounded-2xl border-2 border-primary/20 bg-transparent px-6 text-sm font-bold text-primary-deep transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
          >
            Login / Sign Up
          </Link>
          <PrimaryButton onClick={onOpenDemo}>Book a free demo</PrimaryButton>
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
              Login / Sign Up
            </Link>
            <PrimaryButton className="mt-2 w-full" onClick={onOpenDemo}>Book a free demo</PrimaryButton>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero({ onOpenDemo }: { onOpenDemo: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/70 via-primary-deep/55 to-primary-deep/80" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:py-32">
        <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Learn{" "}
          <span className="relative inline-block">
            <span className="relative z-10">1-on-1</span>
            <span className="absolute inset-x-0 bottom-1 h-3 -z-0 bg-accent/80" />
          </span>{" "}
          or in a small batch of 10.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
          Real mentors. Real results. Personal learning plans that help kids
          fall in love with what they're learning.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <PrimaryButton size="lg" onClick={onOpenDemo} className="w-full sm:w-64 shrink-0 px-4 text-lg">
            Book a free demo <ArrowRight className="h-6 w-6 shrink-0" />
          </PrimaryButton>
          <GhostButton 
            className="w-full sm:w-64 !h-14 !text-lg shrink-0 px-4"
            onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See how it works
          </GhostButton>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <div className="flex h-24 w-full sm:w-[320px] items-center justify-center gap-5 rounded-3xl bg-white/90 px-6 shadow-soft">
            <div className="flex shrink-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-accent text-accent" />
              ))}
            </div>
            <div className="text-left">
              <div className="text-lg font-black text-primary-deep whitespace-nowrap">4.9 / 5</div>
              <div className="text-sm font-medium text-muted-foreground whitespace-nowrap">2,400+ reviews</div>
            </div>
          </div>

          <div className="flex h-24 w-full sm:w-[320px] items-center justify-center gap-8 rounded-3xl bg-white/90 px-6 text-center shadow-soft">
            <Stat number="500+" label="mentored" />
            <div className="h-12 w-px bg-border shrink-0" />
            <Stat number="98%" label="satisfaction" />
          </div>
        </div>
      </div>
    </section>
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
  const logos = [
    "Sunrise School",
    "Bright Academy",
    "The Learning Tree",
    "Northwood Prep",
    "Little Einsteins",
    "Green Valley",
    "Riverside Kids",
    "Kidsworld",
  ];
  const row = [...logos, ...logos];
  return (
    <section className="border-y border-border bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Trusted by families and schools across the country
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
  const features = [
    {
      icon: UserRound,
      title: "Experienced mentors with industry experience",
      desc: "Learn from top-tier professionals who bring real-world knowledge to every session."
    },
    {
      icon: Calendar,
      title: "Continuous student progress updation to parents",
      desc: "Stay informed with regular progress reports and direct communication with mentors."
    },
    {
      icon: IndianRupee,
      title: "Valuable and budget-friendly course cost",
      desc: "Get premium mentoring at a fraction of the cost compared to other course offering websites."
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="Why choose us"
          subtitle="Discover what makes i2i Online the best choice for your child's learning journey."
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
  const steps = [
    {
      icon: BookOpen,
      title: "Choose your track",
      desc: "Pick a subject or skill your child loves — from math to art.",
    },
    {
      icon: UserRound,
      title: "Get matched with a mentor",
      desc: "We hand-pick the perfect mentor for your child's age and pace.",
    },
    {
      icon: Calendar,
      title: "Join 1:1 or batch sessions",
      desc: "Learn live from home, at a time that works for your family.",
    },
  ];
  return (
    <section id="how" className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="Getting started is simple"
          subtitle="Three easy steps to your child's first mentoring session."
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
  const tiers = [
    {
      badge: "Most personal",
      title: "1:1 Mentoring",
      price: "Premium",
      icon: UserRound,
      accent: "primary" as const,
      features: [
        "Just your child and their mentor",
        "Fully personal learning plan",
        "Flexible schedule, any time zone",
        "Weekly progress reports for parents",
        "Direct chat with your mentor",
      ],
    },
    {
      badge: "Most popular",
      title: "Batch of 10",
      price: "Collaborative",
      icon: Users,
      accent: "yellow" as const,
      features: [
        "Small group of 10 students",
        "Learn and make friends together",
        "Fixed weekly schedule",
        "Fun team challenges & projects",
        "Great value for families",
      ],
    },
  ];
  return (
    <section id="programs" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="Pick the way your child likes to learn"
          subtitle="Two simple programs. Both taught by real, hand-picked mentors."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {tiers.map((t) => {
            const isYellow = t.accent === "yellow";
            return (
              <div
                key={t.title}
                className={`relative overflow-hidden rounded-3xl border p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift sm:p-10 ${isYellow
                  ? "border-accent/40 bg-accent-soft"
                  : "border-border bg-white"
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`grid h-14 w-14 place-items-center rounded-2xl ${isYellow ? "bg-accent text-primary-deep" : "bg-primary text-white"
                      }`}
                  >
                    <t.icon className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${isYellow
                      ? "bg-white text-primary-deep"
                      : "bg-primary-soft text-primary-deep"
                      }`}
                  >
                    {t.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-black text-primary-deep sm:text-4xl">
                  {t.title}
                </h3>
                <p className="mt-2 text-base font-bold text-primary/70">{t.price}</p>

                <ul className="mt-6 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${isYellow ? "bg-primary text-white" : "bg-accent text-primary-deep"
                          }`}
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <span className="text-base text-primary-deep">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <PrimaryButton size="lg" className="w-full sm:w-auto" onClick={onOpenDemo}>
                    Get started <ArrowRight className="h-5 w-5" />
                  </PrimaryButton>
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
  const [level, setLevel] = useState<"junior" | "senior">("junior");
  const junior = [
    { icon: Calculator, label: "Fun Math" },
    { icon: BookOpen, label: "Reading" },
    { icon: Palette, label: "Art & Craft" },
    { icon: FlaskConical, label: "Little Science" },
    { icon: Globe2, label: "English" },
    { icon: Music, label: "Music" },
    { icon: Code2, label: "Kids Coding" },
    { icon: Mic, label: "Public Speaking" },
  ];
  const senior = [
    { icon: Calculator, label: "JEE Mains & Advanced" },
    { icon: FlaskConical, label: "Physics & Chem" },
    { icon: Code2, label: "Python & Web" },
    { icon: Globe2, label: "Foreign Languages" },
    { icon: Stethoscope, label: "NEET" },
    { icon: Microscope, label: "STEM Classes" },
    { icon: Palette, label: "Product Designing" },
    { icon: Bot, label: "AI & Robotics" },
  ];
  const subjects = level === "junior" ? junior : senior;

  return (
    <section className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="Learn anything your child is curious about"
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
                {l === "junior" ? "Junior (6–11)" : "Senior (12–16)"}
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
  const items = [
    {
      quote:
        "My daughter went from dreading math to asking for extra sessions. The mentor makes it feel like play.",
      name: "Anita R.",
      role: "Parent of Meera, age 9",
      photo: testimonial1,
      rating: 5,
    },
    {
      quote:
        "I built my first game with my mentor. He explains things until I really get it.",
      name: "Arjun, age 12",
      role: "Coding student",
      photo: testimonial2,
      rating: 5,
    },
    {
      quote:
        "The small batch feels like a warm classroom. My son actually looks forward to Mondays.",
      name: "Rahul S.",
      role: "Parent of Kabir, age 8",
      photo: testimonial3,
      rating: 5,
    },
    {
      quote:
        "Real mentors, not scripts. The progress reports every week are so helpful.",
      name: "Sneha M.",
      role: "Parent of Aarav, age 10",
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
          title="Kind words from parents and students"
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
  const shots = [
    { src: result1, label: "Aarav's robot", tag: "Science" },
    { src: result2, label: "Math medal", tag: "Math" },
    { src: result3, label: "First painting", tag: "Art" },
    { src: result4, label: "Team coding", tag: "Coding" },
  ];
  return (
    <section className="bg-primary-soft/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          title="Look what our students have made"
          subtitle="Projects, medals, and moments — from real i2i Online kids."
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
  const faqs = [
    {
      q: "How long is each session?",
      a: "Every session is 45 minutes long, once or twice a week — you choose what works for your family.",
    },
    {
      q: "What if my child misses a class?",
      a: "No worries. We record every session and you can also reschedule 1:1 classes any time.",
    },
    {
      q: "How big are the batches?",
      a: "Batches are always a maximum of 10 students — small enough that every child gets attention.",
    },
    {
      q: "Will my child get a certificate?",
      a: "Yes! Students receive a certificate after finishing each program, along with a portfolio of their work.",
    },
    {
      q: "How much does it cost?",
      a: "The free demo shows you everything. After that, plans start affordably and you can cancel any time.",
    },
    {
      q: "Do you teach my child's grade?",
      a: "We mentor students aged 6–16, from Grade 1 all the way to Grade 10.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader title="Questions parents ask us" />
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
  return (
    <section id="contact" className="bg-white pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-10 shadow-lift sm:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
                Ready to see the magic? Book a free demo.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/80">
                45 minutes with a real mentor. No card needed. Just fun learning.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton size="lg" onClick={onOpenDemo}>
                  Book a free demo <ArrowRight className="h-5 w-5" />
                </PrimaryButton>
                <button className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-8 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20">
                  Talk to us
                </button>
              </div>
            </div>
            <div className="hidden justify-self-end lg:block">
              <div className="grid h-56 w-56 place-items-center rounded-[2rem] bg-accent shadow-yellow">
                <div className="text-center">
                  <div className="text-6xl font-black text-primary-deep">45</div>
                  <div className="mt-1 text-sm font-bold uppercase tracking-widest text-primary-deep/80">
                    minute demo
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
              1:1 and small-batch mentoring for school students. Real mentors,
              personal learning, happy kids.
            </p>
          </div>
          <div>
            <div className="text-sm font-black uppercase tracking-widest text-primary-deep">
              Explore
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a className="hover:text-primary" href="#programs">Programs</a></li>
              <li><a className="hover:text-primary" href="#how">How it works</a></li>
              <li><a className="hover:text-primary" href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-black uppercase tracking-widest text-primary-deep">
              Contact
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>hello@i2ionline.com</li>
              <li>+91 90000 00000</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} i2i Online. Made with care.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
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
  const [email, setEmail] = useState("");

  const isComplete = name.trim() !== "" && studentClass !== "" && phone.trim() !== "" && email.trim() !== "";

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
              onChange={(e) => setName(e.target.value)}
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
                  <option key={i+3} value={i+3}>Class {i+3}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-primary-deep mb-1.5">Phone Number</label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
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
