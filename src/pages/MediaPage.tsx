import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { ASSETS, MEDIA_EVENTS, MediaEventItem } from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';
import { HairlineRule, MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

type MediaFilter = 'All' | MediaEventItem['category'];

export function MediaPage() {
  const [category, setCategory] = useState<MediaFilter>('All');

  const leadItem = MEDIA_EVENTS.find((m) => m.featured) || MEDIA_EVENTS[0];
  const filteredItems =
    category === 'All'
      ? MEDIA_EVENTS
      : MEDIA_EVENTS.filter((item) => item.category === category);

  return (
    <div className="w-full">
      {/* Masthead */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="text-xs font-mono tracking-widest text-[#E88D97]">
            MEDIA, LECTURES & ACADEMIC NEWS · SAMPLE DISPATCHES
          </p>
          <MaskedHeading
            as="h1"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mt-3 max-w-4xl leading-[1.08]"
          >
            Symposia, Workshops & Public Conversations
          </MaskedHeading>
          <p className="text-base sm:text-lg text-[#CFC9C2] mt-4 max-w-2xl leading-relaxed">
            Highlights of demonstration keynote lectures, studio roundtables, interviews, and
            departmental research announcements.
          </p>
        </div>
      </section>

      {/* Tier 1: Lead Keynote Feature */}
      <section className="py-14 sm:py-20 editorial-grain border-b border-[#DFD9CE] dark:border-[#2E2A31]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <EditorialImage
                src={leadItem.image || ASSETS.lectureHall}
                alt="Main university auditorium stage prepared for keynote address"
                aspectClass="aspect-[16/9]"
                priority
                caption={`Lead Dispatch · ${leadItem.outletOrVenue}`}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                <span>LEAD FEATURE</span>
                <span aria-hidden="true">·</span>
                <span>{leadItem.category}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white leading-tight">
                {leadItem.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {leadItem.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {leadItem.location}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#292524] dark:text-[#E5E0D8] leading-relaxed">
                {leadItem.summary}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E32] dark:text-[#E88D97] hover:underline"
                >
                  <span>Request Keynote Information</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tier 2 & 3: Filterable Editorial News & Archive */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                DISPATCH ARCHIVE
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-white mt-2">
                Events, Workshops & Press
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#F2EFE9] dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31]">
              {(
                ['All', 'Conferences', 'Workshops', 'Interviews', 'Announcements'] as MediaFilter[]
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                    category === tab
                      ? 'bg-[#8B1E32] text-white'
                      : 'text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <HairlineRule />

          <div className="divide-y divide-[#D6D0C6] dark:divide-[#2E2A31]">
            {filteredItems.map((item) => (
              <ScrollReveal
                key={item.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="text-xs font-mono text-[#8B1E32] dark:text-[#E88D97]">
                    {item.category}
                  </p>
                  <p className="text-sm font-mono text-[#57534E] dark:text-[#A8A29E] tabular-nums">
                    {item.date}
                  </p>
                  <p className="text-xs text-[#78716C] dark:text-[#8E8880]">
                    {item.location}
                  </p>
                </div>

                <div className={item.image ? 'lg:col-span-6 space-y-2' : 'lg:col-span-9 space-y-2'}>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-[#78716C] dark:text-[#9A938B]">
                    {item.outletOrVenue}
                  </p>
                  <p className="text-sm sm:text-base text-[#292524] dark:text-[#CFC9C2] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {item.image && (
                  <div className="lg:col-span-3">
                    <EditorialImage
                      src={item.image}
                      alt={item.title}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
