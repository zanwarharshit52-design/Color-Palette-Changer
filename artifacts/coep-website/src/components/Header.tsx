import { cn } from "@/lib/utils";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ChevronDown,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Search,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ─── Brand colors — Blue dominant + Red accent + Gold minimal ──── */
const GOLD = "#EAB308";
const GOLD_LIGHT = "#FACC15";
const RED = "#741513";
const BLUE_DARK = "#101D6B";
const BLUE_BRIGHT = "#1A2FC9";
const BLACK = "#101D6B";
const WHITE = "#FFFFFF";
const NAV_TEXT = "#101D6B";      /* Deep blue nav text on white bg */
const DARK_GREY = "#4B5563";
const SUB_RIBBON_BG = "#1A2FC9"; /* Bright blue sub-ribbon */
const NAV_BG = "#FFFFFF";        /* White nav */

/* ─── Quick Links Ribbon (very top, white) ──────────────────────── */
const QUICK_LINKS = [
  { label: "Samarth Login", href: "https://coeptech.samarth.edu.in", external: true },
  { label: "MIS Login", href: "https://mis.coeptech.ac.in", external: true },
  { label: "RTI", href: "https://coeptech.ac.in/rti", external: true },
  { label: "Tenders", href: "https://coeptech.ac.in/tenders", external: true },
  { label: "Anti-Ragging", href: "#", external: false },
  { label: "Grievance", href: "#", external: false },
  { label: "IQAC", href: "https://coeptech.ac.in/iqac", external: true },
  { label: "Downloads", href: "#", external: false },
  { label: "NAAC", href: "https://naac.gov.in", external: true },
  { label: "NIRF", href: "https://www.nirfindia.org/", external: true },
];

function QuickLinksRibbon() {
  return (
    <div
      className="hidden md:flex items-center justify-between w-full"
      style={{
        background: `linear-gradient(90deg, ${BLUE_DARK} 0%, ${BLUE_BRIGHT} 100%)`,
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        height: "32px",
        fontSize: "0.68rem",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 xl:px-8 w-full flex items-center justify-between">
        <span
          className="font-inter font-semibold tracking-wider uppercase"
          style={{ color: GOLD, fontSize: "0.62rem", letterSpacing: "0.1em" }}
        >
          COEP Technological University — Est. 1854
        </span>
        <div className="flex items-center gap-0">
          {QUICK_LINKS.map((link, i) => (
            <span key={link.label} className="flex items-center">
              {i > 0 && (
                <span style={{ color: "rgba(255,255,255,0.30)", padding: "0 4px" }}>|</span>
              )}
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="font-inter font-semibold transition-colors px-1.5 py-0.5"
                style={{ color: "rgba(255,255,255,0.85)", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

type NavLink = { label: string; href: string };
type NavItem = {
  label: string;
  basePath: string;
  defaultPath: string;
  links: NavLink[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "About COEP",
    basePath: "/about-us",
    defaultPath: "/about-us/about-university",
    links: [
      { label: "About University", href: "/about-us/about-university" },
      { label: "Authorities, Boards and Committees", href: "/about-us/authorities-boards-committees" },
      { label: "Board of Governance", href: "/about-us/board-of-governance" },
      { label: "Acts and Statutes", href: "/about-us/about-university" },
      { label: "Vision and Mission", href: "/about-us/about-university" },
    ],
  },
  {
    label: "Academics",
    basePath: "/academics",
    defaultPath: "/academics",
    links: [
      { label: "Overview", href: "/academics" },
      { label: "School of Engineering", href: "/academics/schools/school-of-engineering" },
      { label: "School of Multidisciplinary Sciences", href: "/academics/schools/school-of-multidisciplinary-sciences" },
      { label: "Department of Management Studies (MBA)", href: "/academics/schools/school-of-multidisciplinary-sciences/department-of-management-studies" },
      { label: "Centres of Excellence", href: "/academics/centres-of-excellence" },
    ],
  },
  {
    label: "Admissions",
    basePath: "/admissions",
    defaultPath: "/admissions",
    links: [
      { label: "Undergraduate (B.Tech)", href: "/admissions/undergraduate" },
      { label: "Post Graduate (M.Tech)", href: "/admissions/postgraduate" },
      { label: "Ph.D.", href: "/admissions/phd" },
      { label: "MBA", href: "/admissions/mba" },
      { label: "PG Diploma", href: "/admissions/pg-diploma" },
      { label: "Fee Structure", href: "/admissions/fee-structure" },
    ],
  },
  {
    label: "Research",
    basePath: "/research",
    defaultPath: "/research",
    links: [
      { label: "Research Publications", href: "/research/publications" },
      { label: "Research Projects", href: "/research/projects" },
      { label: "Research Innovation, Incubation and Linkages (RIIL)", href: "/research/riil" },
      { label: "Ph.D. Data", href: "/research/phd-data" },
      { label: "Our Collaborations", href: "/research/collaborations" },
      { label: "MOUs", href: "/research/mous" },
      { label: "IPR/Patent", href: "/research/ipr-patent" },
    ],
  },
  {
    label: "Campus Life",
    basePath: "/student-life",
    defaultPath: "/student-life",
    links: [
      { label: "Academic Calendar", href: "/student-life/academic-calendar" },
      { label: "Student Clubs", href: "/student-life/clubs" },
      { label: "Anti-Ragging Cell", href: "/student-life/anti-ragging" },
      { label: "Downloads", href: "/student-life/services" },
      { label: "Student Services", href: "/student-life/services" },
      { label: "Scholarship", href: "/student-life/scholarship" },
      { label: "Convocation", href: "/student-life/services" },
    ],
  },
  {
    label: "Placements",
    basePath: "/placements",
    defaultPath: "/placements",
    links: [
      { label: "Training & Placement Cell", href: "/placements/tpc" },
      { label: "Placement Statistics 2024-25", href: "/placements/statistics" },
      { label: "Placement Report 2024-25", href: "/placements/report" },
      { label: "Industry Placement Partners", href: "/placements/partners" },
      { label: "Placement Policy 2024-25", href: "/placements/policy" },
    ],
  },
  {
    label: "Contact",
    basePath: "/contact",
    defaultPath: "/contact",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Campus Map", href: "/contact/map" },
    ],
  },
];

/* ─── Black Sub-ribbon (top) ─────────────────────────────────────── */
function SubRibbon() {
  return (
    <div
      className="hidden md:block"
      style={{
        backgroundColor: SUB_RIBBON_BG,
        color: "rgba(255,255,255,0.7)",
        fontSize: "0.7rem",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 xl:px-8 flex items-center justify-between h-8">
        <div className="flex items-center gap-4">
          {[
            { label: "Students", href: "#" },
            { label: "Faculty", href: "#" },
            { label: "Alumni", href: "#" },
            { label: "Investor Relations", href: "#" },
          ].map((item, i) => (
            <span key={item.label} className="flex items-center gap-4">
              <a
                href={item.href}
                className="font-inter transition-colors hover:text-[#741513]"
                style={{ color: "rgba(255,255,255,0.75)" }}
              >
                {item.label}
              </a>
              {i < 3 && (
                <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
              )}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="font-inter transition-colors hover:text-[#741513]"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Login
          </a>
          <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
          <button
            type="button"
            aria-label="Search"
            className="transition-colors hover:text-[#741513]"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
          <div className="flex items-center gap-3">
            {[
              { href: "https://linkedin.com/school/coep-technological-university", Icon: Linkedin, label: "LinkedIn" },
              { href: "https://twitter.com/coeptech", Icon: Twitter, label: "Twitter" },
              { href: "https://instagram.com/coeptech", Icon: Instagram, label: "Instagram" },
              { href: "https://youtube.com/@coeptechpune", Icon: Youtube, label: "YouTube" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="transition-colors hover:text-[#741513]"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                <Icon className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── White Logo Bar ─────────────────────────────────────────────── */
function LogoBar({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-300 ease-in-out",
        collapsed ? "max-h-0 opacity-0" : "max-h-28 opacity-100",
      )}
      style={{
        backgroundColor: WHITE,
        borderBottom: collapsed ? "none" : "1px solid rgba(0,0,0,0.08)",
        boxShadow: collapsed ? "none" : "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 xl:px-8 h-[80px] flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-4 group min-w-0"
          data-testid="header-logo-link"
        >
          <img
            src="/assets/coep-logo-golden.jpg"
            alt="COEP Technological University crest"
            className="h-14 w-auto flex-shrink-0 object-contain"
            style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.15))" }}
            onError={(e) => {
              const img = e.currentTarget;
              img.style.display = "none";
              const fallback = img.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = "flex";
            }}
          />
          {/* Fallback crest */}
          <div
            className="w-14 h-14 flex-shrink-0 rounded-full flex items-center justify-center font-bold text-xl select-none hidden font-cinzel"
            style={{ background: GOLD, color: "#fff" }}
          >
            C
          </div>
          {/* Brand text */}
          <div className="min-w-0">
            <p
              className="font-cinzel leading-tight tracking-tight"
              style={{ fontSize: "1.45rem", fontWeight: 700 }}
            >
              <span style={{ color: RED }}>COEP</span>{" "}
              <span style={{ color: BLACK }}>Technological</span>
              <br />
              <span style={{ color: BLACK }}>University</span>
            </p>
            <p
              className="text-[0.62rem] leading-tight mt-0.5 font-source"
              style={{ color: "#777" }}
            >
              A Unitary Public University · Est. 1854
            </p>
          </div>
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="hidden md:flex items-center gap-3 text-xs font-inter mr-2">
            <a
              href="tel:+912025507000"
              className="flex items-center gap-1.5 transition-colors"
              style={{ color: DARK_GREY }}
              onMouseEnter={(e) => { e.currentTarget.style.color = RED; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = DARK_GREY; }}
            >
              <Phone className="w-3 h-3" />
              <span>+91-20-2550 7000</span>
            </a>
            <span style={{ color: "#ccc" }}>|</span>
            <a
              href="mailto:info@coeptech.ac.in"
              className="flex items-center gap-1.5 transition-colors"
              style={{ color: DARK_GREY }}
              onMouseEnter={(e) => { e.currentTarget.style.color = RED; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = DARK_GREY; }}
            >
              <Mail className="w-3 h-3" />
              <span>info@coeptech.ac.in</span>
            </a>
          </div>
          <a
            href="https://admissions.coeptech.ac.in"
            target="_blank"
            rel="noreferrer"
            className="typo-btn inline-flex items-center h-9 px-5 rounded transition-all duration-200"
            style={{ backgroundColor: RED, color: WHITE }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#4B5563";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = RED;
            }}
            data-testid="header-apply-button"
          >
            Apply Now →
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Dropdown ───────────────────────────────────────────────────── */
function FlatDropdown({
  item,
  isOpen,
  onClose,
}: { item: NavItem; isOpen: boolean; onClose: () => void }) {
  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        "absolute top-full left-0 right-0 z-50 transition-all duration-200 origin-top",
        isOpen
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none -translate-y-2",
      )}
      style={{
        background: "#F2F2F2",
        borderTop: `3px solid ${GOLD}`,
        borderBottom: `2px solid rgba(201,162,39,0.3)`,
        boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 xl:px-8 py-5">
        <p className="typo-section-label mb-4" style={{ color: "#4B5563" }}>
          {item.label}
        </p>
        <div
          className="grid gap-x-10"
          style={{
            gridTemplateColumns: `repeat(${Math.ceil(item.links.length / 7)}, minmax(0, auto))`,
          }}
        >
          {Array.from(
            { length: Math.ceil(item.links.length / 7) },
            (_, colIdx) => (
              <ul key={`col-${item.label}-${colIdx}`} className="space-y-0.5">
                {item.links.slice(colIdx * 7, colIdx * 7 + 7).map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") && !link.href.includes("#") ? (
                      <Link
                        to={link.href as "/"}
                        className="typo-footer-body flex items-center gap-2 py-1.5 transition-colors group"
                        style={{ color: "#101D6B" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = RED; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#101D6B"; }}
                        onClick={onClose}
                      >
                        <span
                          className="w-1 h-1 rounded-full flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: GOLD }}
                        />
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="typo-footer-body flex items-center gap-2 py-1.5 transition-colors group"
                        style={{ color: "#101D6B" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = RED; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#101D6B"; }}
                        onClick={onClose}
                      >
                        <span
                          className="w-1 h-1 rounded-full flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ backgroundColor: GOLD }}
                        />
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Desktop Nav ────────────────────────────────────────────────── */
function DesktopNav() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  const handleMouseEnter = (idx: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setOpenIdx(idx);
  };
  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setOpenIdx(null), 150);
  };
  const handleDropdownEnter = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };
  const handleDropdownLeave = () => {
    timerRef.current = setTimeout(() => setOpenIdx(null), 150);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIdx(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isTabActive = (item: NavItem) => currentPath.startsWith(item.basePath);

  return (
    <div ref={navRef} className="relative hidden lg:block" style={{ backgroundColor: NAV_BG }}>
      <div className="max-w-[1280px] mx-auto px-4 xl:px-8">
        <ul className="flex items-center" role="menubar">
          {NAV_ITEMS.map((item, idx) => {
            const active = isTabActive(item);
            return (
              <li
                key={item.label}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={item.defaultPath as "/"}
                  role="menuitem"
                  onClick={() => setOpenIdx(null)}
                  className="typo-nav flex items-center gap-1 px-3.5 py-4 font-semibold tracking-wide relative transition-colors"
                  style={{
                    color: active || openIdx === idx ? RED : NAV_TEXT,
                    borderBottom: active || openIdx === idx ? `2px solid ${RED}` : "2px solid transparent",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = RED;
                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = RED;
                  }}
                  onMouseLeave={(e) => {
                    if (!active && openIdx !== idx) {
                      (e.currentTarget as HTMLAnchorElement).style.color = NAV_TEXT;
                      (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "transparent";
                    }
                  }}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                  {item.links.length > 0 && (
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform duration-200",
                        openIdx === idx ? "rotate-180" : "",
                      )}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Dropdowns */}
      {NAV_ITEMS.map((item, idx) => (
        <div
          key={item.label}
          onMouseEnter={handleDropdownEnter}
          onMouseLeave={handleDropdownLeave}
        >
          <FlatDropdown item={item} isOpen={openIdx === idx} onClose={() => setOpenIdx(null)} />
        </div>
      ))}
    </div>
  );
}

/* ─── Mobile Drawer ──────────────────────────────────────────────── */
function MobileDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        style={{ background: "rgba(0,0,0,0.6)" }}
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        aria-label="Mobile navigation"
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm flex flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        style={{ background: WHITE }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 h-14 flex-shrink-0"
          style={{ backgroundColor: RED, borderBottom: `2px solid ${GOLD}` }}
        >
          <span className="font-cinzel text-white font-bold text-lg">COEP</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded transition-colors"
            style={{ color: WHITE }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto">
          {NAV_ITEMS.map((item, idx) => (
            <div key={item.label} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              <button
                type="button"
                className="w-full flex items-center justify-between px-5 py-4 typo-nav text-left transition-colors"
                style={{ color: DARK_GREY }}
                onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#F2F2F2"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = ""; }}
              >
                <span>{item.label}</span>
                {item.links.length > 0 && (
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 flex-shrink-0 transition-transform duration-200",
                      expandedIdx === idx ? "rotate-180" : "",
                    )}
                    style={{ color: GOLD }}
                  />
                )}
              </button>
              {expandedIdx === idx && item.links.length > 0 && (
                <div style={{ backgroundColor: "#F3F4F6", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                  {item.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href as "/"}
                      className="block px-8 py-3 typo-footer-body transition-colors"
                      style={{ color: "#555" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = RED; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "#555"; }}
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 flex-shrink-0" style={{ borderTop: `2px solid ${GOLD}` }}>
          <a
            href="https://admissions.coeptech.ac.in"
            target="_blank"
            rel="noreferrer"
            className="typo-btn w-full flex items-center justify-center h-11 rounded transition-colors"
            style={{ backgroundColor: RED, color: WHITE }}
          >
            Apply Now →
          </a>
        </div>
      </nav>
    </>
  );
}

/* ─── Main Header ────────────────────────────────────────────────── */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top White Quick-links Ribbon */}
      <QuickLinksRibbon />

      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full"
        style={{
          boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.15)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
        data-testid="site-header"
      >
        {/* Black Sub-ribbon */}
        <SubRibbon />

        {/* White Logo Bar */}
        <LogoBar collapsed={scrolled} />

        {/* Dark Nav Bar */}
        <DesktopNav />

        {/* Mobile header bar */}
        <div
          className="flex items-center justify-between px-4 h-14 lg:hidden"
          style={{ backgroundColor: WHITE, borderBottom: `2px solid ${GOLD}` }}
        >
          <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
            <img
              src="/assets/coep-logo-golden.jpg"
              alt="COEP"
              className="h-9 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <div>
              <span className="font-cinzel font-bold text-base">
                <span style={{ color: RED }}>COEP</span>{" "}
                <span style={{ color: BLACK, fontSize: "0.8rem" }}>Tech</span>
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="w-10 h-10 flex items-center justify-center rounded"
            style={{ color: DARK_GREY }}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

export default Header;
