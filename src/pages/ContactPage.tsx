import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';
import { MaskedHeading, ScrollReveal } from '../components/MotionPrimitives';

type EnquiryCategory =
  | 'Research Collaboration'
  | 'Keynote / Speaking'
  | 'Doctoral Mentorship'
  | 'Media Enquiry'
  | 'General';

interface FormState {
  name: string;
  email: string;
  affiliation: string;
  category: EnquiryCategory;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmittedEntry extends FormState {
  id: string;
  timestamp: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  affiliation: '',
  category: 'Research Collaboration',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedEntry | null>(null);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid academic or institutional email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 4) {
      nextErrors.subject = 'Please enter a brief subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 20) {
      nextErrors.message = 'Please include at least 20 characters describing your enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      ...form,
      id: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setForm(INITIAL_FORM);
  };

  return (
    <div className="w-full">
      {/* Masthead */}
      <section className="bg-[#181619] text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="text-xs font-mono tracking-widest text-[#E88D97]">
            CONTACT & COLLABORATION · DEMONSTRATION DIRECTORY
          </p>
          <MaskedHeading
            as="h1"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mt-3 max-w-3xl leading-[1.08]"
          >
            Academic Enquiries & Partnerships
          </MaskedHeading>
          <p className="text-base sm:text-lg text-[#CFC9C2] mt-4 max-w-2xl leading-relaxed">
            Reach out regarding interdisciplinary research partnerships, invited symposia, studio
            mentorship, or press commentary.
          </p>
        </div>
      </section>

      {/* Split Editorial Contact Sheet */}
      <section className="py-16 sm:py-24 editorial-grain">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Academic Coordinates & Social Profiles */}
            <div className="lg:col-span-5 space-y-10">
              <ScrollReveal className="space-y-6">
                <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                  OFFICE & CONSULTATION HOURS (DEMO)
                </p>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#8B1E32] dark:text-[#E88D97] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917] dark:text-white">
                        Faculty Studio & Office
                      </p>
                      <p className="text-[#57534E] dark:text-[#B3ACA3] mt-0.5">
                        {PROFESSOR_PROFILE.office.room}
                      </p>
                      <p className="text-xs font-mono text-[#78716C] dark:text-[#8E8880] mt-1">
                        Office Hours: {PROFESSOR_PROFILE.office.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="w-4 h-4 text-[#8B1E32] dark:text-[#E88D97] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917] dark:text-white">
                        Demonstration Email
                      </p>
                      <p className="text-[#57534E] dark:text-[#B3ACA3] mt-0.5 font-mono text-xs sm:text-sm">
                        {PROFESSOR_PROFILE.office.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-4 h-4 text-[#8B1E32] dark:text-[#E88D97] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#1C1917] dark:text-white">
                        Departmental Desk
                      </p>
                      <p className="text-[#57534E] dark:text-[#B3ACA3] mt-0.5 font-mono text-xs sm:text-sm">
                        {PROFESSOR_PROFILE.office.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <div className="pt-8 border-t border-[#D6D0C6] dark:border-[#2E2A31] space-y-4">
                <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                  ACADEMIC & INSTITUTIONAL LINKS
                </p>
                <div className="divide-y divide-[#D6D0C6] dark:divide-[#2E2A31] border-y border-[#D6D0C6] dark:border-[#2E2A31]">
                  {PROFESSOR_PROFILE.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 flex items-center justify-between text-sm hover:text-[#8B1E32] dark:hover:text-[#E88D97] transition-colors"
                    >
                      <span className="font-medium text-[#1C1917] dark:text-white">
                        {soc.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                        {soc.handle}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                  <a
                    href="https://www.dypcoei.edu.in/incubation-centre/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-[#8B1E32] dark:text-[#E88D97] font-semibold"
                  >
                    <span>DYPCOEI Incubation Centre</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Academic Enquiry Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#19171B] border border-[#DFD9CE] dark:border-[#2E2A31] p-6 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-4"
                >
                  <div className="flex items-center gap-3 text-[#8B1E32] dark:text-[#E88D97]">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-mono tracking-wider">
                      ENQUIRY RECORDED (DEMONSTRATION MODE) · {submitted.id}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-white">
                    Thank you, {submitted.name}.
                  </h2>
                  <p className="text-sm sm:text-base text-[#57534E] dark:text-[#B3ACA3] leading-relaxed">
                    Your <strong className="text-[#1C1917] dark:text-white">{submitted.category}</strong>{' '}
                    enquiry regarding “{submitted.subject}” has been validated and logged at{' '}
                    {submitted.timestamp}. In production deployment, connect this form endpoint to
                    your institutional mail relay.
                  </p>
                  <div className="p-4 bg-[#FAF8F5] dark:bg-[#121014] border border-[#DFD9CE] dark:border-[#2E2A31] text-xs font-mono text-[#57534E] dark:text-[#A8A29E] space-y-1">
                    <p>From: {submitted.name} ({submitted.email})</p>
                    {submitted.affiliation && <p>Affiliation: {submitted.affiliation}</p>}
                    <p>Category: {submitted.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-6 py-3 bg-[#8B1E32] hover:bg-[#A82840] text-white text-xs font-medium tracking-wide transition-colors min-h-[44px]"
                  >
                    Compose Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1">
                    <p className="text-xs font-mono tracking-widest text-[#8B1E32] dark:text-[#E88D97]">
                      STRUCTURED ACADEMIC ENQUIRY
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-white">
                      Send a Direct Message
                    </h2>
                  </div>

                  {/* Category Selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                      ENQUIRY TYPE
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          'Research Collaboration',
                          'Keynote / Speaking',
                          'Doctoral Mentorship',
                          'Media Enquiry',
                          'General',
                        ] as EnquiryCategory[]
                      ).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                          className={`px-3 py-2 text-xs font-medium border transition-colors min-h-[36px] ${
                            form.category === cat
                              ? 'bg-[#8B1E32] border-[#8B1E32] text-white'
                              : 'bg-[#FAF8F5] dark:bg-[#121014] border-[#DFD9CE] dark:border-[#2E2A31] text-[#57534E] dark:text-[#B3ACA3] hover:text-[#1C1917] dark:hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]"
                      >
                        FULL NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Dr. / Prof. / Name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#121014] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-[#A82840] dark:text-[#F28B96]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]"
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@institution.edu"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#121014] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-[#A82840] dark:text-[#F28B96]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-affiliation"
                        className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]"
                      >
                        INSTITUTION / ORGANIZATION
                      </label>
                      <input
                        id="contact-affiliation"
                        type="text"
                        value={form.affiliation}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, affiliation: e.target.value }))
                        }
                        placeholder="University, Lab, or Collective"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#121014] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]"
                      >
                        SUBJECT *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                        aria-invalid={Boolean(errors.subject)}
                        placeholder="e.g., Autumn Symposium Invitation"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#121014] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
                      />
                      {errors.subject && (
                        <p role="alert" className="text-xs text-[#A82840] dark:text-[#F28B96]">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-mono text-[#57534E] dark:text-[#A8A29E]"
                      >
                        MESSAGE *
                      </label>
                      <span className="text-[11px] font-mono text-[#78716C] tabular-nums">
                        {form.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Outline your research question, event dates, or mentorship interest..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#121014] border border-[#D6D0C6] dark:border-[#2E2A31] text-[#1C1917] dark:text-white focus:outline-none focus:border-[#8B1E32] dark:focus:border-[#E88D97]"
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-[#A82840] dark:text-[#F28B96]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#78716C] dark:text-[#8E8880]">
                      Demonstration form with live validation & confirmation feedback.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#8B1E32] hover:bg-[#A82840] text-white text-sm font-medium transition-colors min-h-[44px] shrink-0"
                    >
                      <span>Submit Enquiry</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
