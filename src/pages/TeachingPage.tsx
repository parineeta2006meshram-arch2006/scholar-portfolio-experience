import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ASSETS, COURSES_TAUGHT, CourseItem } from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { EASE_EDITORIAL, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

type CourseFilter = 'All' | CourseItem['level'];

export function TeachingPage() {
  const [levelFilter, setLevelFilter] = useState<CourseFilter>('All');
  const [expandedCode, setExpandedCode] = useState<string>(COURSES_TAUGHT[0].code);

  const visibleCourses =
    levelFilter === 'All'
      ? COURSES_TAUGHT
      : COURSES_TAUGHT.filter((c) => c.level === levelFilter);

  return (
    <div className="w-full">
      {/* Masthead with Lecture Hall visual */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono tracking-widest text-[#E88D97]">
                PEDAGOGY & SYLLABI · SAMPLE CURRICULUM
              </p>
              <MaskedHeading
                as="h1"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08]"
              >
                Teaching Philosophy & Courses
              </MaskedHeading>
              <p className="text-base sm:text-lg text-[#CFC9C2] leading-relaxed max-w-2xl">
                Every seminar and design studio treats inquiry as a shared public craft—uniting
                primary historical texts, hands-on cartography, and constructive critique.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialImage
                src={ASSETS.lectureHall}
                alt="University lecture theater prepared for an evening seminar"
                aspectClass="aspect-[16/9]"
                priority
                caption="Seminar & Lecture Commons (Sample Visual)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology & Specialisations */}
      <section className="py-16 sm:py-24 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                01 · PEDAGOGICAL PILLARS
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-white">
                Subjects & Methodology
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                Specialising in computational humanities, editorial cartography, civic sensing, and
                doctoral manuscript workshops.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Close Archival Reading',
                  body: 'Students dissect municipal ledgers, historical maps, and software documentation side by side before writing a single line of code.',
                },
                {
                  num: '02',
                  title: 'Tactile Prototyping',
                  body: 'Abstract algorithms are tested through physical scale models, printed broadsheets, and field walks with community respondents.',
                },
                {
                  num: '03',
                  title: 'Open Critique Commons',
                  body: 'Structured peer pin-ups train cohorts to articulate sharp, generous critique grounded in evidence and human clarity.',
                },
              ].map((pillar) => (
                <ScrollReveal
                  key={pillar.num}
                  className="bg-[#F2EFE9] dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 space-y-3"
                >
                  <span className="font-mono text-xs text-[#8B1E32] dark:text-[#E88D97]">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                    {pillar.body}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Courses Taught Archive */}
      <section className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#171519] border-y border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                02 · COURSES TAUGHT (SAMPLE SYLLABI)
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Seminars, Studios & Colloquia
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31]">
              {(
                ['All', 'Graduate Seminar', 'Undergraduate Studio', 'Doctoral Colloquium'] as CourseFilter[]
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLevelFilter(tab)}
                  className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                    levelFilter === tab
                      ? 'bg-[#8B1E32] text-white'
                      : 'text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleCourses.map((course) => {
              const isExpanded = expandedCode === course.code;
              return (
                <div
                  key={course.code}
                  className="bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31]"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedCode(isExpanded ? '' : course.code)}
                    className="w-full text-left p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F5] dark:hover:bg-[#26222A] transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                        <span className="text-[#8B1E32] dark:text-[#E88D97] font-semibold">
                          {course.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{course.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.term}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.credits}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-white">
                        {course.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-2 text-xs font-mono text-[#8B1E32] dark:text-[#E88D97] shrink-0">
                      <span>{isExpanded ? 'Hide Syllabus' : 'Inspect Syllabus'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="overflow-hidden border-t border-[#E5E0D8] dark:border-[#2E2A31]"
                      >
                        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-7 space-y-4">
                            <p className="text-sm sm:text-base text-[#292524] dark:text-[#E5E0D8] leading-relaxed">
                              {course.summary}
                            </p>
                            <p className="text-sm text-[#57534E] dark:text-[#B3ACA3]">
                              <strong className="text-[#1C1917] dark:text-white font-medium">
                                Methodology:
                              </strong>{' '}
                              {course.methodology}
                            </p>
                            <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97] pt-1">
                              {course.readingAnchor}
                            </p>
                          </div>

                          <div className="lg:col-span-5 bg-[#FAF8F5] dark:bg-[#19171B] border border-[#E5E0D8] dark:border-[#2E2A31] p-5 space-y-2.5">
                            <p className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                              WEEKLY MODULE SEQUENCE
                            </p>
                            <ul className="space-y-2 text-sm text-[#1C1917] dark:text-[#E5E0D8]">
                              {course.modules.map((mod) => (
                                <li key={mod} className="font-medium">
                                  {mod}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Engagement & Learning Resources */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                03 · STUDENT ENGAGEMENT & RESOURCES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white">
                Open Learning Packets
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                Alongside regular office hours, students have access to sample reading compendia,
                fieldwork ethics checklists, and archival typesetting guides.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#D6D0C6] dark:divide-[#2E2A31] border-y border-[#D6D0C6] dark:border-[#2E2A31]">
              {[
                {
                  title: 'Fieldwork Ethics & Community Consent Protocol (Sample Guide)',
                  format: 'Seminar Primer · 18 Pages',
                },
                {
                  title: 'Archival Broadsheet Grid & Typography Worksheet',
                  format: 'Studio Kit · Sample Reference',
                },
                {
                  title: 'Doctoral Prospectuses: Annotated Structure Examples',
                  format: 'Colloquium Resource · Sample Set',
                },
              ].map((res) => (
                <div
                  key={res.title}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <BookOpen
                      className="w-4 h-4 text-[#8B1E32] dark:text-[#E88D97] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-white">
                        {res.title}
                      </p>
                      <p className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                        {res.format}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline shrink-0"
                  >
                    <span>Request Copy</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
