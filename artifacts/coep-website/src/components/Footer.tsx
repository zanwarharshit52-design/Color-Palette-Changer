import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import type { MouseEvent } from "react";

const FOOTER_BG = "linear-gradient(160deg, #101D6B 0%, #1A2FC9 45%, #101D6B 100%)";
const GOLD = "#B8860B";
const BRIGHT_WHITE = "rgba(255,255,255,0.95)";
const MUTED_WHITE = "rgba(255,255,255,0.82)";

const TEXT_SHADOW = "0 1px 3px rgba(0,0,0,0.55)";
const HEADING_SHADOW = "0 2px 8px rgba(0,0,0,0.60), 0 1px 2px rgba(0,0,0,0.40)";
const GOLD_SHADOW = "0 1px 6px rgba(0,0,0,0.50)";

const quickLinks = [
  { label: "About COEP", href: "/about-us/about-university" },
  { label: "Administration", href: "/administration" },
  { label: "Admissions", href: "/admissions" },
  { label: "Academics", href: "/academics" },
  { label: "Research", href: "/research" },
  { label: "Campus Life", href: "/student-life" },
  { label: "Facilities", href: "/facilities" },
  { label: "Placements", href: "/placements" },
];

const importantLinks = [
  { label: "NIRF Ranking", href: "https://www.nirfindia.org/", external: true },
  { label: "NAAC", href: "https://www.naac.gov.in/", external: true },
  { label: "IQAC", href: "#", external: false },
  { label: "Alumni Portal", href: "#", external: false },
  { label: "MIS Student Login", href: "#", external: false },
  { label: "RTI (Right to Info)", href: "#", external: false },
  { label: "Anti-Ragging", href: "#", external: false },
  { label: "Grievance Cell", href: "#", external: false },
];

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/school/coep-technological-university/", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/coeptech", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/coeptech", label: "Twitter" },
  { icon: Youtube, href: "https://www.youtube.com/@coeptechpune", label: "YouTube" },
  { icon: Instagram, href: "https://www.instagram.com/coeptech/", label: "Instagram" },
];

function setColorGold(e: MouseEvent<HTMLAnchorElement>) { e.currentTarget.style.color = GOLD; }
function setColorMuted(e: MouseEvent<HTMLAnchorElement>) { e.currentTarget.style.color = MUTED_WHITE; }

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="typo-footer-heading uppercase tracking-widest mb-6"
      style={{
        color: GOLD,
        fontWeight: 800,
        borderBottom: "1px solid rgba(184,134,11,0.40)",
        paddingBottom: "0.6rem",
        textShadow: GOLD_SHADOW,
        letterSpacing: "0.12em",
      }}
    >
      {children}
    </h3>
  );
}

function FooterLink({ href, children, ocid, external }: {
  href: string; children: React.ReactNode; ocid?: string; external?: boolean;
}) {
  const style: React.CSSProperties = {
    color: MUTED_WHITE,
    fontWeight: 600,
    textShadow: TEXT_SHADOW,
    transition: "color 0.2s ease",
    lineHeight: "1.6",
  };
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="typo-footer-body" style={style}
        data-ocid={ocid} onMouseEnter={setColorGold} onMouseLeave={setColorMuted}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href as "/"} className="typo-footer-body" style={style}
      data-ocid={ocid} onMouseEnter={setColorGold} onMouseLeave={setColorMuted}>
      {children}
    </Link>
  );
}

function SocialIcon({ icon: Icon, href, label }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  href: string; label: string;
}) {
  function handleEnter(e: MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    el.style.transform = "scale(1.12)";
    el.style.borderColor = GOLD;
    el.style.background = "rgba(184,134,11,0.22)";
    el.style.boxShadow = `0 0 12px rgba(184,134,11,0.45), 0 2px 8px rgba(0,0,0,0.40)`;
    const svg = el.querySelector("svg");
    if (svg) (svg as SVGElement).style.color = GOLD;
  }
  function handleLeave(e: MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    el.style.transform = "scale(1)";
    el.style.borderColor = "rgba(184,134,11,0.35)";
    el.style.background = "rgba(255,255,255,0.07)";
    el.style.boxShadow = "0 1px 4px rgba(0,0,0,0.30)";
    const svg = el.querySelector("svg");
    if (svg) (svg as SVGElement).style.color = "white";
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      className="w-9 h-9 rounded-full flex items-center justify-center"
      style={{
        border: "1px solid rgba(184,134,11,0.35)",
        background: "rgba(255,255,255,0.07)",
        boxShadow: "0 1px 4px rgba(0,0,0,0.30)",
        transition: "transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <Icon className="w-4 h-4 text-white" style={{ transition: "color 0.2s ease" }} />
    </a>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: FOOTER_BG,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
      className="text-white"
      data-testid="site-footer"
    >
      <div className="w-full" style={{ height: "4px", background: `linear-gradient(90deg, #101D6B, #741513, ${GOLD}, #741513, #1A2FC9)`, boxShadow: "0 2px 8px rgba(0,0,0,0.35)" }} aria-hidden="true" />

      <div className="max-w-7xl mx-auto py-16 px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="space-y-5 lg:pr-8" style={{ borderRight: "1px solid rgba(184,134,11,0.18)" }}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex-shrink-0 overflow-hidden"
                style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.50), 0 0 0 2px rgba(184,134,11,0.40)", background: "#fff" }}>
                <img src="/coep-logo.png" alt="COEP" className="w-full h-full object-contain p-0.5"
                  onError={(e) => { e.currentTarget.style.display = "none"; }} />
              </div>
              <p className="typo-footer-heading text-white leading-snug"
                style={{ fontWeight: 800, textShadow: HEADING_SHADOW }}>
                COEP Technological<br />University
              </p>
            </div>

            <p className="text-sm italic leading-relaxed font-cinzel"
              style={{ color: GOLD, fontWeight: 700, textShadow: GOLD_SHADOW, opacity: 1 }}>
              172 Years of Excellence,<br />Innovation &amp; Leadership
            </p>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: GOLD, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }} />
              <p className="typo-footer-body leading-relaxed"
                style={{ color: BRIGHT_WHITE, fontWeight: 600, textShadow: TEXT_SHADOW }}>
                Survey No. 1893-A, Wellesley Rd,<br />
                Shivajinagar, Pune – 411 005,<br />
                Maharashtra, India
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1 flex-wrap">
              {socialLinks.map((s) => (
                <SocialIcon key={s.label} icon={s.icon} href={s.href} label={s.label} />
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <ColHeading>Quick Links</ColHeading>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label} className="flex items-center gap-2">
                  <span style={{ color: GOLD, fontSize: "0.45rem", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }}>▶</span>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <ColHeading>Important Links</ColHeading>
            <ul className="space-y-3">
              {importantLinks.map((link) => (
                <li key={link.label} className="flex items-center gap-2">
                  <span style={{ color: GOLD, fontSize: "0.45rem", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }}>▶</span>
                  <FooterLink href={link.href} external={link.external}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColHeading>Contact &amp; Connect</ColHeading>
            <ul className="space-y-5">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: GOLD, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }} />
                <a href="tel:+912025507201" className="typo-footer-body"
                  style={{ color: MUTED_WHITE, fontWeight: 600, textShadow: TEXT_SHADOW, transition: "color 0.2s" }}
                  onMouseEnter={setColorGold} onMouseLeave={setColorMuted}>+91 20 2550 7201</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: GOLD, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }} />
                <a href="mailto:info@coeptech.ac.in" className="typo-footer-body"
                  style={{ color: MUTED_WHITE, fontWeight: 600, textShadow: TEXT_SHADOW, transition: "color 0.2s" }}
                  onMouseEnter={setColorGold} onMouseLeave={setColorMuted}>info@coeptech.ac.in</a>
              </li>
            </ul>

            <div className="mt-8 rounded-lg overflow-hidden"
              style={{ border: "1px solid rgba(184,134,11,0.30)", boxShadow: "0 4px 16px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2 px-4 py-3" style={{ background: "rgba(255,255,255,0.06)" }}>
                <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: GOLD }} />
                <span className="typo-footer-body" style={{ color: BRIGHT_WHITE, fontWeight: 600, textShadow: TEXT_SHADOW }}>
                  COEP Tech, Shivajinagar, Pune
                </span>
              </div>
              <div className="h-24 flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <a
                  href="https://maps.google.com/?q=COEP+Technological+University+Pune"
                  target="_blank" rel="noopener noreferrer"
                  className="typo-btn text-xs px-4 py-2 rounded-md"
                  style={{
                    background: "rgba(184,134,11,0.16)",
                    color: GOLD,
                    fontWeight: 700,
                    border: "1px solid rgba(184,134,11,0.45)",
                    textShadow: GOLD_SHADOW,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                    transition: "background 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(184,134,11,0.30)";
                    e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.35)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(184,134,11,0.16)";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.25)";
                  }}
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 mb-6 w-full" style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(184,134,11,0.65), transparent)", boxShadow: "0 1px 4px rgba(184,134,11,0.15)" }} aria-hidden="true" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="typo-footer-body text-xs"
            style={{ color: BRIGHT_WHITE, fontWeight: 600, textShadow: TEXT_SHADOW }}>
            © {year} COEP Technological University. All rights reserved.
          </p>
          <p className="typo-footer-body text-xs text-center"
            style={{ color: "rgba(255,255,255,0.72)", fontWeight: 600, textShadow: TEXT_SHADOW }}>
            Autonomous University established 2022 · Est. 1854
          </p>
          <p className="typo-footer-body text-xs"
            style={{ color: GOLD, fontWeight: 700, textShadow: GOLD_SHADOW }}>
            India's First Engineering College
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
