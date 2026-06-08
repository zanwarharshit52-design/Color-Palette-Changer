import { AboutSection } from "@/components/AboutSection";
import { AcademicRoadmap } from "@/components/AcademicRoadmap";
import { FacultyCarousel } from "@/components/FacultyCarousel";
import { Layout } from "@/components/Layout";
import { PlacementsSection } from "@/components/PlacementsSection";
import { ProgramTabs } from "@/components/ProgramTabs";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ChevronRight as CrumbChevron, GraduationCap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const GOLD = "#B8860B";
const RED = "#741513";
const COBALT = "#741513";
const DARK = "#101D6B";

const DMS_BREADCRUMBS = [
  { label: "Home", to: "/" },
  { label: "Academics", to: null },
  { label: "Schools", to: null },
  { label: "Multidisciplinary Sciences", to: null },
  { label: "Management Studies", to: null },
];

const QUICK_NAV = [
  { label: "About Us", anchor: "about" },
  { label: "Program Structure", anchor: "program-structure" },
  { label: "Faculty", anchor: "faculty" },
  { label: "Our Programs", anchor: "programs" },
  { label: "Placements", anchor: "placements" },
];

/* ─── Hero Slides ─────────────────────────────────────────────────── */
interface DmsSlide { image: string; fallbackGradient: string; subtitle: string; }
const DMS_SLIDES: DmsSlide[] = [
  {
    image: "/assets/dms-mba-journey.jpg",
    fallbackGradient: "linear-gradient(135deg, #741513 0%, #4B5563 100%)",
    subtitle: "Your MBA journey at COEP — from foundational management concepts to transformative leadership.",
  },
  {
    image: "/assets/coep-campus-hd.jpg",
    fallbackGradient: "linear-gradient(135deg, #101D6B 0%, #741513 100%)",
    subtitle: "A premier MBA program with deep industry connections and a 95%+ placement record.",
  },
  {
    image: "/assets/generated/dms-hero-bg.dim_1600x900.jpg",
    fallbackGradient: "linear-gradient(135deg, #741513 0%, #741513 100%)",
    subtitle: "Join a community of innovators, thinkers, and leaders — rooted in 172 years of excellence.",
  },
];

/* ─── DMS Hero Slider ─────────────────────────────────────────────── */
function DmsHeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = DMS_SLIDES.length;

  const goTo = (idx: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 700);
  };
  const prev = () => { if (timerRef.current) clearInterval(timerRef.current); goTo((current - 1 + total) % total); };
  const next = () => { if (timerRef.current) clearInterval(timerRef.current); goTo((current + 1) % total); };

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % total), 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [total]);

  const slide = DMS_SLIDES[current];

  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: "560px", height: "75vh", maxHeight: 700 }}
      data-testid="dms-hero-slider"
    >
      {/* Background images cross-fade */}
      {DMS_SLIDES.map((s, i) => (
        <div key={s.image} className="absolute inset-0"
          style={{ opacity: i === current ? 1 : 0, transition: "opacity 1s ease", zIndex: 0 }}
        >
          <img src={s.image} alt=""
            className="w-full h-full"
            style={{
              objectFit: s.image.includes("dms-mba-journey") ? "contain" : "cover",
              objectPosition: "center",
              background: s.image.includes("dms-mba-journey") ? '#101D6B' : undefined,
              filter: "contrast(1.08) saturate(1.05) brightness(1.02)",
              imageRendering: "auto",
            }}
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              el.style.display = "none";
              const parent = el.parentElement;
              if (parent) parent.style.background = s.fallbackGradient;
            }}
          />
        </div>
      ))}

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.62) 100%)", zIndex: 1 }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.22) 50%, transparent 100%)", zIndex: 2 }} />

      {/* Gold shimmer top-right */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-15 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${GOLD} 0%, transparent 65%)`, filter: "blur(40px)", zIndex: 3 }} />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end pb-16 container px-4 md:px-8" style={{ zIndex: 10 }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs mb-5 text-white/55">
          {DMS_BREADCRUMBS.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-1">
              {i > 0 && <CrumbChevron className="w-3 h-3 flex-shrink-0" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white transition-colors">{crumb.label}</Link>
              ) : (
                <span className={i === DMS_BREADCRUMBS.length - 1 ? "text-white/85" : ""}>{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Icon + school label */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(6px)" }}>
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <p className="typo-section-label" style={{ color: "rgba(255,255,255,0.70)" }}>
            School of Multidisciplinary Sciences, Humanities &amp; Management
          </p>
        </div>

        {/* Headline */}
        <h1 className="font-cinzel text-white max-w-3xl mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, textShadow: "0 2px 20px rgba(0,0,0,0.7)", opacity: animating ? 0 : 1, transform: animating ? "translateY(12px)" : "translateY(0)", transition: "opacity 0.6s ease, transform 0.6s ease" }}
        >
          Department of{" "}
          <span style={{ color: GOLD }}>Management Studies</span>
        </h1>

        {/* Gold accent line */}
        <div style={{ width: animating ? 0 : 64, height: 3, background: GOLD, marginBottom: "1rem", transition: "width 0.6s ease 0.2s" }} />

        {/* Subtitle */}
        <p className="font-source text-white/75 max-w-xl mb-7" style={{ fontSize: "1rem", lineHeight: 1.65, opacity: animating ? 0 : 1, transition: "opacity 0.5s ease 0.25s" }}>
          {slide.subtitle}
        </p>

        {/* CTA + Nav pills */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })}
            className="typo-btn px-6 py-2.5 rounded-full transition-all duration-200"
            style={{ background: GOLD, color: '#101D6B' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#b8960c"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = GOLD; }}
          >
            Explore Programs
          </button>
          {QUICK_NAV.slice(0, 4).map((item) => (
            <button
              key={item.anchor}
              type="button"
              onClick={() => document.getElementById(item.anchor)?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2 rounded-full border typo-nav text-white/80 transition-all duration-200"
              style={{ borderColor: "rgba(255,255,255,0.3)", backdropFilter: "blur(4px)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.8)"; }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button type="button" onClick={prev} aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ zIndex: 20, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${RED}dd`; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.4)"; }}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button type="button" onClick={next} aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ zIndex: 20, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${RED}dd`; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.4)"; }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 right-6 flex items-center gap-2" style={{ zIndex: 20 }}>
        {DMS_SLIDES.map((_, i) => (
          <button key={`dms-dot-${i}`} type="button" aria-label={`Slide ${i + 1}`}
            onClick={() => { if (timerRef.current) clearInterval(timerRef.current); goTo(i); }}
            style={{ width: i === current ? 24 : 7, height: 7, borderRadius: 4, background: i === current ? GOLD : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", transition: "width 0.35s ease, background 0.35s ease", padding: 0 }}
          />
        ))}
      </div>
    </section>
  );
}

/* ─── Sticky Mini Nav ─────────────────────────────────────────────── */
function DmsMiniNav() {
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setVisible(currentY < lastScrollY.current || currentY < 100);
      lastScrollY.current = currentY;
      for (const item of [...QUICK_NAV].reverse()) {
        const el = document.getElementById(item.anchor);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 120) { setActiveSection(item.anchor); break; }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="sticky top-0 z-30 w-full shadow-sm"
          style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)", borderBottom: `2px solid ${GOLD}` }}
        >
          <div className="container px-4 md:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
              {QUICK_NAV.map((item) => {
                const isActive = activeSection === item.anchor;
                return (
                  <button
                    key={item.anchor}
                    type="button"
                    onClick={() => document.getElementById(item.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold font-inter whitespace-nowrap transition-all duration-200 flex-shrink-0"
                    style={{
                      background: isActive ? RED : "transparent",
                      color: isActive ? "white" : DARK,
                      border: isActive ? "none" : `1px solid rgba(0,0,0,0.15)`,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Wave divider ────────────────────────────────────────────────── */
function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className="w-full overflow-hidden" style={{ height: "60px", transform: flip ? "scaleY(-1)" : "none" }}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="rgba(116,21,19,0.05)" />
      </svg>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────── */
export function DMSPage() {
  return (
    <Layout>
      <DmsHeroSlider />
      <DmsMiniNav />
      <WaveDivider />
      <AboutSection />
      <WaveDivider flip />
      <AcademicRoadmap />
      <WaveDivider />
      <FacultyCarousel />
      <WaveDivider flip />
      <PlacementsSection />
      <WaveDivider />
      <ProgramTabs />
    </Layout>
  );
}
