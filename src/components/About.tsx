import { motion, useReducedMotion } from "framer-motion";
import { Trophy } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION, LEADERSHIP, PROFILE } from "@/lib/profile";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

const focusAreas = [
  { area: "Problem Solving", detail: "Data Structures & Algorithms in C++" },
  { area: "Data & Insights", detail: "Python, Pandas, NumPy, SQL, Power BI" },
  { area: "Software Development", detail: "Web applications and project workflows" },
  { area: "AI & Emerging Tech", detail: "Machine learning, AI, cloud, and cybersecurity" },
];

const direction = [
  "Build consistency in DSA with C++ (daily commits on DSA and Bit Manipulation)",
  "Build end-to-end data analytics projects and interactive dashboards",
  "Explore machine learning and cloud technologies",
  "Contribute to open-source projects",
  "Prepare for software engineering and data internships",
];

const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const label = "font-mono text-xs font-medium text-[#2457E6]";
  const list =
    "divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]";

  return (
    <section id="about" className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 space-y-3"
          >
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              03 / Background
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              About &amp; Background
            </h2>
            <p className="font-mono text-xs text-[#525760]">
              {PROFILE.collegeShort} · {PROFILE.location}
            </p>
          </motion.div>

          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="space-y-4 max-w-[66ch] text-base md:text-[17px] leading-relaxed text-[#525760]"
            >
              <p className="text-[#121417] text-lg md:text-xl font-medium leading-relaxed">
                I&apos;m {PROFILE.name}, studying {PROFILE.branch} at {PROFILE.college}.
              </p>
              <p>
                I build full-stack production systems with React, Node.js, Express, MongoDB, GraphQL, and real-time technologies, with a focus on backend and full-stack engineering, DSA, competitive programming, AI-powered applications, and open source.
              </p>
              <p>
                I enjoy breaking down complex problems, understanding the data behind them, and building solutions that are useful beyond the code itself.
              </p>
            </motion.div>

            <div className="space-y-4">
              <p className={label}>What I&apos;m working on</p>
              <motion.div
                variants={prefersReducedMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className={list}
              >
                {focusAreas.map((item) => (
                  <motion.div
                    key={item.area}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <h3 className="sm:col-span-4 font-display text-base md:text-[17px] font-semibold text-[#121417]">
                      {item.area}
                    </h3>
                    <p className="sm:col-span-8 text-base text-[#525760]">{item.detail}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="space-y-4">
              <p className={label}>Education</p>
              <div className={list}>
                {EDUCATION.map((e) => (
                  <div key={e.school} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-base md:text-[17px] font-semibold text-[#121417]">{e.school}</h3>
                      <p className="mt-1 text-base text-[#525760]">{e.detail}</p>
                    </div>
                    <p className="sm:col-span-3 sm:text-right font-mono text-xs text-[#525760]">{e.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className={label}>Awards &amp; Achievements</p>
              <motion.div
                variants={prefersReducedMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className={list}
              >
                {ACHIEVEMENTS.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <h3 className="sm:col-span-5 flex items-center gap-2 font-display text-base md:text-[17px] font-semibold text-[#121417]">
                      <Trophy className="h-4 w-4 shrink-0 text-[#2457E6]" aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p className="sm:col-span-7 text-base text-[#525760]">{item.result}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="space-y-4">
              <p className={label}>Leadership Experience</p>
              <div className={list}>
                {LEADERSHIP.map((l) => (
                  <div key={l.role + l.org} className="py-5">
                    <h3 className="font-display text-base md:text-[17px] font-semibold text-[#121417]">
                      {l.role} <span className="font-normal text-[#525760]">· {l.org}</span>
                    </h3>
                    <p className="mt-1 text-base text-[#525760]">{l.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className={label}>Current direction</p>
              <ul className="space-y-2 text-base text-[#525760]">
                {direction.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#2457E6] shrink-0" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
