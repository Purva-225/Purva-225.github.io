import { useState, useEffect, useCallback } from "react";
import { PROFILE } from "@/lib/profile";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";

type NavItemId = "home" | "work" | "about" | "skills" | "contact";

const SECTION_TO_NAV: ReadonlyArray<{ sectionId: string; navId: NavItemId }> = [
  { sectionId: "top", navId: "home" },
  { sectionId: "coding-profiles", navId: "home" },
  { sectionId: "projects", navId: "work" },
  { sectionId: "about", navId: "about" },
  { sectionId: "skills", navId: "skills" },
  { sectionId: "contact", navId: "contact" },
];

const Navbar = () => {
  const [activeNav, setActiveNav] = useState<NavItemId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const prefersReducedMotion = useReducedMotion();

  const updateScrollSpy = useCallback(() => {
    setScrolled(window.scrollY > 16);

    if (!isHome) return;

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;
    if (nearBottom && document.getElementById("contact")) {
      setActiveNav("contact");
      return;
    }

    const triggerOffset = 140;
    let current: NavItemId = "home";

    for (const entry of SECTION_TO_NAV) {
      const el = document.getElementById(entry.sectionId);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerOffset) {
        current = entry.navId;
      }
    }

    setActiveNav(current);
  }, [isHome]);

  useEffect(() => {
    if (isHome) {
      if (location.hash === "#projects") setActiveNav("work");
      else if (location.hash === "#about") setActiveNav("about");
      else if (location.hash === "#skills") setActiveNav("skills");
      else if (location.hash === "#contact") setActiveNav("contact");
      else updateScrollSpy();
    }

    window.addEventListener("scroll", updateScrollSpy, { passive: true });
    window.addEventListener("resize", updateScrollSpy, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollSpy);
      window.removeEventListener("resize", updateScrollSpy);
    };
  }, [isHome, location.hash, updateScrollSpy]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    navId: NavItemId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveNav(navId);

    if (isHome) {
      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/${href}`);
      setTimeout(() => {
        if (href === "#top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  const orderedItems = [
    { id: "home" as const, label: "Home", type: "anchor" as const, href: "#top" },
    { id: "work" as const, label: "Work", type: "anchor" as const, href: "#projects" },
    { id: "about" as const, label: "About", type: "anchor" as const, href: "#about" },
    { id: "skills" as const, label: "Skills", type: "anchor" as const, href: "#skills" },
    { id: "contact" as const, label: "Contact", type: "anchor" as const, href: "#contact" },
  ];

  const resolvedActive: NavItemId | null = isHome ? activeNav : null;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[rgba(40,34,23,0.12)] text-[#1D1C19]"
          : "bg-[#FAF9F5]/85 backdrop-blur-sm border-b border-[rgba(40,34,23,0.06)] text-[#1D1C19]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1280px] items-center justify-between px-6 md:px-10 py-3.5"
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            setActiveNav("home");
          }}
          className="font-display text-base md:text-lg font-bold tracking-tight text-[#1D1C19] hover:text-[#2457E6] transition-colors"
        >
          Purva Nigade
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-7">
          {orderedItems.map((item) => {
            const isActive = resolvedActive === item.id;
            return (
              <a
                key={item.id}
                href={`/${item.href}`}
                onClick={(e) => handleSectionClick(e, item.href, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#1D1C19]"
                    : "text-[#68645D] hover:text-[#1D1C19]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "nav-active-underline"}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2457E6]"
                  />
                )}
              </a>
            );
          })}

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(40,34,23,0.14)] bg-white px-3.5 py-1.5 text-sm font-medium text-[#1D1C19] hover:border-[#2457E6] hover:text-[#2457E6] transition-colors"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-md border border-[rgba(40,34,23,0.14)] bg-[#FFFEFA] p-2 text-[#1D1C19] hover:border-[#2457E6] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[rgba(40,34,23,0.12)] bg-[#FAF9F5] px-6 py-5"
        >
          <div className="flex flex-col gap-3">
            {orderedItems.map((item) => {
              const isActive = resolvedActive === item.id;
              return (
                <a
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={(e) => handleSectionClick(e, item.href, item.id)}
                  className={`py-1.5 text-sm font-medium transition-colors ${
                    isActive ? "text-[#2457E6]" : "text-[#68645D] hover:text-[#1D1C19]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 text-sm font-medium text-[#2457E6]"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
