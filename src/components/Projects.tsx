import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { PROFILE_LINKS } from "@/lib/profile";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/animations";
import homematchImg from "@/assets/projects/homematch.webp";
import ecommerceImg from "@/assets/projects/ecommerce.webp";
import chatbotImg from "@/assets/projects/chatbot.webp";
import dsaImg from "@/assets/projects/dsa.webp";

interface ProjectItem {
  number: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  highlights: string[];
  tech: string[];
  repo: string;
  image: string;
  imageAlt: string;
  caption: string;
}

// Repos without a confirmed direct URL point to the GitHub repositories tab.
const REPOS_TAB = `${PROFILE_LINKS.github}?tab=repositories`;

const projects: ProjectItem[] = [
  {
    number: "01",
    name: "HomeMatch",
    category: "Domestic Worker Platform",
    role: "Lead Developer · Feb 2026 – Present",
    summary:
      "Location-based domestic worker discovery and hiring platform with customer, worker, and admin workflows, deployed on AWS.",
    highlights: [
      "Flask app using SQLAlchemy and MySQL for application data management",
      "Booking and worker-management workflows with database-level constraints and row-level locking to prevent duplicate and conflicting bookings",
      "Transaction handling with deadlock/timeout retries and FIFO request processing for concurrent bookings",
      "NumPy-based ML components for worker matching, salary estimation, acceptance prediction, and worker segmentation",
      "Containerized with Docker, served via Gunicorn and WSGI, deployed on AWS EC2 and RDS",
    ],
    tech: ["Python", "Flask", "SQLAlchemy", "MySQL", "JavaScript", "NumPy", "Docker", "Gunicorn", "AWS EC2", "AWS RDS", "Git"],
    repo: REPOS_TAB,
    image: homematchImg,
    imageAlt: "HomeMatch domestic worker platform on desktop and mobile",
    caption: "Project preview · HomeMatch",
  },
  {
    number: "02",
    name: "E-Commerce Sales & Customer Analytics",
    category: "Data Analytics · Business Intelligence",
    role: "Data Analyst · Aug 2026",
    summary:
      "Sales and customer trend analysis with SQL insights and an interactive Power BI dashboard communicating business KPIs.",
    highlights: [
      "Processed and analyzed e-commerce datasets with Python, Pandas, and NumPy to identify sales and customer trends",
      "SQL queries to evaluate product performance, regional sales, and profitability metrics",
      "Matplotlib visualizations and an interactive Power BI dashboard presenting business KPIs and insights",
    ],
    tech: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib", "Power BI"],
    repo: REPOS_TAB,
    image: ecommerceImg,
    imageAlt: "E-Commerce Analytics project cover",
    caption: "Project preview · E-Commerce Analytics",
  },
  {
    number: "03",
    name: "AI Chatbot",
    category: "Artificial Intelligence · Applications",
    role: "Personal project",
    summary: "Conversational interface with a smart chatbot workflow and application logic.",
    highlights: [
      "Conversational interface that turns user intent into replies",
      "Chatbot workflow and application logic built in Python",
    ],
    tech: ["Python", "AI", "Conversational UI", "Workflow"],
    repo: `${PROFILE_LINKS.github}/AI-Chatbot-Code-project-`,
    image: chatbotImg,
    imageAlt: "AI Chatbot project cover",
    caption: "Project preview · AI Chatbot",
  },
  {
    number: "04",
    name: "DSA Problem Solving",
    category: "C++ · Data Structures & Algorithms",
    role: "100+ commits",
    summary:
      "C++ repositories implementing data structures and algorithms, with regular practice on DSA, Greedy, and Bit Manipulation.",
    highlights: [
      "Arrays, binary search, strings, hashing, and linked lists",
      "Bit manipulation, greedy, stack & queue, and tries",
      "Dynamic programming and graphs",
    ],
    tech: ["C++", "DSA", "DP", "Graphs", "Tries"],
    repo: `${PROFILE_LINKS.github}/DSA`,
    image: dsaImg,
    imageAlt: "C++ DSA problem solving project cover",
    caption: "Project preview · DSA in C++",
  },
];

const ProjectRow = ({ project: p }: { project: ProjectItem }) => {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      className="grid grid-cols-1 items-center gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-14 border-b border-[rgba(40,34,23,0.10)] last:border-b-0"
    >
      {/* Image frame */}
      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-[rgba(40,34,23,0.10)] bg-white p-3 md:p-4 shadow-[0_10px_32px_rgba(40,34,23,0.05)]">
          <motion.div
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={`${open ? "Hide" : "Show"} details for ${p.name}`}
            onClick={() => setOpen((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen((v) => !v);
              }
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : open
                  ? { scale: 1.025, rotate: -1.2, y: -6 }
                  : { scale: 1, rotate: 0, y: 0 }
            }
            whileHover={prefersReducedMotion ? undefined : { scale: open ? 1.025 : 1.012 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`aspect-[1.65/1] cursor-pointer overflow-hidden rounded-xl border bg-[#FAF9F5] outline-none focus-visible:ring-2 focus-visible:ring-[#2457E6] ${
              open
                ? "border-[#2457E6]/50 shadow-[0_18px_40px_-12px_rgba(36,87,230,0.30)]"
                : "border-[rgba(40,34,23,0.10)]"
            }`}
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
          <div className="mt-3 flex items-center justify-between gap-3 px-1 font-mono text-xs text-[#68645D]">
            <span className="truncate">{open ? "Click photo to hide details" : "Click photo to view details"}</span>
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-[#2457E6] hover:underline"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-center gap-3 font-mono text-xs md:text-[13px]">
          <span className="font-semibold text-[#2457E6]">{p.number}</span>
          <span aria-hidden="true" className="text-[#68645D]/60">/</span>
          <span className="font-medium text-[#68645D]">{p.category}</span>
        </div>

        <div>
          <h3
            className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1C19]"
            style={{ fontSize: "clamp(1.9rem, 3.2vw, 3rem)" }}
          >
            {p.name}
          </h3>
          <p className="mt-2 font-mono text-xs text-[#68645D]">{p.role}</p>
        </div>

        <p className="text-base md:text-lg leading-relaxed text-[#68645D]">{p.summary}</p>

        <div className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-[rgba(40,34,23,0.10)] bg-white px-3 py-1.5 font-mono text-xs md:text-[13px] text-[#1D1C19]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 shadow-sm"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 font-mono text-sm font-medium text-[#1D1C19] hover:text-[#2457E6] transition-colors"
          >
            Key Highlights
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <ul className="space-y-2 border-l-2 border-[#2457E6]/40 pl-4 pt-1 text-[15px] leading-relaxed text-[#68645D]">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="border-b border-[rgba(40,34,23,0.10)] bg-[#FAF7F0] text-[#1D1C19]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-4 border-b border-[rgba(40,34,23,0.10)]"
        >
          <div className="pb-8">
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              02 / Selected Work
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-[#1D1C19] leading-[1.06]"
              style={{ fontSize: "clamp(2.35rem, 4vw, 3.375rem)" }}
            >
              Selected Projects
            </h2>
          </div>
          <p className="max-w-[46ch] pb-8 text-base text-[#68645D] leading-relaxed">
            Full-stack and cloud deployment, data analytics, AI, and DSA work.
          </p>
        </motion.div>

        <div>
          {projects.map((p) => (
            <ProjectRow key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
