import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import profileImg from "@/assets/profile.jpg";
import profileWebp from "@/assets/profile.webp";
import { ArrowRight, Github, Linkedin, ExternalLink, Mail, FileText } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/animations";
import { PROFILE, PROFILE_LINKS, type ProfileLinks } from "@/lib/profile";

const headlineLines = [
  "I build full-stack applications,",
  "practise algorithms, and turn",
  "data into insights.",
];

interface HeroProps {
  links?: ProfileLinks;
}

const Hero = ({ links = PROFILE_LINKS }: HeroProps) => {
  const prefersReducedMotion = useReducedMotion();
  const photoControls = useAnimationControls();
  const handlePhotoClick = () => {
    if (prefersReducedMotion) return;
    photoControls.start({
      rotate: [0, -6, 6, -3, 0],
      scale: [1, 1.06, 1.06, 1.03, 1],
      y: [0, -10, -10, -4, 0],
      transition: { duration: 0.8, ease: "easeInOut" },
    });
  };

  const socialLinks = [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "LeetCode", href: links.leetcode },
    { label: "GeeksforGeeks", href: links.geeksforgeeks },
    { label: "Codeforces", href: links.codeforces },
    { label: "Codolio", href: links.codolio },
  ];

  return (
    <motion.section
      id="top"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Identity metadata */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-mono text-xs md:text-[13px] text-[#525760]"
            >
              {PROFILE.branch} · {PROFILE.college}
            </motion.p>

            {/* Balanced 3-line display headline */}
            <h1
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.06] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.95rem, 3.1vw, 3rem)" }}
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-0.5">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.14 + i * 0.08,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting description derived from central stats */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE }}
              className="max-w-[58ch] text-base md:text-lg leading-relaxed text-[#525760]"
            >
              Hi, I&apos;m {PROFILE.name}. Winner of AWS Builder Center HackOn 6.0. I build full-stack systems with Python, Flask and MySQL, deploy them on AWS, and sharpen my DSA in C++. Preparing for software engineering and data internships.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.52, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 shadow-sm"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-white px-5 py-2.5 text-sm font-medium text-[#121417] hover:border-[#2457E6] hover:text-[#2457E6] active:scale-[0.98] transition-all duration-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-white px-5 py-2.5 text-sm font-medium text-[#121417] hover:border-[#2457E6] hover:text-[#2457E6] active:scale-[0.98] transition-all duration-200"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </motion.div>

            {/* Social & Coding Profiles */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.62, ease: EDITORIAL_EASE }}
              className="pt-5 border-t border-[rgba(18,20,23,0.10)]"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#525760] hover:text-[#2457E6] transition-colors duration-200"
                  >
                    {item.label === "GitHub" && <Github className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label === "LinkedIn" && <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />}
                    {item.label !== "GitHub" && item.label !== "LinkedIn" && (
                      <ExternalLink
                        className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column: portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(14% 0% 0% 0%)", scale: 1.02 }
              }
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EDITORIAL_EASE }}
              className="w-full max-w-[300px] rounded-xl border border-[rgba(18,20,23,0.12)] bg-white p-3.5 shadow-[0_18px_48px_-16px_rgba(18,20,23,0.10)]"
            >
              <motion.div
                role="button"
                tabIndex={0}
                aria-label="Animate profile photo"
                onClick={handlePhotoClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handlePhotoClick();
                  }
                }}
                animate={photoControls}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="aspect-[483/717] cursor-pointer overflow-hidden rounded-lg bg-[#E8E5DD] outline-none focus-visible:ring-2 focus-visible:ring-[#2457E6]"
              >
                <picture>
                  <source srcSet={profileWebp} type="image/webp" />
                  <img
                    src={profileImg}
                    alt="Purva Nigade — Information Technology student at WCE Sangli"
                    width={966}
                    height={1434}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    loading="eager"
                    decoding="sync"
                  />
                </picture>
              </motion.div>
              <div className="mt-3.5 flex items-center justify-between px-1 font-mono text-xs text-[#525760]">
                <span className="font-medium text-[#121417]">{PROFILE.collegeShort}</span>
                <span>Information Technology</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
