import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ASSETS, PUBLICATIONS, PublicationItem } from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { EASE_EDITORIAL, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

type PubFilter = 'All' | PublicationItem['type'];

export function PublicationsPage() {
  const [typeFilter, setTypeFilter] = useState<PubFilter>('All');
  const [query, setQuery] = useState('');
  const [activeCite, setActiveCite] = useState<PublicationItem | null>(null);
  const [copied, setCopied] = useState(false);

  const featuredBook = PUBLICATIONS.find((p) => p.featured) || PUBLICATIONS[0];

  const filteredPubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchesType = typeFilter === 'All' || item.type === typeFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.abstract.toLowerCase().includes(q) ||
        item.year.includes(q);
      return matchesType && matchesQuery;
    });
  }, [typeFilter, query]);

  const handleCopyBibtex = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full">
      {/* Masthead + Featured Monograph Spotlight */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono tracking-widest text-[#E88D97]">
                PUBLICATIONS ARCHIVE · FEATURED SAMPLE MONOGRAPH
              </p>
              <MaskedHeading
                as="h1"
                className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-[1.1]"
              >
                {featuredBook.title}
              </MaskedHeading>
              <p className="text-sm font-mono text-[#CFC9C2]">
                {featuredBook.venue} · {featuredBook.doiOrIsbn}
              </p>
              <p className="text-base text-[#D6D0C6] leading-relaxed max-w-2xl">
                {featuredBook.abstract}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCite(featuredBook);
                    setCopied(false);
                  }}
                  className="px-5 py-3 bg-[#8B1E32] hover:bg-[#A82840] text-white text-xs font-medium tracking-wide transition-colors min-h-[44px]"
                >
                  Inspect Citation (BibTeX)
                </button>
                <a
                  href={featuredBook.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 text-white hover:bg-white/10 text-xs font-medium transition-colors min-h-[44px]"
                >
                  <span>External Reference</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
              <EditorialImage
                src={ASSETS.monograph}
                alt="Clothbound academic monographs in burgundy and charcoal linen"
                aspectClass="aspect-[3/4]"
                priority
                caption="Sample Hardcover Monograph Series"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-12 sm:py-16 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#D6D0C6] dark:border-[#2E2A31]">
            <div className="flex flex-wrap gap-1 p-1 bg-[#F2EFE9] dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31]">
              {(
                ['All', 'Monograph', 'Journal Article', 'Book Chapter', 'Working Paper'] as PubFilter[]
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                    typeFilter === tab
                      ? 'bg-[#8B1E32] text-white'
                      : 'text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, year, or venue..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#19171B] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white placeholder:text-[#78716C] focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
              />
            </div>
          </div>

          {/* Chronological Publications List */}
          {filteredPubs.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-2xl text-[#1C1917] dark:text-white">
                No matching sample entries found
              </p>
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('All');
                  setQuery('');
                }}
                className="text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#D6D0C6] dark:divide-[#2E2A31]">
              {filteredPubs.map((pub) => (
                <ScrollReveal
                  key={pub.id}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-2 space-y-1">
                    <p className="font-mono text-2xl font-medium text-[#8B1E32] dark:text-[#E88D97] tabular-nums">
                      {pub.year}
                    </p>
                    <p className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                      {pub.type}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-2.5">
                    <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-white">
                      {pub.title}
                    </h2>
                    <p className="text-sm font-medium text-[#57534E] dark:text-[#CFC9C2]">
                      {pub.venue}
                      {pub.coAuthors ? ` · ${pub.coAuthors}` : ''}
                    </p>
                    <p className="text-sm text-[#292524] dark:text-[#B3ACA3] leading-relaxed">
                      {pub.abstract}
                    </p>
                    <p className="text-xs font-mono text-[#78716C] dark:text-[#8E8880]">
                      {pub.doiOrIsbn}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex lg:flex-col lg:items-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCite(pub);
                        setCopied(false);
                      }}
                      className="px-4 py-2 text-xs font-mono border border-[#D6D0C6] dark:border-[#36313A] hover:border-[#8B1E32] dark:hover:border-[#E88D97] text-[#1C1917] dark:text-white transition-colors min-h-[38px]"
                    >
                      Cite (BibTeX)
                    </button>
                    <a
                      href={pub.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline py-2"
                    >
                      <span>External Link</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BibTeX Citation Modal */}
      <AnimatePresence>
        {activeCite && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveCite(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cite-modal-title"
              className="w-full max-w-xl bg-white dark:bg-[#1E1B20] border border-[#D6D0C6] dark:border-[#36313A] p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                    BIBTEX CITATION (SAMPLE)
                  </p>
                  <h3
                    id="cite-modal-title"
                    className="font-serif text-xl font-semibold text-[#1C1917] dark:text-white mt-1"
                  >
                    {activeCite.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCite(null)}
                  aria-label="Close citation dialog"
                  className="p-2 text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <pre className="p-4 bg-[#F2EFE9] dark:bg-[#131115] border border-[#DFD9CE] dark:border-[#2E2A31] text-xs font-mono text-[#1C1917] dark:text-[#E5E0D8] overflow-x-auto leading-relaxed">
                {activeCite.bibtex}
              </pre>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#78716C] dark:text-[#8E8880]">
                  {activeCite.doiOrIsbn}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyBibtex(activeCite.bibtex)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#8B1E32] hover:bg-[#A82840] text-white text-xs font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy BibTeX</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
