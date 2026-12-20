import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Compass, Home, Sparkles, HelpCircle, Phone, CalendarCheck, Building2, User, Shield } from "lucide-react";
import { FAQS } from "../data";
import { PageHero, Reveal, FAQAccordion, CTASection, PrimaryButton } from "../components";
import { SearchBar, FilterPills, EmptyState } from "../cards";

const CATEGORIES = ["All", ...Array.from(new Set(FAQS.map((f) => f.category)))];
const CAT_ICON: Record<string, any> = { Appointments: CalendarCheck, Departments: Building2, Patient: User, General: Shield };

export function FaqPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => FAQS.filter((f) => (cat === "All" || f.category === cat) && (f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase()))), [query, cat]);

  return (
    <div>
      <PageHero eyebrow="Help Center — 12 Common Questions" title="Frequently Asked Questions" desc="Search by keyword or browse by category. Covers appointments, departments, patient care and general hospital information." crumbs="FAQ" />
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Reveal>
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy dark:text-white"><HelpCircle className="h-5 w-5 text-primary" /> Quick Search</div>
            <div className="mt-4"><SearchBar value={query} onChange={setQuery} placeholder="Search questions… e.g. referral, insurance, emergency" /></div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <FilterPills options={CATEGORIES} active={cat} onSelect={setCat} />
              <span className="ml-auto hidden items-center gap-1 text-xs font-bold text-muted sm:inline-flex"><Sparkles className="h-3.5 w-3.5" /> {FAQS.length} FAQs</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 hidden grid-cols-4 gap-3 sm:grid">
          {CATEGORIES.filter((c) => c !== "All").map((c) => {
            const Icon = CAT_ICON[c] ?? HelpCircle;
            const active = cat === c;
            return (
              <button key={c} type="button" onClick={() => setCat(active ? "All" : c)} className={`flex flex-col items-center gap-2 rounded-2xl border p-4 transition ${active ? "border-primary bg-primary text-white shadow-md" : "border-slate-100 bg-white hover:border-primary/30 dark:border-white/10 dark:bg-white/5"}`}>
                <Icon className={`h-6 w-6 ${active ? "text-white" : "text-primary"}`} />
                <span className="font-heading text-xs font-extrabold">{c}</span>
                <span className={`text-xs ${active ? "text-white/80" : "text-muted"}`}>{FAQS.filter((f) => f.category === c).length} questions</span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm font-semibold text-muted dark:text-slate-400" aria-live="polite">Showing {filtered.length} of {FAQS.length} questions {query && <>for “{query}”</>}</p>
        <Reveal className="mt-4">
          {filtered.length > 0 ? <FAQAccordion items={filtered} /> : <EmptyState title="No questions found" desc="Try a different keyword or choose another category." action={<button type="button" onClick={() => { setQuery(""); setCat("All"); }} className="mt-5 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark">Clear Filters</button>} />}
        </Reveal>

        <Reveal className="mt-8">
          <div className="rounded-[1.75rem] bg-gradient-to-br from-navy to-primary-dark p-8 text-white">
            <h3 className="font-heading text-xl font-extrabold">Still have questions?</h3>
            <p className="mt-1 text-sm text-slate-300">Our care team replies within one business day. Choose the best way to reach us.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Link to="/contact" className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-navy transition hover:bg-slate-100"><HelpCircle className="h-5 w-5 text-primary" /><span><span className="block font-heading text-sm font-extrabold">Contact Us</span><span className="block text-xs text-muted">Send a message</span></span></Link>
              <a href="tel:+15550102400" className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 text-white ring-1 ring-white/15 hover:bg-white/15"><Phone className="h-5 w-5 text-mint" /><span><span className="block font-heading text-sm font-extrabold">Call Us</span><span className="block text-xs text-slate-300">+1 (555) 010-2400</span></span></a>
              <Link to="/appointment" className="flex items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-white hover:bg-primary-dark"><CalendarCheck className="h-5 w-5" /><span><span className="block font-heading text-sm font-extrabold">Book Appointment</span><span className="block text-xs text-sky-100">Demo wizard</span></span></Link>
            </div>
          </div>
        </Reveal>
      </section>
      <CTASection />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <section className="hero-grid relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-canvas dark:from-navy dark:via-[#0e2a44] dark:to-[#0b1d2e]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/50 blur-3xl dark:bg-mint-dark/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <span className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white shadow-premium ring-1 ring-slate-100 dark:bg-white/10 dark:ring-white/10"><Compass className="h-10 w-10 text-primary dark:text-sky-300" /></span>
        <p className="mt-8 font-heading text-8xl font-extrabold tracking-tight text-primary dark:text-sky-300 sm:text-9xl">404</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy dark:text-white sm:text-4xl text-balance">This page took a wrong turn</h1>
        <p className="mt-4 max-w-md text-muted dark:text-slate-400 text-pretty">The page you're looking for doesn't exist or may have moved. Let's get you back to care that matters.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton to="/"><Home className="h-4 w-4" /> Return Home</PrimaryButton>
          <Link to="/doctors" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-7 py-3.5 font-heading text-sm font-bold text-navy transition hover:border-primary hover:text-primary dark:border-white/15 dark:bg-transparent dark:text-white"><Search className="h-4 w-4" /> Find a Doctor</Link>
        </div>
        <div className="mt-10 grid w-full gap-3 text-left sm:grid-cols-3">
          {[
            { label: "Departments", to: "/departments", desc: "Explore 12 specialties" },
            { label: "Book Appointment", to: "/appointment", desc: "Demo wizard — 60 sec" },
            { label: "Health Journal", to: "/blog", desc: "12 evidence-based articles" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="group rounded-[1.5rem] border border-slate-100 bg-white p-5 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
              <p className="font-heading text-sm font-extrabold text-navy group-hover:text-primary dark:text-white">{l.label}</p><p className="mt-1 text-xs text-muted dark:text-slate-400">{l.desc}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">Need help? Call <a href="tel:+15550102400" className="font-bold text-primary hover:underline">+1 (555) 010-2400</a> · Emergency <a href="tel:+15550109111" className="font-bold text-red-600 hover:underline">+1 (555) 010-9111</a></p>
      </div>
    </section>
  );
}
