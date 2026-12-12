import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RESEARCH_PROJECTS, RESEARCH_THEMES } from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { HairlineRule, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

export function ResearchPage() {
  const [focusedThemeId, setFocusedThemeId] = useState(RESEARCH_THEMES[0].id);

  const activeTheme =
    RESEARCH_THEMES.find((t) => t.id === focusedThemeId) || RESEARCH_THEMES[0];

  return (
    <div className="w-full">
      {/* Dark Masthead */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="text-xs font-mono tracking-widest text-[#E88D97]">
            RESEARCH AGENDA & STUDIO PROJECTS · DEMONSTRATION LAB
          </p>
          <MaskedHeading
            as="h1"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mt-3 max-w-4xl leading-[1.08]"
          >
            Investigating Civic Computation & Material Archives
          </MaskedHeading>
          <p className="text-base sm:text-lg text-[#CFC9C2] mt-5 max-w-2xl leading-relaxed">
            Our sample research programme bridges qualitative ethnography, cartographic design, and
            open environmental telemetry across three interconnected enquiry streams.
          </p>
        </div>
      </section>

      {/* Interactive Research Taxonomy Diagram + Theme Explorer */}
      <section className="py-16 sm:py-24 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Custom Interactive SVG Triadic Epistemology Diagram */}
            <div className="lg:col-span-6 bg-[#F2EFE9] dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 sm:p-10">
              <div className="flex items-center justify-between text-xs font-mono text-[#57534E] dark:text-[#A8A29E] mb-4">
                <span>INTERACTIVE METHOD MATRIX</span>
                <span>SELECT NODE</span>
              </div>

              <svg
                viewBox="0 0 420 340"
                className="w-full h-auto"
                role="img"
                aria-label="Triadic research methodology diagram linking Civic Algorithms, Archival Cities, and Tactile Pedagogy"
              >
                {/* Connecting Geometric Lines */}
                <line
                  x1="210"
                  y1="62"
                  x2="90"
                  y2="262"
                  stroke="currentColor"
                  className="text-[#C8BEB0] dark:text-[#3A3540]"
                  strokeWidth="1.5"
                />
                <line
                  x1="210"
                  y1="62"
                  x2="330"
                  y2="262"
                  stroke="currentColor"
                  className="text-[#C8BEB0] dark:text-[#3A3540]"
                  strokeWidth="1.5"
                />
                <line
                  x1="90"
                  y1="262"
                  x2="330"
                  y2="262"
                  stroke="currentColor"
                  className="text-[#C8BEB0] dark:text-[#3A3540]"
                  strokeWidth="1.5"
                />
                <circle
                  cx="210"
                  cy="192"
                  r="64"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="4 4"
                  className="text-[#8B1E32]/40 dark:text-[#E88D97]/40"
                />
                <text
                  x="210"
                  y="196"
                  textAnchor="middle"
                  className="fill-[#57534E] dark:fill-[#B3ACA3] text-[10px] font-mono"
                >
                  CIVIC COMMONS
                </text>

                {/* Node 1: Top */}
                <g
                  onClick={() => setFocusedThemeId('civic-algorithms')}
                  className="cursor-pointer"
                >
                  <circle
                    cx="210"
                    cy="62"
                    r="38"
                    className={
                      focusedThemeId === 'civic-algorithms'
                        ? 'fill-[#8B1E32] stroke-white/40'
                        : 'fill-white dark:fill-[#242028] stroke-[#8B1E32] dark:stroke-[#E88D97]'
                    }
                    strokeWidth="2"
                  />
                  <text
                    x="210"
                    y="58"
                    textAnchor="middle"
                    className={`text-[11px] font-mono ${
                      focusedThemeId === 'civic-algorithms'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    01
                  </text>
                  <text
                    x="210"
                    y="74"
                    textAnchor="middle"
                    className={`text-[10px] font-medium ${
                      focusedThemeId === 'civic-algorithms'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    ALGORITHMS
                  </text>
                </g>

                {/* Node 2: Bottom Left */}
                <g
                  onClick={() => setFocusedThemeId('archival-cities')}
                  className="cursor-pointer"
                >
                  <circle
                    cx="90"
                    cy="262"
                    r="38"
                    className={
                      focusedThemeId === 'archival-cities'
                        ? 'fill-[#8B1E32] stroke-white/40'
                        : 'fill-white dark:fill-[#242028] stroke-[#8B1E32] dark:stroke-[#E88D97]'
                    }
                    strokeWidth="2"
                  />
                  <text
                    x="90"
                    y="258"
                    textAnchor="middle"
                    className={`text-[11px] font-mono ${
                      focusedThemeId === 'archival-cities'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    02
                  </text>
                  <text
                    x="90"
                    y="274"
                    textAnchor="middle"
                    className={`text-[10px] font-medium ${
                      focusedThemeId === 'archival-cities'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    ARCHIVES
                  </text>
                </g>

                {/* Node 3: Bottom Right */}
                <g
                  onClick={() => setFocusedThemeId('tactile-pedagogy')}
                  className="cursor-pointer"
                >
                  <circle
                    cx="330"
                    cy="262"
                    r="38"
                    className={
                      focusedThemeId === 'tactile-pedagogy'
                        ? 'fill-[#8B1E32] stroke-white/40'
                        : 'fill-white dark:fill-[#242028] stroke-[#8B1E32] dark:stroke-[#E88D97]'
                    }
                    strokeWidth="2"
                  />
                  <text
                    x="330"
                    y="258"
                    textAnchor="middle"
                    className={`text-[11px] font-mono ${
                      focusedThemeId === 'tactile-pedagogy'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    03
                  </text>
                  <text
                    x="330"
                    y="274"
                    textAnchor="middle"
                    className={`text-[10px] font-medium ${
                      focusedThemeId === 'tactile-pedagogy'
                        ? 'fill-white'
                        : 'fill-[#1C1917] dark:fill-white'
                    }`}
                  >
                    TACTILE
                  </text>
                </g>
              </svg>
            </div>

            {/* Theme Dossier Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap gap-2">
                {RESEARCH_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFocusedThemeId(t.id)}
                    className={`px-3.5 py-2 text-xs font-mono transition-colors min-h-[36px] ${
                      t.id === focusedThemeId
                        ? 'bg-[#8B1E32] text-white'
                        : 'bg-[#F2EFE9] dark:bg-[#1E1B21] text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                    }`}
                  >
                    {t.index}. {t.title.split('&')[0].trim()}
                  </button>
                ))}
              </div>

              <div className="space-y-4 pt-2">
                <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                  THEME {activeTheme.index} · {activeTheme.activeGrants}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white">
                  {activeTheme.title}
                </h2>
                <p className="font-serif italic text-lg text-[#57534E] dark:text-[#CFC9C2]">
                  {activeTheme.subtitle}
                </p>
                <p className="text-base text-[#292524] dark:text-[#E5E0D8] leading-relaxed">
                  {activeTheme.description}
                </p>
                <div className="pt-2">
                  <p className="text-xs font-mono text-[#78716C] dark:text-[#8E8880] mb-2">
                    CORE METHODOLOGIES
                  </p>
                  <p className="text-sm font-medium text-[#1C1917] dark:text-white">
                    {activeTheme.methods.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Research Projects (Alternating Editorial Dossiers) */}
      <section className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#171519] border-y border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div>
            <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
              ONGOING & SAMPLE PROJECTS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
              Studio Initiatives & Fieldwork
            </h2>
          </div>

          <div className="space-y-16">
            {RESEARCH_PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <ScrollReveal
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white dark:bg-[#211E24] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 sm:p-10"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <EditorialImage
                      src={project.image}
                      alt={project.title}
                      aspectClass="aspect-[4/3]"
                      caption={`${project.code} · ${project.year}`}
                    />
                  </div>

                  <div className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                      <span className="text-[#8B1E32] dark:text-[#E88D97] font-medium">
                        {project.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white">
                      {project.title}
                    </h3>

                    <p className="text-xs font-mono text-[#78716C] dark:text-[#9A938B]">
                      Partners: {project.partners}
                    </p>

                    <p className="text-sm sm:text-base text-[#292524] dark:text-[#E5E0D8] leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="pt-3 border-t border-[#E5E0D8] dark:border-[#2E2A31]">
                      <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97] mb-2">
                        KEY DELIVERABLES (SAMPLE)
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#57534E] dark:text-[#CFC9C2]">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#8B1E32] dark:text-[#E88D97] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaborations & Achievements Ledger */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                COLLABORATIONS & OUTPUTS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white">
                Interdisciplinary Networks
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                Our demonstration lab partners across architecture studios, municipal hydrology
                fellows, and campus incubation cohorts to keep scholarly research grounded in real
                public craft.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline"
                >
                  <span>Propose a Research Collaboration</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HairlineRule />
              <dl className="divide-y divide-[#D6D0C6] dark:divide-[#2E2A31]">
                {[
                  {
                    title: 'Campus Incubation & Civic Prototyping',
                    detail:
                      'Mentoring student research teams translating urban sensing projects into sustainable community ventures.',
                    tag: 'Sample Innovation Track',
                  },
                  {
                    title: 'Open Cartographic Standards Working Group',
                    detail:
                      'Contributing illustrative metadata schemas for bilingual neighborhood street heritage registries.',
                    tag: 'Demonstration Working Group',
                  },
                  {
                    title: 'Cross-Faculty Doctoral Methods Exchange',
                    detail:
                      'Co-convening semester colloquia connecting humanities researchers with software systems engineers.',
                    tag: 'Annual Academic Forum',
                  },
                ].map((collab) => (
                  <div key={collab.title} className="py-6 space-y-1.5">
                    <dt className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-xl font-medium text-[#1C1917] dark:text-white">
                        {collab.title}
                      </span>
                      <span className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                        {collab.tag}
                      </span>
                    </dt>
                    <dd className="text-sm text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                      {collab.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
