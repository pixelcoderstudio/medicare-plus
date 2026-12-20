import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, CalendarCheck, Phone, Building2, Users, Clock, Award, Search as SearchIcon, Stethoscope, ShieldCheck, Sparkles } from "lucide-react";
import { DEPARTMENTS, DOCTORS } from "../data";
import { DepartmentCard, DoctorCard, SearchBar, FilterPills, EmptyState, deptIcon } from "../cards";
import { PageHero, Reveal, SectionHeading, FAQAccordion, CTASection, PrimaryButton } from "../components";
import { Newsletter, TrustStrip } from "../features";

const CATEGORIES = ["All", "Adult Care", "Children", "Women's Health", "Rehabilitation"];

export function DepartmentsPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () =>
      DEPARTMENTS.filter(
        (d) =>
          (cat === "All" || d.category === cat) &&
          (d.name.toLowerCase().includes(query.toLowerCase()) || d.short.toLowerCase().includes(query.toLowerCase()) || d.description.toLowerCase().includes(query.toLowerCase()))
      ),
    [query, cat]
  );

  return (
    <div>
      <PageHero eyebrow="12 Specialties · Coordinated Care" title="Explore Our Specialties" desc="Twelve departments working together — search by name, condition or category to find the right care for you." crumbs="Departments" />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-xs font-bold text-navy"><Stethoscope className="h-4 w-4" /> Expert Specialists</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-3.5 py-2 text-xs font-bold text-primary"><Clock className="h-4 w-4" /> Same-week Slots</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-bold text-white"><ShieldCheck className="h-4 w-4 text-mint" /> No Referral Needed*</span>
        </div>

        <Reveal className="mt-6">
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <SearchBar value={query} onChange={setQuery} placeholder="Search departments… e.g. Cardiology, skin, children" />
              </div>
              <div className="lg:min-w-[440px]"><FilterPills options={CATEGORIES} active={cat} onSelect={setCat} /></div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-muted dark:text-slate-400" aria-live="polite">Showing <strong className="text-navy dark:text-white">{filtered.length}</strong> of {DEPARTMENTS.length} departments</p>
              {(query || cat !== "All") && (
                <button type="button" onClick={() => { setQuery(""); setCat("All"); }} className="text-xs font-bold text-primary hover:underline dark:text-sky-300">Clear filters</button>
              )}
            </div>
          </div>
        </Reveal>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((d, i) => <DepartmentCard key={d.slug} dept={d} index={i} />)}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState title="No departments found" desc={`We couldn't find a department matching “${query}”. Try a broader term like “heart”, “bone” or “skin”.`} action={<button type="button" onClick={() => { setQuery(""); setCat("All"); }} className="mt-5 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark">Clear Filters</button>} />
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><TrustStrip /></section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8"><Newsletter /></section>

      <CTASection title="Not sure which department you need?" desc="Start with General Medicine — our physicians will assess and refer you to the right specialist, with your full history in hand." />
    </div>
  );
}

export function DepartmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  const deptDoctors = DOCTORS.filter((d) => d.departmentSlug === slug);
  const related = DEPARTMENTS.filter((d) => d.slug !== slug && d.category === dept?.category).slice(0, 3);
  const relatedFill = related.length < 3 ? [...related, ...DEPARTMENTS.filter((d) => d.slug !== slug && !related.includes(d)).slice(0, 3 - related.length)] : related;

  if (!dept) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-navy dark:text-white">Department not found</h1>
        <p className="mt-3 text-muted">This department may have been renamed. Browse the full directory instead.</p>
        <div className="mt-6"><PrimaryButton to="/departments">Browse Departments</PrimaryButton></div>
      </div>
    );
  }

  const Icon = deptIcon(dept.icon);

  return (
    <div>
      {/* Hero */}
      <section className="hero-grid relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-canvas dark:from-navy dark:via-[#0e2a44] dark:to-[#0b1d2e]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/60 blur-3xl dark:bg-mint-dark/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted dark:text-slate-400">
              <Link to="/" className="font-semibold text-primary hover:underline dark:text-sky-300">Home</Link>
              <span className="text-slate-300">/</span>
              <Link to="/departments" className="font-semibold text-primary hover:underline dark:text-sky-300">Departments</Link>
              <span className="text-slate-300">/</span>
              <span className="truncate font-medium text-ink dark:text-slate-200">{dept.name}</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm ring-1 ring-slate-100 dark:bg-white/10 dark:ring-white/10 dark:text-sky-300">
              <Icon className="h-4 w-4" /> {dept.category}
            </span>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy dark:text-white sm:text-5xl text-balance">{dept.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted dark:text-slate-400 text-pretty">{dept.description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton to={`/appointment?department=${dept.slug}`}>Book Appointment</PrimaryButton>
              <a href="tel:+15550102400" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-7 py-3.5 font-heading text-sm font-bold text-navy transition hover:border-primary hover:text-primary dark:border-white/15 dark:bg-transparent dark:text-white"><Phone className="h-4 w-4" /> Call Department</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {dept.specialists.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1.5 text-xs font-bold text-navy dark:bg-mint-dark/15 dark:text-mint"><Users className="h-3.5 w-3.5" /> {s}</span>
              ))}
            </div>
            <div className="mt-5 grid max-w-sm grid-cols-3 gap-2">
              {[{ k: `${dept.services.length}`, l: "Services" }, { k: `${deptDoctors.length}`, l: "Specialists" }, { k: `${dept.facilities.length}`, l: "Facilities" }].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-slate-100 dark:bg-white/5 dark:ring-white/10">
                  <p className="font-heading text-lg font-extrabold text-navy dark:text-white">{s.k}</p><p className="text-xs text-muted">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={dept.image} alt={`${dept.name} department at MediCare Plus`} className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-premium" />
            <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-xl dark:bg-navy">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-mint-dark"><Award className="h-5 w-5" /></span>
              <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">Specialist-led care</p><p className="text-xs text-muted dark:text-slate-400">Evidence-based · Since 2010</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* About + services */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow="About This Department" title={`Expert ${dept.name} Care`} />
            <Reveal className="mt-6"><p className="text-base leading-relaxed text-muted dark:text-slate-400 text-pretty">{dept.long}</p></Reveal>
            <Reveal className="mt-8">
              <h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">Medical Services</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {dept.services.map((s) => (
                  <div key={s} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-mint-dark"><Check className="h-4 w-4" strokeWidth={3} /></span>
                    <span className="text-sm font-bold text-navy dark:text-white">{s}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-8">
              <h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">Common Questions</h3>
              <div className="mt-4"><FAQAccordion items={dept.faqs} /></div>
            </Reveal>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <div className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <h3 className="flex items-center gap-2 font-heading text-base font-extrabold text-navy dark:text-white"><Building2 className="h-5 w-5 text-primary" /> Facilities</h3>
                <ul className="mt-4 space-y-2.5">
                  {dept.facilities.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted dark:text-slate-400"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> {f}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-[1.75rem] bg-gradient-to-br from-navy to-primary-dark p-6 text-white">
                <h3 className="font-heading text-base font-extrabold">Need an appointment?</h3>
                <p className="mt-1.5 text-sm text-slate-300">Book a demo consultation with our {dept.name} team in under a minute.</p>
                <Link to={`/appointment?department=${dept.slug}`} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-heading text-sm font-bold text-white transition hover:bg-primary-dark"><CalendarCheck className="h-4 w-4" /> Book Now</Link>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400"><Sparkles className="h-3 w-3" /> Demo booking — not a real appointment</p>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy dark:text-white"><SearchIcon className="h-4 w-4 text-primary" /> Quick Links</h3>
                <div className="mt-3 grid gap-2">
                  <Link to="/doctors" className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky-soft hover:text-primary dark:text-slate-200 dark:hover:bg-white/10">All Doctors <ArrowRight className="h-3.5 w-3.5 opacity-40" /></Link>
                  <Link to="/packages" className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky-soft hover:text-primary dark:text-slate-200 dark:hover:bg-white/10">Health Packages <ArrowRight className="h-3.5 w-3.5 opacity-40" /></Link>
                  <Link to="/patients" className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sky-soft hover:text-primary dark:text-slate-200 dark:hover:bg-white/10">Patient Info <ArrowRight className="h-3.5 w-3.5 opacity-40" /></Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {deptDoctors.length > 0 && (
        <section className="bg-white py-12 dark:bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Our Specialists" title={`${dept.name} Doctors`} desc="Sample specialist profiles — save favorites or book directly." />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{deptDoctors.map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}</div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Keep Exploring" title="Related Departments" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedFill.map((d, i) => <DepartmentCard key={d.slug} dept={d} index={i} />)}</div>
        <Reveal className="mt-10 text-center">
          <Link to="/departments" className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-primary hover:underline dark:text-sky-300">View all departments <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <CTASection title={`Ready to book ${dept.name}?`} desc="Choose your specialist, pick a time that works, and confirm in under a minute." />
    </div>
  );
}
