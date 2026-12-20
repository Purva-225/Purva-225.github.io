import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROFILE_LINKS, type ProfileLinks } from "@/lib/profile";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

interface CodingProfilesProps {
  links?: ProfileLinks;
}

const CodingProfiles = ({ links = PROFILE_LINKS }: CodingProfilesProps) => {
  const prefersReducedMotion = useReducedMotion();

  const profiles = [
    {
      name: "LeetCode",
      tag: "DSA Practice",
      handle: "@Purva_Nigade",
      href: links.leetcode,
      note: "Data structures and algorithm problems in C++.",
    },
    {
      name: "GeeksforGeeks",
      tag: "Problem Solving",
      handle: "@purvanizsp6",
      href: links.geeksforgeeks,
      note: "Practice problems and core CS fundamentals.",
    },
    {
      name: "Codeforces",
      tag: "Competitive Programming",
      handle: "@purvanigade67",
      href: links.codeforces,
      note: "Contests and algorithmic problem solving.",
    },
    {
      name: "Codolio",
      tag: "Unified Profile",
      handle: "@Purva_225",
      href: links.codolio,
      note: "All my coding activity in one place.",
    },
  ];

  return (
    <section
      id="coding-profiles"
      aria-label="Coding Profiles"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24 space-y-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="space-y-2.5 pb-10 border-b border-[rgba(18,20,23,0.10)]"
        >
          <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
            01 / Problem Solving
          </p>
          <h2
            className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
            style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
          >
            Coding Profiles
          </h2>
          <p className="max-w-[58ch] text-base md:text-lg text-[#525760] leading-relaxed">
            C++ repositories with 100+ commits covering arrays, binary search, strings, hashing, linked lists, bit manipulation, greedy, stack & queue, tries, dynamic programming, and graphs.
          </p>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {profiles.map((p) => (
            <motion.a
              key={p.name}
              variants={prefersReducedMotion ? undefined : fadeUpItem}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] p-6 md:p-7 hover:bg-white hover:border-[#2457E6]/50 transition-all duration-200"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2457E6]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  {p.tag}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#121417] group-hover:text-[#2457E6] transition-colors">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-[#525760]">{p.note}</p>
              </div>
              <div className="mt-6 flex items-center justify-between font-mono text-xs text-[#525760]">
                <span className="truncate">{p.handle}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#121417] group-hover:text-[#2457E6] transition-colors">
                  View Profile
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;
