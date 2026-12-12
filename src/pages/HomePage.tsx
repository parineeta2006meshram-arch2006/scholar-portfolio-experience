import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Layers, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ASSETS,
  MEDIA_EVENTS,
  PROFESSOR_PROFILE,
  PUBLICATIONS,
  RESEARCH_THEMES,
  COURSES_TAUGHT,
} from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { EASE_EDITORIAL, HairlineRule, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeThemeIndex, setActiveThemeIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const selectedTheme = RESEARCH_THEMES[activeThemeIndex];
  const featuredPubs = PUBLICATIONS.slice(0, 4);
  const latestNews = MEDIA_EVENTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. DRAMATIC EDITORIAL HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#151215] text-[#F5F2EB] border-b border-white/10"
      >
        {/* Layered Abstract Burgundy & Charcoal Background with subtle parallax */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: bgY }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <img
            src={ASSETS.heroAbstract}
            alt=""
            className="w-full h-full object-cover opacity-55 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#161215]/95 via-[#3B0D17]/65 to-[#141114]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141114] via-transparent to-[#141114]/45" />
        </motion.div>

        {/* Fine Architectural SVG Grid Overlay */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="hero-arch-grid" width="96" height="96" patternUnits="userSpaceOnUse">
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke="#F5F2EB" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-arch-grid)" />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Monochrome Professor Portrait with Editorial Framing */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, clipPath: 'inset(8% 0% 0% 0%)', y: 18 }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
              transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none w-full"
            >
              {/* Decorative architectural offset border behind portrait */}
              <div
                className="hidden sm:block absolute -top-3 -left-3 right-5 bottom-5 border border-[#C83E4D]/55 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative bg-[#1E1A1D] p-2 sm:p-3 border border-white/15 shadow-2xl">
                <EditorialImage
                  src={ASSETS.portrait}
                  alt="Monochrome editorial portrait of Prof. Ananya Kulkarni in studio lighting"
                  aspectClass="aspect-[3/4]"
                  priority
                  className="grayscale contrast-[1.08] hover:scale-[1.02]"
                />
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] font-mono text-[#CFC9C2]">
                  <span>FIG. 01 · FACULTY PORTRAIT (DEMO)</span>
                  <span className="text-[#E88D97]">35MM ARCHIVE</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Typography, Designation, Intro & Primary CTA */}
            <div className="lg:col-span-7 space-y-7 lg:pl-4">
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
                className="text-xs sm:text-sm font-mono tracking-[0.12em] text-[#E88D97]"
              >
                {PROFESSOR_PROFILE.institutionNote}
              </motion.p>

              <div className="space-y-3">
                <MaskedHeading
                  as="h1"
                  delay={0.18}
                  className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] tracking-tight text-white font-semibold"
                >
                  {PROFESSOR_PROFILE.name}
                </MaskedHeading>
                <MaskedHeading
                  as="h2"
                  delay={0.28}
                  className="font-serif italic text-xl sm:text-2xl lg:text-3xl text-[#E5DFD7] font-normal"
                >
                  {PROFESSOR_PROFILE.designation}
                </MaskedHeading>
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: 'left' }}
                className="h-px w-28 bg-[#C83E4D]"
                aria-hidden="true"
              />

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: EASE_EDITORIAL }}
                className="space-y-4 max-w-2xl"
              >
                <p className="text-base sm:text-lg text-[#EDE8E1] leading-relaxed font-normal">
                  {PROFESSOR_PROFILE.heroStatement}
                </p>
                <p className="text-sm sm:text-base text-[#BEB7AE] leading-relaxed">
                  {PROFESSOR_PROFILE.heroSubtext}
                </p>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.48, ease: EASE_EDITORIAL }}
                className="flex flex-wrap items-center gap-5 pt-2"
              >
                <Link
                  to="/research"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#8B1E32] hover:bg-[#A82840] text-white text-sm font-medium tracking-wide transition-colors duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore My Work</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 py-3 text-sm font-medium text-[#E5DFD7] hover:text-white border-b border-white/30 hover:border-[#E88D97] transition-colors min-h-[44px]"
                >
                  <span>Academic Biography</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR-COLUMN ACADEMIC INDEX STRIP (below hero split) */}
      <section className="bg-[#F2EFE9] dark:bg-[#19171B] border-b border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { num: '03', label: 'Core Research Themes', sub: 'Civic & Archival Labs', to: '/research' },
              { num: '06', label: 'Sample Publications', sub: 'Monographs & Articles', to: '/publications' },
              { num: '04', label: 'Studio & Seminar Courses', sub: 'Graduate & Undergraduate', to: '/teaching' },
              { num: '05', label: 'Keynotes & Dispatches', sub: 'Symposia & Workshops', to: '/media' },
            ].map((stat, idx) => (
              <Link
                key={stat.label}
                to={stat.to}
                className="group flex flex-col justify-between py-2 border-t-2 border-transparent hover:border-[#8B1E32] dark:hover:border-[#C83E4D] transition-colors"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#8B1E32] dark:text-[#E88D97]">
                    {stat.num}
                  </span>
                  <span className="font-mono text-xs text-[#78716C] dark:text-[#8E8880]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F3EFEA] group-hover:text-[#8B1E32] dark:group-hover:text-[#E88D97] transition-colors">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">{stat.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROFESSOR INTRODUCTION & EDITORIAL PULL-QUOTE */}
      <section className="py-16 sm:py-24 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                01 · SCHOLARLY PRACTICE
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white leading-tight">
                Where civic infrastructure meets archival craft
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <p className="text-base sm:text-lg leading-relaxed text-[#292524] dark:text-[#E5E0D8] max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#8B1E32] dark:first-letter:text-[#E88D97]">
                Contemporary cities are increasingly governed through opaque streams of telemetry,
                automated triage models, and silent classification grids. My demonstration research
                practice studies how communities, historians, and designers can re-introduce tactile
                deliberation and interpretive nuance into public computation.
              </p>

              <div className="py-6 border-y border-[#D6D0C6] dark:border-[#2E2A31]">
                <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[26px] leading-snug text-[#1C1917] dark:text-[#F5F2EB]">
                  “An equitable city does not merely optimize data pipelines—it preserves the right
                  of citizens to read, question, and co-author the instruments that measure them.”
                </blockquote>
                <p className="mt-3 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                  Excerpt · Sample Inaugural Lecture Note (2024)
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. FEATURED RESEARCH (Interactive Split Showcase) */}
      <section className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#171519] border-y border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                02 · FEATURED RESEARCH
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Inquiry Themes & Studio Lab
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Explore All Research</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Interactive Selector Column */}
            <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#D6D0C6] dark:divide-[#2E2A31] border-y border-[#D6D0C6] dark:border-[#2E2A31]">
              {RESEARCH_THEMES.map((theme, idx) => {
                const isSelected = idx === activeThemeIndex;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setActiveThemeIndex(idx)}
                    className={`text-left py-6 px-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E32] ${
                      isSelected
                        ? 'bg-white dark:bg-[#211E24]'
                        : 'hover:bg-white/60 dark:hover:bg-[#1D1A1F]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#8B1E32] dark:text-[#E88D97]">
                        Theme {theme.index} · {theme.activeGrants}
                      </span>
                      <Compass
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isSelected
                            ? 'text-[#8B1E32] dark:text-[#E88D97] rotate-45'
                            : 'text-[#78716C]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-white mt-2">
                      {theme.title}
                    </h3>
                    <p className="text-sm text-[#57534E] dark:text-[#B3ACA3] mt-2 leading-relaxed">
                      {theme.description}
                    </p>
                    <p className="mt-3 text-xs font-mono text-[#78716C] dark:text-[#9A938B]">
                      Methods: {theme.methods.join(' · ')}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Visual Dossier Panel */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 sm:p-8">
              <EditorialImage
                src={ASSETS.researchLab}
                alt="Architectural urban topology models and translucent vellum overlays on studio table"
                aspectClass="aspect-[4/3]"
                caption={`Fig. 02 — Studio apparatus supporting ${selectedTheme.title}`}
              />
              <div className="mt-6 pt-6 border-t border-[#E5E0D8] dark:border-[#2E2A31] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                    Active Theme Focus
                  </p>
                  <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-white mt-0.5">
                    {selectedTheme.subtitle}
                  </p>
                </div>
                <Link
                  to="/research"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1C1917] dark:bg-[#8B1E32] text-white hover:bg-[#8B1E32] dark:hover:bg-[#A82840] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED PUBLICATIONS INDEX */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                03 · SELECTED PUBLICATIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Monographs, Essays & Papers
              </h2>
            </div>
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Complete Bibliography</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <HairlineRule />

          <div className="divide-y divide-[#D6D0C6] dark:divide-[#2E2A31]">
            {featuredPubs.map((pub) => (
              <ScrollReveal key={pub.id}>
                <Link
                  to="/publications"
                  className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-[#F2EFE9]/60 dark:hover:bg-[#1A181D] px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors duration-200"
                >
                  <div className="md:col-span-2 flex items-center gap-3 font-mono text-xs text-[#57534E] dark:text-[#A8A29E] tabular-nums">
                    <span className="text-[#8B1E32] dark:text-[#E88D97] font-medium">
                      {pub.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.type}</span>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1C1917] dark:text-white group-hover:text-[#8B1E32] dark:group-hover:text-[#E88D97] transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mt-1.5">
                      {pub.venue}
                    </p>
                  </div>
                  <div className="md:col-span-3 flex md:justify-end items-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1C1917] dark:text-[#E5E0D8] group-hover:translate-x-1 transition-transform">
                      <span>Read Abstract</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TEACHING HIGHLIGHTS & ACADEMIC ACHIEVEMENTS */}
      <section className="py-16 sm:py-24 bg-[#181619] text-[#F5F2EB] border-y border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Teaching Highlights */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-mono tracking-widest text-[#E88D97]">
                  04 · TEACHING HIGHLIGHTS
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2">
                  Seminars & Studio Pedagogy
                </h2>
              </div>

              <div className="space-y-6 divide-y divide-white/10 border-t border-white/10">
                {COURSES_TAUGHT.slice(0, 3).map((course) => (
                  <div key={course.code} className="pt-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#CFC9C2]">
                      <span className="text-[#E88D97]">{course.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.credits}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-white">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#B3ACA3] leading-relaxed max-w-2xl">
                      {course.summary}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/teaching"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#E88D97] hover:text-white transition-colors"
              >
                <span>Inspect Full Course Syllabi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Academic Achievements Ledger (Sample Demonstration Milestones) */}
            <div className="lg:col-span-5 bg-[#211E24] border border-white/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono tracking-wider text-[#E88D97]">
                  SAMPLE ACADEMIC MILESTONES
                </span>
                <Layers className="w-4 h-4 text-[#E88D97]" aria-hidden="true" />
              </div>

              <ul className="space-y-5 text-sm">
                <li className="space-y-1">
                  <p className="font-mono text-xs text-[#A8A29E] tabular-nums">2025 · DEMONSTRATION HONOUR</p>
                  <p className="font-serif text-lg text-white">
                    Distinguished Studio Teaching Citation (Sample Award)
                  </p>
                  <p className="text-xs text-[#B3ACA3]">
                    Recognized for integrating tactile field mapping into graduate infrastructure curricula.
                  </p>
                </li>
                <li className="space-y-1 pt-4 border-t border-white/10">
                  <p className="font-mono text-xs text-[#A8A29E] tabular-nums">2024 · SAMPLE GRANT</p>
                  <p className="font-serif text-lg text-white">
                    Principal Investigator — Civic Epistemology Collective
                  </p>
                  <p className="text-xs text-[#B3ACA3]">
                    Illustrative three-year multi-campus seed grant for open hydrological documentation.
                  </p>
                </li>
                <li className="space-y-1 pt-4 border-t border-white/10">
                  <p className="font-mono text-xs text-[#A8A29E] tabular-nums">2023 · VISITING LECTURESHIP</p>
                  <p className="font-serif text-lg text-white">
                    Invited Colloquium Speaker — Archival Design Futures
                  </p>
                  <p className="text-xs text-[#B3ACA3]">
                    Sample public symposium keynote on vernacular typography and urban memory.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS & MEDIA DISPATCHES */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                05 · LATEST MEDIA & NEWS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Conferences, Workshops & Press
              </h2>
            </div>
            <Link
              to="/media"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>All Dispatches</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead News Story */}
            <ScrollReveal className="lg:col-span-6 space-y-4">
              <EditorialImage
                src={latestNews[0].image || ASSETS.lectureHall}
                alt="University lecture hall with architectural spotlighting"
                aspectClass="aspect-[16/9]"
              />
              <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                <span className="text-[#8B1E32] dark:text-[#E88D97]">{latestNews[0].category}</span>
                <span aria-hidden="true">·</span>
                <span>{latestNews[0].date}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white leading-snug">
                {latestNews[0].title}
              </h3>
              <p className="text-sm text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                {latestNews[0].summary}
              </p>
            </ScrollReveal>

            {/* Secondary News List */}
            <div className="lg:col-span-6 divide-y divide-[#D6D0C6] dark:divide-[#2E2A31] border-y border-[#D6D0C6] dark:border-[#2E2A31]">
              {latestNews.slice(1).map((item) => (
                <ScrollReveal key={item.id} className="py-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    <span className="text-[#8B1E32] dark:text-[#E88D97]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                    {item.summary}
                  </p>
                </ScrollReveal>
              ))}
              <div className="py-5 flex items-center justify-between">
                <span className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                  Demonstration Events Archive
                </span>
                <Link
                  to="/media"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline"
                >
                  <span>Browse Full Calendar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CALL-TO-ACTION BANNER */}
      <section className="py-16 sm:py-20 bg-[#731627] dark:bg-[#59101E] text-white border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#F4C7CD]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>COLLABORATIONS · KEYNOTES · DOCTORAL MENTORSHIP</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              Initiate an academic dialogue or research partnership
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              For speaking invitations, visiting studio critiques, or interdisciplinary research
              enquiries, submit a structured note via the academic contact page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#1C1917] hover:bg-[#FAF8F5] text-sm font-semibold transition-colors min-h-[44px]"
            >
              <span>Open Enquiry Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="https://www.dypcoei.edu.in/incubation-centre/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/35 text-white hover:bg-white/10 text-sm font-medium transition-colors min-h-[44px]"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>DYPCOEI Incubation Centre</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
