import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACADEMIC_TIMELINE, ASSETS, PROFESSOR_PROFILE, TimelineEntry } from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { HairlineRule, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

type TimelineFilter = 'All' | TimelineEntry['category'];

export function AboutPage() {
  const [filter, setFilter] = useState<TimelineFilter>('All');

  const filteredTimeline =
    filter === 'All'
      ? ACADEMIC_TIMELINE
      : ACADEMIC_TIMELINE.filter((item) => item.category === filter);

  return (
    <div className="w-full">
      {/* Editorial Page Header */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono tracking-widest text-[#E88D97]">
                BIOGRAPHY & ACADEMIC JOURNEY · DEMONSTRATION PROFILE
              </p>
              <MaskedHeading
                as="h1"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08]"
              >
                About {PROFESSOR_PROFILE.name}
              </MaskedHeading>
              <p className="text-base sm:text-lg text-[#CFC9C2] max-w-2xl leading-relaxed">
                {PROFESSOR_PROFILE.designation} · {PROFESSOR_PROFILE.department}.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs font-mono text-[#A8A29E]">
                All biographical entries on this demonstration site are illustrative samples ready
                for institutional customization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Reading Canvas + Margin Notes */}
      <section className="py-16 sm:py-24 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Essay Column (70%) */}
            <div className="lg:col-span-8 space-y-12">
              <ScrollReveal className="space-y-6">
                <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                  01 · INTELLECTUAL BIOGRAPHY
                </p>
                <div className="space-y-5 text-base sm:text-[17px] leading-[1.8] text-[#292524] dark:text-[#E5E0D8] max-w-prose">
                  <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#8B1E32] dark:first-letter:text-[#E88D97]">
                    Trained across information design and urban informatics, my scholarly work
                    occupies the borderlands where physical municipal archives meet algorithmic
                    governance. Over more than a decade of studio teaching and field investigation,
                    my focus has remained steady: examining how visualization tools and sensor
                    ledgers shape who gets seen—and who gets heard—in fast-changing cities.
                  </p>
                  <p>
                    Rather than treating technology as an abstract layer floating above civic
                    territory, our laboratory studies infrastructure as material culture. Whether
                    documenting hand-lettered commercial facades along market streets or assembling
                    participatory rainfall models with neighborhood collectives, each enquiry treats
                    design craft as a rigorous mode of humanistic evidence.
                  </p>
                </div>
              </ScrollReveal>

              <HairlineRule />

              {/* Research & Teaching Philosophies side-by-side */}
              <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                    02 · RESEARCH PHILOSOPHY
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-white">
                    Slow Computation & Contestability
                  </h2>
                  <p className="text-sm sm:text-base text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                    Every predictive urban dataset encodes prior human judgments. My research
                    champions open schemas, physical prototypes, and archival counter-narratives so
                    civic stakeholders can inspect assumptions rather than accept automated outputs
                    on faith.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                    03 · TEACHING PHILOSOPHY
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-white">
                    The Seminar as Studio Commons
                  </h2>
                  <p className="text-sm sm:text-base text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                    Great graduate scholarship thrives when close historical reading meets tactile
                    prototyping. In my studios, students pair primary archival research with
                    open-source tooling, learning to critique both code and prose with equal care.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Margin Sidebar (30%) */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
              <EditorialImage
                src={ASSETS.portrait}
                alt="Portrait of Prof. Ananya Kulkarni"
                aspectClass="aspect-[3/4]"
                className="grayscale"
                caption="Margin Fig. 1 — Studio Portrait (Sample Asset)"
              />

              <div className="p-6 bg-[#F2EFE9] dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31] space-y-4">
                <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                  AT A GLANCE (DEMO)
                </p>
                <dl className="space-y-3 text-sm divide-y divide-[#DFD9CE] dark:divide-[#2E2A31]">
                  <div className="pt-1">
                    <dt className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                      PRIMARY DISCIPLINE
                    </dt>
                    <dd className="font-medium text-[#1C1917] dark:text-white mt-0.5">
                      Urban Epistemology & Design Futures
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                      TEACHING FOCUS
                    </dt>
                    <dd className="font-medium text-[#1C1917] dark:text-white mt-0.5">
                      Editorial Cartography · Civic Systems
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                      ADVISING STATUS
                    </dt>
                    <dd className="font-medium text-[#1C1917] dark:text-white mt-0.5">
                      Open to Sample Doctoral Enquiries
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Academic & Educational Timeline */}
      <section className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#171519] border-t border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                04 · CHRONOLOGY
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Academic & Educational Timeline
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter timeline entries"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31]"
            >
              {(['All', 'Appointment', 'Education', 'Fellowship'] as TimelineFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                      filter === tab
                        ? 'bg-[#8B1E32] text-white'
                        : 'text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l border-[#C8BEB0] dark:border-[#36313A] space-y-10">
            {filteredTimeline.map((entry, idx) => (
              <ScrollReveal key={`${entry.year}-${entry.role}`} delay={idx * 0.05} className="relative">
                {/* Timeline node marker */}
                <span
                  className="absolute -left-[29px] sm:-left-[45px] top-1.5 w-2.5 h-2.5 bg-[#8B1E32] dark:bg-[#E88D97] rotate-45"
                  aria-hidden="true"
                />
                <div className="bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    <span className="tabular-nums text-[#8B1E32] dark:text-[#E88D97] font-medium">
                      {entry.year}
                    </span>
                    <span>
                      {entry.category} · {entry.location}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-white mt-2">
                    {entry.role}
                  </h3>
                  <p className="text-sm font-medium text-[#57534E] dark:text-[#CFC9C2] mt-1">
                    {entry.organization}
                  </p>
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed mt-3 max-w-3xl">
                    {entry.summary}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline"
            >
              <span>Proceed to Research Programmes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
