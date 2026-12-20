import { useMemo, useState } from "react";
import { Check, ArrowRight, Sparkles, Clock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES } from "../data";
import { ServiceCard, SearchBar, EmptyState, deptIcon } from "../cards";
import { PageHero, Reveal, SectionHeading, CTASection, PrimaryButton } from "../components";
import { TrustStrip } from "../features";

export default function ServicesPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => SERVICES.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.desc.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div>
      <PageHero eyebrow="Medical Services — 8 Core Offerings" title="Complete Care, Under One Roof" desc="From general consultations to advanced diagnostics and 24/7 emergency care — transparent, jargon-free explanations." crumbs="Services" />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full max-w-xl"><SearchBar value={query} onChange={setQuery} placeholder="Search services… e.g. Laboratory, Imaging" /></div>
            <div className="hidden items-center gap-2 text-xs font-bold sm:flex">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-navy"><Clock className="h-4 w-4" /> Same-week slots</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-white"><ShieldCheck className="h-4 w-4 text-mint" /> Specialist-led</span>
            </div>
          </div>
        </Reveal>
        <p className="mt-5 text-sm font-semibold text-muted dark:text-slate-400" aria-live="polite">Showing {filtered.length} of {SERVICES.length} services {query && <>for “{query}”</>}</p>
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{filtered.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}</div>
        ) : (
          <div className="mt-6"><EmptyState title="No services found" desc="Try a different keyword — e.g. Emergency, Lab, Imaging." action={<button type="button" onClick={() => setQuery("")} className="mt-5 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark">Clear Search</button>} /></div>
        )}
      </section>

      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="In Detail" title="What to expect from each service" desc="Clear benefits, benefits and next steps — so you know exactly what to expect." />
          <div className="mt-10 space-y-5">
            {SERVICES.map((s, i) => {
              const Icon = deptIcon(s.icon);
              return (
                <Reveal key={s.id} delay={Math.min(i * 0.04, 0.24)}>
                  <article className="group grid gap-6 rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm card-lift dark:border-white/10 dark:bg-white/5 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:p-7">
                    <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-soft text-primary shadow-sm transition group-hover:bg-primary group-hover:text-white dark:bg-white/10 dark:text-sky-300"><Icon className="h-8 w-8" /></span>
                    <div>
                      <h3 className="font-heading text-xl font-extrabold text-navy dark:text-white">{s.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400 text-pretty">{s.long}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {s.benefits.map((b) => (
                          <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-navy dark:bg-mint-dark/15 dark:text-mint"><Check className="h-3.5 w-3.5" /> {b}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex gap-2 lg:flex-col">
                      <Link to="/appointment" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-heading text-sm font-bold text-white transition hover:bg-primary-dark lg:flex-none">Book <ArrowRight className="h-4 w-4" /></Link>
                      <Link to="/departments" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 font-heading text-sm font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white lg:flex-none">Departments</Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <TrustStrip />
        <Reveal className="mt-8 rounded-[1.75rem] bg-navy p-8 text-white dark:bg-gradient-to-br dark:from-navy dark:to-primary-dark">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="flex items-center gap-2 font-heading text-xl font-extrabold"><Sparkles className="h-5 w-5 text-mint" /> Need urgent care?</h3>
              <p className="mt-1 text-sm text-slate-300">Our emergency department is staffed 24/7 with rapid triage and direct ICU access.</p>
            </div>
            <div className="flex gap-3">
              <a href="tel:+15550109111" className="rounded-full bg-red-600 px-6 py-3 font-heading text-sm font-bold text-white hover:bg-red-700">Call Emergency</a>
              <PrimaryButton to="/appointment">Book Appointment</PrimaryButton>
            </div>
          </div>
        </Reveal>
      </section>

      <CTASection />
    </div>
  );
}
