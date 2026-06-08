import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  getCampusImageFallback,
  getCampusImageUrl,
  getEventImageFallback,
  getEventImageUrl,
  getResearchImageFallback,
  getResearchImageUrl,
} from "@/utils/generatedImages";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Brand palette — Blue 60% · Red 30% · Gold 10% ─────────────────── */
const GOLD = "#B8860B";
const RED = "#741513";
const NAVY = "#101D6B";
const BLUE_BRIGHT = "#1A2FC9";
const DARK = NAVY; /* deep blue for headings & dark backgrounds */

/* ─── Scroll-reveal hook ─────────────────────────────────────────────── */
function useScrollReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Data ──────────────────────────────────────────────────────────── */
const ANNOUNCEMENTS = [
  "Admissions 2024-25 Open for B.Tech, M.Tech, MBA and PhD Programs — Apply Now!",
  "COEP Tech ranked in NIRF Top 100 Engineering Colleges across India",
  "Research Innovation Hub: New Incubation Center inaugurated at Bhau Institute",
  "International Collaborations: MOUs signed with 15+ global universities",
  "Placements 2024: 95%+ placement rate with ₹87 LPA highest package",
  "ZEST 2024 — Annual Technical Festival Registration Now Open",
  "Dr. Sunil Bhirud appointed Vice Chancellor of COEP Technological University",
  "M.Tech in Automotive Systems for Working Professionals — 3rd batch commencing August 2026",
  "98th Edition of Regatta: Live Streaming available — March 22, 2026",
  "Two-Day Workshop: Fundamentals of Statistics & Machine Learning for Researchers",
];

interface EventItem {
  title: string; date: string; description: string; category: string; gradient: string;
}
const EVENTS: EventItem[] = [
  { title: "ZEST '26 — Annual Technical Festival", date: "Jan 23–25, 2026", description: "COEP Tech's flagship technical extravaganza featuring robotics, hackathons, and innovation challenges drawing participants from 200+ colleges.", category: "Festival", gradient: "linear-gradient(135deg, #741513 0%, #101D6B 100%)" },
  { title: "98th Regatta Rowing Championships", date: "March 22, 2026", description: "Witness the spectacular 98th edition of COEP's legendary Regatta on the Mula river — Asia's oldest collegiate rowing event.", category: "Sports", gradient: "linear-gradient(135deg, #101D6B 0%, #1A2FC9 100%)" },
  { title: "Impressions — Cultural Fest", date: "February 14–16, 2026", description: "Annual cultural festival celebrating music, dance, drama and fine arts with performances by renowned national artists.", category: "Culture", gradient: "linear-gradient(135deg, #B8860B 0%, #741513 100%)" },
  { title: "Industry Connect Summit 2026", date: "April 10, 2026", description: "Annual conclave bringing industry leaders and COEP faculty together for panel discussions on emerging technology trends.", category: "Academic", gradient: "linear-gradient(135deg, #1A2FC9 0%, #741513 100%)" },
  { title: "Research Paper Presentation Day", date: "March 28, 2026", description: "Showcase your research to faculty, industry experts, and peers. Best papers win publication support and cash awards.", category: "Research", gradient: "linear-gradient(135deg, #101D6B 0%, #741513 100%)" },
  { title: "VIVEKMALA '26", date: "April 5–6, 2026", description: "From Vision to Victory — inter-college management and entrepreneurship conclave with case competitions and guest speakers.", category: "Management", gradient: "linear-gradient(135deg, #741513 0%, #1A2FC9 100%)" },
];

interface NoticeItem {
  title: string; date: string; description: string; tag: string; gradient: string;
}
const NOTICES: NoticeItem[] = [
  { title: "Examination Schedule 2024–25", date: "Issued: Dec 10, 2025", description: "End semester examinations for all UG and PG programs. Download hall tickets and report to exam halls 30 minutes early.", tag: "Examination", gradient: "linear-gradient(135deg, #741513 0%, #101D6B 100%)" },
  { title: "Scholarship Application Deadline", date: "Last date: Jan 15, 2026", description: "Applications open for Government of Maharashtra merit and means-based scholarships. Submit required documents to the scholarship office.", tag: "Scholarship", gradient: "linear-gradient(135deg, #B8860B 0%, #741513 100%)" },
  { title: "Fee Payment — Last Date Notice", date: "Due: Jan 31, 2026", description: "Semester fee payment deadline for all enrolled students. Late submissions attract a penalty of ₹500 per day. Pay via SBI portal.", tag: "Finance", gradient: "linear-gradient(135deg, #101D6B 0%, #1A2FC9 100%)" },
  { title: "Academic Calendar 2025–26 Released", date: "Published: Nov 1, 2025", description: "The official academic calendar for AY 2025–26 is now available. Review semester dates, holiday list, and examination windows.", tag: "Academic", gradient: "linear-gradient(135deg, #1A2FC9 0%, #741513 100%)" },
  { title: "Holiday List 2024–25", date: "Updated: Jan 2025", description: "List of public holidays and university holidays for the academic year 2024–25 as approved by the Board of Governance.", tag: "General", gradient: "linear-gradient(135deg, #101D6B 0%, #741513 100%)" },
  { title: "PhD Viva-Voce Schedule", date: "February 2026", description: "Open defense schedule for all registered PhD scholars for the February 2026 cycle. Candidates should contact their guides.", tag: "PhD", gradient: "linear-gradient(135deg, #741513 0%, #1A2FC9 100%)" },
];

interface NewsItem { num: number; title: string; date: string; excerpt: string; }
const NEWS_ALL: NewsItem[] = [
  { num: 1, title: "98th Edition of Regatta — Live Streaming", date: "March 22, 2026", excerpt: "Watch the iconic rowing championship live. COEP's Regatta is one of the oldest and largest inter-collegiate rowing events in Asia." },
  { num: 2, title: "VIVEKMALA '26: From Vision to Victory", date: "April 5, 2026", excerpt: "COEP Tech's annual fest brings together the best minds from across the country for two days of competition, creativity, and celebration." },
  { num: 3, title: "CAS Applications — Deadline March 23", date: "March 23, 2026", excerpt: "Students are reminded to submit their CAS applications before the deadline. Contact the Academic Section for assistance." },
  { num: 4, title: "Alumnus Bharat Gite Represents COEP at WEF 2026", date: "February 2026", excerpt: "COEP Tech alumnus and Founder of Taural India Pvt Ltd, Bharat Gite, represented COEP at the World Economic Forum 2026 in Davos." },
  { num: 5, title: "COEP BoG Chairman Honoured with CEPM Fellowship", date: "January 2026", excerpt: "Mr. Vinayak Pai, Chairman of the Board of Governance, was honoured with an Honorary CEPM Fellowship." },
  { num: 6, title: "ZEST '26 — Annual Sports Festival", date: "January 23–25, 2026", excerpt: "COEP Tech proudly presents ZEST '26, celebrating competitive spirit, teamwork, and excellence across multiple sports disciplines." },
  { num: 7, title: "Catalyst for Change: IUPAC Global Women's Breakfast", date: "February 10, 2026", excerpt: "COEP Tech hosted the IUPAC Global Women's Breakfast event, celebrating women in science and engineering." },
  { num: 8, title: "Expert Talk: AI in the Real World", date: "February 2026", excerpt: "Leading industry experts shared insights on practical AI applications in manufacturing, healthcare, and smart infrastructure." },
];

interface StatDef { prefix?: string; suffix?: string; target: number; startNear?: boolean; label: string; description: string; }
const STAT_DEFS: StatDef[] = [
  { target: 1854, startNear: true, label: "Year Established", description: "One of Asia's oldest engineering institutions, founded in 1854" },
  { suffix: "+", target: 15000, label: "Students Enrolled", description: "Vibrant academic community across UG, PG, and doctoral programs" },
  { suffix: "%+", target: 95, label: "Placement Rate", description: "Consistent placement excellence with top global and Indian companies" },
  { suffix: "+", target: 500, label: "Research Publications", description: "Annual research output across engineering, technology, and management" },
  { suffix: "+", target: 50000, label: "Alumni Network", description: "Global alumni shaping industries across 40+ countries worldwide" },
  { prefix: "₹", suffix: "Cr+", target: 200, label: "Research Grants", description: "Government and industry-funded research projects driving innovation" },
  { suffix: "+", target: 312, label: "PhD Scholars", description: "Active doctoral researchers pursuing cutting-edge academic research" },
  { suffix: "+", target: 100, label: "Industry Partners", description: "MoUs with leading corporations driving industry-academia collaboration" },
];

interface ResearchPaper { title: string; authors: string; journal: string; year: number; abstract: string; url: string; }
const RESEARCH_PAPERS: ResearchPaper[] = [
  { title: "Smart Manufacturing using IoT and Machine Learning", authors: "Dr. M. Nandgaonkar et al.", journal: "IEEE Transactions on Industrial Informatics", year: 2023, abstract: "A comprehensive framework integrating IoT sensors with ML models for real-time defect detection and predictive maintenance in precision manufacturing.", url: "https://ieeexplore.ieee.org/" },
  { title: "Augmented Reality in Engineering Education", authors: "Dr. Y. Haribhakta", journal: "Springer Education Sciences", year: 2023, abstract: "Novel AR-based pedagogy for structural engineering courses demonstrating 40% improvement in spatial understanding and concept retention.", url: "https://link.springer.com/" },
  { title: "Sustainable Urban Planning with AI", authors: "Prof. R. Joshi", journal: "Elsevier Cities Journal", year: 2022, abstract: "Multi-objective optimization algorithm for urban land-use planning balancing density, green space, and infrastructure costs in Indian metros.", url: "https://www.sciencedirect.com/" },
  { title: "Blockchain for Supply Chain Transparency", authors: "Dr. A. Kulkarni", journal: "ACM Computing Surveys", year: 2023, abstract: "Decentralized ledger architecture enabling end-to-end traceability in pharmaceutical supply chains, reducing counterfeit risk by 85%.", url: "https://dl.acm.org/" },
  { title: "Deep Learning for Medical Image Analysis", authors: "Dr. S. Meshram", journal: "Nature Machine Intelligence", year: 2022, abstract: "U-Net variant achieving 97.3% accuracy in early-stage tumor detection across multi-modal MRI datasets from tertiary care hospitals.", url: "https://www.nature.com/" },
  { title: "Renewable Energy Optimization", authors: "Dr. P. Kadu", journal: "IEEE Energy Conversion", year: 2023, abstract: "Hybrid solar-wind-storage microgrid control strategy reducing energy cost by 32% while maintaining 99.2% power reliability in rural deployments.", url: "https://ieeexplore.ieee.org/" },
];

const TIMELINE_PREVIEW = [
  { year: "1854", title: "Foundation — Poona Civil Engineering College", description: "Founded by the British under Col. Francis Oliphant as Poona Civil Engineering College, one of the first engineering institutions in Asia.", color: RED, imageUrl: "/assets/generated/timeline-1854-foundation.dim_800x500.jpg" },
  { year: "1911", title: "Renamed — College of Engineering, Pune", description: "Re-designated as the College of Engineering, Pune (COEP), marking a new era of expanded programs and modernized infrastructure.", color: GOLD, imageUrl: "/assets/generated/timeline-1911-rename.dim_800x500.jpg" },
  { year: "1947", title: "Post-Independence Expansion", description: "Following Indian independence, COEP expanded rapidly under the Maharashtra Government, becoming a premier institution for the nation's engineering workforce.", color: GOLD, imageUrl: "/assets/generated/timeline-1947-independence.dim_800x500.jpg" },
  { year: "2022", title: "Elevated to Autonomous University Status", description: "Elevated to COEP Technological University — a Unitary Public University of the Government of Maharashtra, with full academic and administrative autonomy.", color: GOLD, imageUrl: "/assets/generated/timeline-2022-university.dim_800x500.jpg" },
];

const LIFE_IMAGES = [
  { label: "Historic Campus", gradient: "linear-gradient(135deg, #101D6B 20%, #741513 100%)" },
  { label: "Sports & Athletics", gradient: "linear-gradient(135deg, #1A2FC9 0%, #101D6B 100%)" },
  { label: "Cultural Fests", gradient: "linear-gradient(135deg, #741513 0%, #B8860B 100%)" },
  { label: "Research Labs", gradient: "linear-gradient(135deg, #101D6B 0%, #1A2FC9 100%)" },
  { label: "Library", gradient: "linear-gradient(135deg, #1A2FC9 0%, #741513 100%)" },
];

/* ─── Hero slides ────────────────────────────────────────────────────── */
interface HeroSlide {
  image: string;
  fallbackGradient: string;
  quote: string;
  attribution: string;
  tag: string;
}
const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/assets/coep-campus-hd.jpg",
    fallbackGradient: "linear-gradient(135deg, #101D6B 0%, #741513 100%)",
    quote: "Big on Heritage. Bold on Technology.",
    attribution: "COEP Technological University · Since 1854",
    tag: "Since 1854",
  },
  {
    image: "/assets/hero-coep-building.png",
    fallbackGradient: "linear-gradient(135deg, #101D6B 0%, #1A2FC9 100%)",
    quote: "Legacy of Excellence. Future of Innovation.",
    attribution: "Asia's First Engineering College",
    tag: "Heritage",
  },
  {
    image: "/assets/hero-fireworks.png",
    fallbackGradient: "linear-gradient(135deg, #741513 0%, #101D6B 100%)",
    quote: "Shaping Minds. Building Nations.",
    attribution: "COEP Research & Innovation Park",
    tag: "Legacy",
  },
  {
    image: "/assets/engineering-ai-hero.png",
    fallbackGradient: "linear-gradient(135deg, #1A2FC9 0%, #741513 100%)",
    quote: "Empowering Students to Shape the Future with Knowledge & Purpose.",
    attribution: "NIRF Ranked · NAAC Accredited",
    tag: "Excellence",
  },
];

/* ─── Image Hero Slider ──────────────────────────────────────────────── */
function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = HERO_SLIDES.length;

  const goTo = (idx: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 700);
  };
  const prev = () => { if (timerRef.current) clearInterval(timerRef.current); goTo((current - 1 + total) % total); };
  const next = () => { if (timerRef.current) clearInterval(timerRef.current); goTo((current + 1) % total); };

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % total), 5500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [total]);

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden"
      style={{ height: "92vh", minHeight: 540, maxHeight: 800 }}
      data-testid="hero-slider"
    >
      {/* Background Images — cross-fade */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.image}
          className="absolute inset-0"
          style={{
            opacity: i === current ? 1 : 0,
            transition: "opacity 0.9s ease",
            zIndex: 0,
          }}
        >
          <img
            src={s.image}
            alt={s.tag}
            className="w-full h-full object-cover"
            style={{
              imageRendering: "auto",
              filter: "contrast(1.08) saturate(1.05) brightness(1.02)",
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

      {/* Blue-tinted left-to-right gradient (stronger on left where text is) */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(105deg, rgba(16,29,107,0.62) 0%, rgba(0,0,0,0.38) 40%, rgba(0,0,0,0.10) 70%, rgba(0,0,0,0.02) 100%)",
          zIndex: 1,
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.28), transparent)", zIndex: 2 }}
      />

      {/* Quote / Text Content — left side */}
      <div
        className="absolute inset-0 flex items-center"
        style={{ zIndex: 10, padding: "0 max(2rem, 5vw)" }}
      >
        <div style={{ maxWidth: "min(600px, 55vw)" }}>
          {/* Tag pill */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-xs font-bold uppercase tracking-widest"
            style={{
              background: GOLD,
              color: "#101D6B",
              opacity: animating ? 0 : 1,
              transform: animating ? "translateY(8px)" : "translateY(0)",
              transition: "opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#101D6B" }}
            />
            {slide.tag}
          </div>

          {/* Main quote */}
          <h1
            className="font-cinzel text-white leading-tight mb-5"
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              fontWeight: 700,
              textShadow: "0 2px 20px rgba(0,0,0,0.7)",
              opacity: animating ? 0 : 1,
              transform: animating ? "translateX(-20px)" : "translateX(0)",
              transition: "opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s",
            }}
          >
            {slide.quote}
          </h1>

          {/* Gold accent line */}
          <div
            style={{
              width: animating ? 0 : 72,
              height: 3,
              background: GOLD,
              marginBottom: "1.25rem",
              transition: "width 0.6s ease 0.3s",
            }}
          />

          {/* Attribution */}
          <p
            className="font-inter text-sm font-medium tracking-wider uppercase"
            style={{
              color: "rgba(255,255,255,0.75)",
              opacity: animating ? 0 : 1,
              transition: "opacity 0.5s ease 0.35s",
            }}
          >
            {slide.attribution}
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-3 mt-8"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating ? "translateY(12px)" : "translateY(0)",
              transition: "opacity 0.5s ease 0.45s, transform 0.5s ease 0.45s",
            }}
          >
            <a
              href="https://admissions.coeptech.ac.in"
              target="_blank"
              rel="noreferrer"
              className="typo-btn inline-flex items-center h-11 px-7 rounded transition-all duration-200"
              style={{ background: RED, color: "#fff" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#4B5563"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = RED; }}
            >
              Apply Now →
            </a>
            <Link
              to="/about-us/about-university"
              className="typo-btn inline-flex items-center h-11 px-7 rounded transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.4)", backdropFilter: "blur(4px)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.25)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.15)"; }}
            >
              Discover COEP
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ zIndex: 20, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", backdropFilter: "blur(4px)" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `rgba(116,21,19,0.85)`; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.4)"; }}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ zIndex: 20, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", backdropFilter: "blur(4px)" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `rgba(116,21,19,0.85)`; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.4)"; }}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators — bottom center */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2"
        style={{ zIndex: 20 }}
      >
        {HERO_SLIDES.map((_, i) => (
          <button
            key={`dot-${i}`}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => { if (timerRef.current) clearInterval(timerRef.current); goTo(i); }}
            style={{
              width: i === current ? 28 : 8,
              height: 8,
              borderRadius: 4,
              background: i === current ? GOLD : "rgba(255,255,255,0.45)",
              border: "none",
              cursor: "pointer",
              transition: "width 0.35s ease, background 0.35s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div
        className="absolute bottom-6 right-6 font-inter text-xs font-semibold tracking-widest"
        style={{ zIndex: 20, color: "rgba(255,255,255,0.6)" }}
      >
        {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </section>
  );
}

/* ─── News Ticker ─────────────────────────────────────────────────────── */
function NewsTicker() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];
  const tickerRef = useRef<HTMLDivElement>(null);
  return (
    <div
      className="w-full flex items-stretch overflow-hidden"
      style={{ background: DARK, height: 48 }}
    >
      <div
        className="flex-shrink-0 flex items-center gap-2 px-5"
        style={{ background: RED, borderRight: `2px solid ${GOLD}` }}
      >
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: GOLD }} />
        <span className="typo-section-label text-white whitespace-nowrap">ANNOUNCEMENTS</span>
      </div>
      <div
        className="flex-1 overflow-hidden relative flex items-center"
        onMouseEnter={() => { if (tickerRef.current) tickerRef.current.style.animationPlayState = "paused"; }}
        onMouseLeave={() => { if (tickerRef.current) tickerRef.current.style.animationPlayState = "running"; }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-8 z-10 pointer-events-none" style={{ background: `linear-gradient(to right, ${DARK}, transparent)` }} />
        <div className="absolute right-0 top-0 bottom-0 w-8 z-10 pointer-events-none" style={{ background: `linear-gradient(to left, ${DARK}, transparent)` }} />
        <div
          ref={tickerRef}
          className="flex items-center whitespace-nowrap animate-marquee"
        >
          {items.map((item, i) => (
            <span
              key={`ticker-${i}`}
              className="flex items-center gap-0 text-white/80 typo-nav"
              style={{ fontSize: 13 }}
            >
              <span className="mx-5" style={{ color: GOLD, opacity: 0.7 }}>◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Portrait Card ───────────────────────────────────────────────────── */
function PortraitCard({ title, date, description, tag, gradient, index }: {
  title: string; date: string; description: string; tag: string; gradient: string; index: number;
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);
  const imgSrc = getEventImageUrl(tag);
  const imgFallback = getEventImageFallback(tag);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col bg-white border border-gray-100 overflow-hidden cursor-pointer"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s ease ${index * 0.1}s, box-shadow 0.3s ease`,
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.14)" : "0 2px 8px rgba(0,0,0,0.06)",
        minHeight: 400,
      }}
    >
      <div className="flex-shrink-0 relative overflow-hidden" style={{ height: 200 }}>
        <img
          src={imgSrc}
          alt={title}
          className="w-full h-full object-cover"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform 0.5s ease" }}
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            if (el.src !== imgFallback) { el.src = imgFallback; }
            else {
              el.style.display = "none";
              const parent = el.parentElement;
              if (parent) parent.style.background = gradient;
            }
          }}
        />
        <div
          className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold uppercase tracking-wider"
          style={{ background: RED, color: "#fff" }}
        >
          {tag}
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-baskerville text-base font-bold leading-snug mb-2" style={{ color: DARK }}>
          {title}
        </h3>
        <p className="typo-footer-body text-gray-500 leading-relaxed flex-1 mb-4">
          {description}
        </p>
        <div className="flex items-center gap-1.5 mt-auto pt-3 border-t border-gray-100">
          <span
            className="text-xs font-medium px-2.5 py-1"
            style={{ background: "rgba(184,134,11,0.12)", color: "#7A5C09" }}
          >
            {date}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Generic Portrait Carousel ──────────────────────────────────────── */
function PortraitCarousel({ items, sectionId }: { items: (EventItem | NoticeItem)[]; sectionId: string; }) {
  const [startIdx, setStartIdx] = useState(0);
  const total = items.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [cardsVisible, setCardsVisible] = useState(3);

  useEffect(() => {
    function update() {
      if (window.innerWidth < 640) setCardsVisible(1);
      else if (window.innerWidth < 1024) setCardsVisible(2);
      else setCardsVisible(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const prev = useCallback(() => {
    setStartIdx((s) => (s - 1 + total) % total);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [total]);
  const next = useCallback(() => {
    setStartIdx((s) => (s + 1) % total);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [total]);

  useEffect(() => {
    timerRef.current = setInterval(() => setStartIdx((s) => (s + 1) % total), 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [total]);

  const visibleIndices = Array.from({ length: cardsVisible }, (_, i) => (startIdx + i) % total);

  return (
    <div className="relative flex items-stretch gap-6">
      <button
        type="button"
        onClick={prev}
        className="flex-shrink-0 self-center w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-200 z-10 bg-white"
        style={{ color: DARK }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = GOLD; (e.currentTarget as HTMLButtonElement).style.color = GOLD; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgb(229 231 235)"; (e.currentTarget as HTMLButtonElement).style.color = DARK; }}
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="flex-1 grid gap-6" style={{ gridTemplateColumns: `repeat(${cardsVisible}, 1fr)` }}>
        {visibleIndices.map((idx, i) => {
          const item = items[idx];
          const isEvent = "category" in item;
          return (
            <PortraitCard
              key={`${sectionId}-${idx}`}
              title={item.title}
              date={item.date}
              description={item.description}
              tag={isEvent ? (item as EventItem).category : (item as NoticeItem).tag}
              gradient={item.gradient}
              index={i}
            />
          );
        })}
      </div>
      <button
        type="button"
        onClick={next}
        className="flex-shrink-0 self-center w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-200 z-10 bg-white"
        style={{ color: DARK }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = GOLD; (e.currentTarget as HTMLButtonElement).style.color = GOLD; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgb(229 231 235)"; (e.currentTarget as HTMLButtonElement).style.color = DARK; }}
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

/* Section heading helper */
function SectionHead({ label, title, desc, light = false }: { label: string; title: string; desc?: string; light?: boolean }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const textColor = light ? "#fff" : DARK;
  return (
    <div
      ref={ref}
      className="mb-12"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      <p className="typo-section-label mb-2 font-semibold" style={{ color: light ? "#D4A017" : RED }}>{label}</p>
      <h2 className="typo-section-headline" style={{ color: textColor }}>{title}</h2>
      {desc && <p className="typo-body mt-2" style={{ color: light ? "rgba(255,255,255,0.65)" : "#555" }}>{desc}</p>}
      <div style={{ marginTop: "0.75rem", height: 3, width: 56, background: GOLD, borderRadius: 2 }} />
    </div>
  );
}

/* ─── Events Section — white bg ─────────────────────────────────────── */
function EventsSection() {
  return (
    <section className="py-20 section-white">
      <div className="container px-4 md:px-8">
        <SectionHead label="What's On" title="Upcoming Events" />
        <PortraitCarousel items={EVENTS} sectionId="events" />
        <div className="flex gap-2 justify-center mt-8">
          {EVENTS.map((ev) => (
            <div key={ev.title} className="rounded-full" style={{ width: 8, height: 8, background: "rgba(16,29,107,0.40)" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Notices Section — grey bg ─────────────────────────────────────── */
function NoticesSection() {
  return (
    <section className="py-20 section-grey">
      <div className="container px-4 md:px-8">
        <SectionHead label="Official Communications" title="Notices & Circulars" />
        <PortraitCarousel items={NOTICES} sectionId="notices" />
      </div>
    </section>
  );
}

/* ─── Collaborations — white bg ─────────────────────────────────────── */
interface CollabPartner { name: string; type: "industry" | "international"; country?: string; }
const COLLAB_PARTNERS: CollabPartner[] = [
  { name: "Tata Group", type: "industry" }, { name: "Bosch", type: "industry" }, { name: "DRDO", type: "industry" }, { name: "ISRO", type: "industry" },
  { name: "Siemens", type: "industry" }, { name: "Thermax", type: "industry" }, { name: "Cummins India", type: "industry" }, { name: "Forbes Marshall", type: "industry" },
  { name: "Bajaj Auto", type: "industry" }, { name: "Wipro", type: "industry" },
  { name: "TU Delft", type: "international", country: "Netherlands" }, { name: "MIT", type: "international", country: "USA" }, { name: "KIT Karlsruhe", type: "international", country: "Germany" },
  { name: "NUS Singapore", type: "international", country: "Singapore" }, { name: "Politecnico di Milano", type: "international", country: "Italy" },
  { name: "TU Munich", type: "international", country: "Germany" }, { name: "Monash University", type: "international", country: "Australia" },
  { name: "Waseda University", type: "international", country: "Japan" },
];
const INDUSTRY_PARTNERS = COLLAB_PARTNERS.filter((p) => p.type === "industry");
const INTL_PARTNERS = COLLAB_PARTNERS.filter((p) => p.type === "international");

function CollabLogoTicker({ partners, reverse }: { partners: CollabPartner[]; reverse?: boolean }) {
  const items = [...partners, ...partners];
  const tickerRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative overflow-hidden"
      onMouseEnter={() => { if (tickerRef.current) tickerRef.current.style.animationPlayState = "paused"; }}
      onMouseLeave={() => { if (tickerRef.current) tickerRef.current.style.animationPlayState = "running"; }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, white, transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, white, transparent)" }} />
      <div ref={tickerRef} className="flex items-center gap-3 whitespace-nowrap animate-marquee"
        style={{ animationDirection: reverse ? "reverse" : "normal", animationDuration: reverse ? "20s" : "22s" }}
      >
        {items.map((p, i) => (
          <div key={`collab-${i}-${p.name}`} className="flex-shrink-0 flex items-center justify-center px-4 py-2 border font-semibold text-xs uppercase tracking-wider"
            style={{ background: "#fff", borderColor: "rgba(16,29,107,0.30)", color: "#101D6B", minWidth: 120 }}
          >
            {p.name}
            {p.country && <span className="ml-1.5 opacity-55 text-[10px] normal-case font-normal">{p.country}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function CollaborationsSection() {
  const { ref: leftRef, visible: leftVisible } = useScrollReveal<HTMLDivElement>(0.1);
  const { ref: rightRef, visible: rightVisible } = useScrollReveal<HTMLDivElement>(0.1);
  return (
    <section className="py-20 section-white">
      <div className="container px-4 md:px-8">
        <div className="text-center mb-12">
          <SectionHead label="Global Footprint" title="Collaborations & MoUs" desc="Bridging academia and industry through 100+ active partnerships with leading corporations and global universities" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div ref={leftRef} className="border border-gray-100 overflow-hidden"
            style={{ opacity: leftVisible ? 1 : 0, transform: leftVisible ? "translateX(0)" : "translateX(-28px)", transition: "opacity 0.65s ease, transform 0.65s ease", background: "#fff" }}
          >
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${RED} 0%, ${GOLD} 100%)` }} />
            <div className="p-7">
              <h3 className="font-inter font-bold text-sm mb-4" style={{ color: DARK }}>Industry Partners</h3>
              <div className="flex flex-wrap gap-2">
                {INDUSTRY_PARTNERS.map((p) => (
                  <span key={p.name} className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border"
                    style={{ borderColor: "rgba(116,21,19,0.2)", color: RED, background: "rgba(116,21,19,0.04)" }}>
                    {p.name}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest" style={{ color: GOLD }}>60+ Active Industry MoUs</p>
            </div>
          </div>
          <div ref={rightRef} className="border border-gray-100 overflow-hidden"
            style={{ opacity: rightVisible ? 1 : 0, transform: rightVisible ? "translateX(0)" : "translateX(28px)", transition: "opacity 0.65s ease 0.1s, transform 0.65s ease 0.1s", background: "#fff" }}
          >
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${GOLD} 0%, ${RED} 100%)` }} />
            <div className="p-7">
              <h3 className="font-inter font-bold text-sm mb-4" style={{ color: DARK }}>International Universities</h3>
              <div className="flex flex-wrap gap-2">
                {INTL_PARTNERS.map((p) => (
                  <span key={p.name} className="px-3 py-1.5 text-xs font-semibold border"
                    style={{ borderColor: "rgba(16,29,107,0.25)", color: NAVY, background: "rgba(16,29,107,0.05)" }}>
                    {p.name}
                    {p.country && <span className="ml-1.5 opacity-55 text-[10px] font-normal">{p.country}</span>}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest" style={{ color: GOLD }}>40+ International University MoUs</p>
            </div>
          </div>
        </div>
        <div className="space-y-3 mb-10">
          <CollabLogoTicker partners={INDUSTRY_PARTNERS} />
          <CollabLogoTicker partners={INTL_PARTNERS} reverse />
        </div>
        <div className="flex justify-center">
          <Link to="/research">
            <Button className="typo-btn px-10 py-3 rounded-none uppercase tracking-wider text-white" style={{ background: RED, border: "none" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = NAVY; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = RED; }}
            >
              View All Collaborations →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Latest News — grey bg ─────────────────────────────────────────── */
function LatestNews() {
  const [expanded, setExpanded] = useState(false);
  const visibleNews = expanded ? NEWS_ALL : NEWS_ALL.slice(0, 3);
  return (
    <section className="py-16 section-grey">
      <div className="container px-4 md:px-8">
        <SectionHead label="Stay Informed" title="Latest News" />
        <div className="divide-y divide-gray-200">
          {visibleNews.map((item, i) => (
            <div key={item.num} className="group relative flex gap-5 py-7 px-2 cursor-pointer">
              <div
                className="flex-shrink-0 font-black leading-none select-none"
                style={{ fontSize: "clamp(2.8rem, 5vw, 4.2rem)", color: "rgba(184,134,11,0.35)", minWidth: "4rem", fontFamily: "var(--font-nav)" }}
              >
                {String(item.num).padStart(2, "0")}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <span className="text-xs font-semibold px-2 py-0.5 inline-block w-fit mb-2" style={{ background: "rgba(16,29,107,0.08)", color: "#101D6B" }}>{item.date}</span>
                <h3 className="font-baskerville font-bold leading-snug mb-1.5 text-base" style={{ color: DARK }}>{item.title}</h3>
                <p className="typo-footer-body text-gray-500 line-clamp-2">{item.excerpt}</p>
              </div>
              <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-5 h-5" style={{ color: GOLD }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="typo-btn px-10 py-3 border uppercase tracking-wider transition-all duration-200 rounded-none"
            style={{ borderColor: RED, color: RED }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = RED; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = RED; }}
          >
            {expanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── History & Legacy — white bg ───────────────────────────────────── */
function TimelineCardH({ entry, position }: { entry: (typeof TIMELINE_PREVIEW)[0]; position: "above" | "below" }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="bg-white border border-gray-100 w-full group overflow-hidden"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
      <div className="relative overflow-hidden" style={{ height: 140 }}>
        {!imgError ? (
          <img src={entry.imageUrl} alt={entry.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy" onError={() => setImgError(true)} />
        ) : (
          <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${entry.color} 0%, ${DARK} 100%)` }} />
        )}
      </div>
      <div className="p-4">
        <h4 className="font-baskerville font-bold text-sm leading-snug mb-1" style={{ color: DARK }}>{entry.title}</h4>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{entry.description}</p>
      </div>
      {/* Connector stem pointing toward the line */}
      <div className="absolute left-1/2 -translate-x-1/2 w-px"
        style={{
          background: `${entry.color}60`,
          height: 24,
          [position === "above" ? "bottom" : "top"]: -24,
        }} />
    </div>
  );
}

function TimelineEntryMobileH({ entry, index }: { entry: (typeof TIMELINE_PREVIEW)[0]; index: number }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="flex items-start gap-4"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s` }}>
      <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-inter font-bold mt-1"
        style={{ background: entry.color, fontSize: 10, fontWeight: 700 }}>
        {entry.year}
      </div>
      <div className="flex-1">
        <TimelineCardH entry={entry} position="below" />
      </div>
    </div>
  );
}

function HistorySection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <section className="py-20 section-white overflow-hidden">
      <div className="container px-4 md:px-8">
        <div className="text-center mb-14">
          <SectionHead label="Since 1854" title="History & Legacy" desc="Over 172 years of excellence, innovation, and nation-building from the heart of Pune" />
        </div>

        {/* ── Horizontal timeline (md+) ───────────────────────────── */}
        <div ref={ref} className="hidden md:block relative" style={{ paddingTop: 8 }}>

          {/* Cards above the line (even indices: 0, 2) */}
          <div className="flex items-end mb-0" style={{ height: 260 }}>
            {TIMELINE_PREVIEW.map((entry, index) => (
              <div key={`above-${entry.year}`} className="flex-1 px-3 flex flex-col justify-end relative"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(-24px)",
                  transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s`,
                }}>
                {index % 2 === 0 ? (
                  <div className="relative">
                    <TimelineCardH entry={entry} position="above" />
                    {/* stem */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-px" style={{ background: `${entry.color}50`, height: 24, bottom: -24 }} />
                  </div>
                ) : (
                  /* spacer keeps even columns from collapsing */
                  <div />
                )}
              </div>
            ))}
          </div>

          {/* Centre spine + year nodes */}
          <div className="relative flex items-center" style={{ height: 48 }}>
            {/* Full-width horizontal line */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px" style={{ background: "linear-gradient(90deg, #101D6B, #741513, #1A2FC9)" }} />
            {/* Year nodes */}
            {TIMELINE_PREVIEW.map((entry, index) => (
              <div key={`node-${entry.year}`} className="flex-1 flex justify-center relative z-10"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.5s ease ${index * 0.12 + 0.1}s`,
                }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-inter font-bold shadow-md"
                  style={{ background: entry.color, fontSize: 11, border: "3px solid white", boxShadow: "0 2px 10px rgba(0,0,0,0.18)" }}>
                  {entry.year}
                </div>
              </div>
            ))}
          </div>

          {/* Cards below the line (odd indices: 1, 3) */}
          <div className="flex items-start mt-0" style={{ height: 260 }}>
            {TIMELINE_PREVIEW.map((entry, index) => (
              <div key={`below-${entry.year}`} className="flex-1 px-3 flex flex-col relative"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s`,
                }}>
                {index % 2 === 1 ? (
                  <div className="relative">
                    {/* stem */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-px" style={{ background: `${entry.color}50`, height: 24, top: -24 }} />
                    <TimelineCardH entry={entry} position="below" />
                  </div>
                ) : (
                  <div />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile vertical timeline ─────────────────────────────── */}
        <div className="md:hidden space-y-6">
          {TIMELINE_PREVIEW.map((entry, index) => (
            <TimelineEntryMobileH key={entry.year} entry={entry} index={index} />
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <Link to="/about-us/about-university">
            <Button className="px-10 py-3 rounded-none text-sm font-semibold uppercase tracking-wider text-white" style={{ background: RED, border: "none" }}>View Full History</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Why COEP — navy bg ─────────────────────────────────────────────── */
function useCountUp(target: number, active: boolean, startNear?: boolean) {
  const [count, setCount] = useState(startNear ? target - 14 : 0);
  const frameRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;
    const start = startNear ? Math.max(target - 14, 0) : 0;
    const duration = 1800;
    const startTime = performance.now();
    function easeOutQuart(t: number) { return 1 - (1 - t) ** 4; }
    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.round(start + (target - start) * easeOutQuart(progress)));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    }
    frameRef.current = requestAnimationFrame(tick);
    return () => { if (frameRef.current !== null) cancelAnimationFrame(frameRef.current); };
  }, [active, target, startNear]);
  return count;
}

function StatCountCard({ stat, index }: { stat: StatDef; index: number }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(stat.target, active, stat.startNear);
  const formatNum = (n: number) => stat.target >= 1000 && !stat.startNear ? n.toLocaleString("en-IN") : n.toString();
  return (
    <div ref={cardRef} className="relative bg-white border-r border-b border-gray-100 p-8 md:p-10 cursor-default overflow-hidden h-full"
      style={{ boxShadow: hovered ? "inset 0 0 0 1000px rgba(116,21,19,0.02)" : "none", transition: "box-shadow 0.3s ease, opacity 0.5s ease, transform 0.5s ease", opacity: active ? 1 : 0, transform: active ? "translateY(0)" : "translateY(24px)", transitionDelay: `${index * 0.08}s` }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute top-0 left-0 h-[3px] transition-all duration-500" style={{ width: hovered ? "100%" : "0%", background: GOLD }} />
      <div className="font-cinzel font-bold mb-2" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", color: DARK, lineHeight: 1 }}>
        {stat.prefix}{formatNum(count)}{stat.suffix}
      </div>
      <div className="typo-section-label mb-2" style={{ color: RED }}>{stat.label}</div>
      <p className="typo-footer-body text-gray-400 leading-relaxed">{stat.description}</p>
      <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full transition-all duration-300" style={{ background: hovered ? GOLD : "#e5e7eb" }} />
    </div>
  );
}

function WhyCoepTech() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <section className="py-20" style={{ background: `linear-gradient(135deg, #101D6B 0%, #1A2FC9 60%, #101D6B 100%)` }}>
      {/* Top gold accent */}
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
      <div className="container px-4 md:px-8 pt-16">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}
        >
          <p className="typo-section-label mb-3 font-semibold" style={{ color: GOLD }}>Our Legacy</p>
          <h2 className="typo-section-headline" style={{ color: "#F2F2F2" }}>Why COEP Technological University</h2>
          <p className="typo-body mt-3" style={{ color: "rgba(253,240,213,0.65)" }}>Shaping engineers and leaders since 1854</p>
          <div style={{ marginTop: "1.25rem", height: 3, width: 64, background: GOLD, borderRadius: 2, margin: "1.25rem auto 0" }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden"
          style={{ border: `1px solid rgba(201,162,39,0.25)`, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
          {STAT_DEFS.map((stat, i) => (
            <div key={stat.label}><StatCountCard stat={stat} index={i} /></div>
          ))}
        </div>
      </div>
      {/* Bottom gold accent */}
      <div className="mt-16" style={{ height: 2, background: `linear-gradient(90deg, transparent, rgba(201,162,39,0.5), transparent)` }} />
    </section>
  );
}

/* ─── Life at COEP — white bg ────────────────────────────────────────── */
function LifeAtCoep() {
  const { ref: headRef, visible: headVisible } = useScrollReveal<HTMLDivElement>();
  const collageRef = useRef<HTMLDivElement>(null);
  const [collageVisible, setCollageVisible] = useState(false);
  useEffect(() => {
    const el = collageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setCollageVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 section-white">
      <div className="container px-4 md:px-8">
        {/* Heritage banner */}
        <div className="relative overflow-hidden rounded-none mb-16" style={{ height: "360px" }}>
          <img src="/assets/generated/campus-historic-building.dim_600x440.jpg" alt="COEP Heritage Building" className="w-full h-full object-cover"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; const p = (e.currentTarget as HTMLImageElement).parentElement; if (p) p.style.background = `linear-gradient(135deg, ${RED} 0%, ${DARK} 100%)`; }} />
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.45) 100%)" }}>
            <div className="text-center px-6 max-w-3xl">
              <p className="typo-section-label mb-3" style={{ color: GOLD }}>Heritage · Since 1854</p>
              <p className="text-white font-bold leading-snug font-cinzel" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", textShadow: "0 2px 16px rgba(0,0,0,0.4)" }}>
                172 years of excellence, innovation, and vibrant campus life
              </p>
            </div>
          </div>
        </div>

        <div ref={headRef} className="text-center mb-12"
          style={{ opacity: headVisible ? 1 : 0, transform: headVisible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}
        >
          <SectionHead label="Campus Experience" title="Life at COEP" />
        </div>

        <div ref={collageRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {LIFE_IMAGES.slice(1).map((img, i) => (
            <div key={img.label} className="relative overflow-hidden" style={{ height: "260px", opacity: collageVisible ? 1 : 0, transform: collageVisible ? "scale(1)" : "scale(1.04)", transition: `opacity 0.65s ease ${i * 0.1}s, transform 0.65s ease ${i * 0.1}s` }}>
              <img src={getCampusImageUrl(img.label)} alt={img.label} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement;
                  const fallback = getCampusImageFallback(img.label);
                  if (el.src !== fallback) { el.src = fallback; }
                  else { el.style.display = "none"; const parent = el.parentElement; if (parent) parent.style.background = img.gradient; }
                }}
              />
              <div className="absolute inset-0 flex items-end p-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)" }}>
                <span className="text-white font-bold text-xs uppercase tracking-widest font-cinzel">{img.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/student-life">
            <Button className="px-10 py-3 rounded-none text-sm font-semibold uppercase tracking-wider text-white" style={{ background: RED, border: "none" }}>Explore Campus Life</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Research — grey bg ─────────────────────────────────────────────── */
function ResearchCard({ paper, index }: { paper: ResearchPaper; index: number }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s ease ${index * 0.1}s` }}>
      <a href={paper.url} target="_blank" rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        className="block bg-white border border-gray-100 overflow-hidden no-underline group"
        style={{ transition: "box-shadow 0.25s ease", boxShadow: hovered ? "0 8px 28px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.04)" }}
      >
        <div className="relative overflow-hidden" style={{ height: 160 }}>
          <img src={getResearchImageUrl(paper.title)} alt={paper.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              const fallback = getResearchImageFallback(paper.title);
              if (el.src !== fallback) { el.src = fallback; }
              else { const parent = el.parentElement; if (parent) { el.style.display = "none"; parent.style.background = `linear-gradient(135deg, ${RED} 0%, ${DARK} 100%)`; } }
            }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)" }} />
          <div className="absolute top-0 left-0 h-[3px] w-full transition-colors duration-300" style={{ background: hovered ? GOLD : RED }} />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-baskerville font-bold text-sm leading-snug flex-1" style={{ color: DARK }}>{paper.title}</h3>
            <ExternalLink className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-300" />
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-1" style={{ background: "rgba(201,162,39,0.12)", color: GOLD }}>{paper.journal}</span>
            <span className="text-xs font-semibold px-2.5 py-1" style={{ background: "rgba(116,21,19,0.08)", color: RED }}>{paper.year}</span>
          </div>
          <p className="text-xs font-semibold text-gray-400 mb-2">{paper.authors}</p>
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{paper.abstract}</p>
        </div>
      </a>
    </div>
  );
}

function ResearchSection() {
  return (
    <section className="py-20" style={{ background: `linear-gradient(135deg, #1A2FC9 0%, #101D6B 50%, #741513 100%)` }}>
      <div className="container px-4 md:px-8">
        <SectionHead label="Knowledge Creation" title="Research & Innovation" desc="Pioneering discoveries at COEP Technological University" light />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESEARCH_PAPERS.map((paper, i) => <ResearchCard key={paper.title} paper={paper} index={i} />)}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/research">
            <Button className="px-10 py-3 rounded-none text-sm font-semibold uppercase tracking-wider text-white" style={{ background: RED, border: "none" }}>View More Research</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */
export function HomePage() {
  return (
    <Layout>
      <HeroSlider />
      <NewsTicker />
      <EventsSection />
      <NoticesSection />
      <CollaborationsSection />
      <LatestNews />
      <HistorySection />
      <WhyCoepTech />
      <LifeAtCoep />
      <ResearchSection />
    </Layout>
  );
}
