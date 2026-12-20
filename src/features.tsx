import { useEffect, useState, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, X, ArrowRight, Command, Clock, Heart, Stethoscope,
  BookOpen, Building2, Sparkles, Phone, Mail, ArrowUp, Cookie, Shield, Award
} from "lucide-react";
import { DOCTORS, DEPARTMENTS, BLOG, SERVICES, HOSPITAL } from "./data";
import { useApp } from "./context";

// ── Scroll Progress ────────────────────────────────────────────────────
export function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setW(isFinite(scrolled) ? scrolled : 0);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="fixed left-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary to-mint-dark transition-none" style={{ width: `${w}%` }} aria-hidden />;
}

// ── Back to Top ────────────────────────────────────────────────────────
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}
          type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-xl hover:bg-navy-light dark:bg-white dark:text-navy"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── Emergency Floating Bar ─────────────────────────────────────────────
export function EmergencyBar() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div className="fixed bottom-6 left-4 z-30 hidden items-center gap-3 rounded-full bg-red-600 px-2 py-2 pr-5 text-white shadow-xl sm:flex">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-600"><Phone className="h-5 w-5" /></span>
      <div className="leading-none">
        <p className="text-xs font-bold uppercase tracking-wide text-red-100">Emergency 24/7</p>
        <a href={`tel:${HOSPITAL.emergency.replace(/[^0-9+]/g, "")}`} className="font-heading text-sm font-extrabold hover:underline">{HOSPITAL.emergency}</a>
      </div>
      <button type="button" onClick={() => setHidden(true)} aria-label="Dismiss emergency bar" className="ml-2 rounded-full p-1 hover:bg-white/15"><X className="h-4 w-4" /></button>
    </div>
  );
}

// ── Command Palette ────────────────────────────────────────────────────
type SearchItem = { label: string; sub: string; to: string; icon: typeof Search; kind: string };
export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useApp();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => { if (commandOpen) setTimeout(() => inputRef.current?.focus(), 50); else setQ(""); }, [commandOpen]);

  const items: SearchItem[] = useMemo(() => {
    const list: SearchItem[] = [];
    DEPARTMENTS.forEach((d) => list.push({ label: d.name, sub: `${d.category} · ${d.short.slice(0, 60)}`, to: `/departments/${d.slug}`, icon: Building2, kind: "Department" }));
    DOCTORS.forEach((d) => list.push({ label: d.name, sub: `${d.specialty} · ${d.department} · ⭐ ${d.rating}`, to: `/doctors/${d.id}`, icon: Heart, kind: "Doctor" }));
    SERVICES.forEach((s) => list.push({ label: s.name, sub: s.desc.slice(0, 70), to: `/services`, icon: Stethoscope, kind: "Service" }));
    BLOG.forEach((b) => list.push({ label: b.title, sub: `${b.category} · ${b.date}`, to: `/blog/${b.slug}`, icon: BookOpen, kind: "Article" }));
    [
      { label: "Book Appointment", sub: "Multi-step demo booking wizard", to: "/appointment", icon: Clock, kind: "Page" },
      { label: "Health Packages", sub: "Compare checkup packages", to: "/packages", icon: Award, kind: "Page" },
      { label: "Contact Us", sub: HOSPITAL.phone, to: "/contact", icon: Mail, kind: "Page" },
      { label: "FAQ & Help", sub: "Searchable help center", to: "/faq", icon: Sparkles, kind: "Page" },
    ].forEach((x) => list.push(x as SearchItem));
    return list;
  }, []);

  const filtered = useMemo(() => {
    if (!q.trim()) return items.slice(0, 8);
    const term = q.toLowerCase();
    return items.filter((it) => it.label.toLowerCase().includes(term) || it.sub.toLowerCase().includes(term) || it.kind.toLowerCase().includes(term)).slice(0, 10);
  }, [q, items]);

  const go = (to: string) => { setCommandOpen(false); navigate(to); };

  if (!commandOpen) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[18vh]" role="dialog" aria-modal="true" aria-label="Quick search">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={() => setCommandOpen(false)} />
      <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} className="relative flex max-h-[70vh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white shadow-2xl dark:bg-[#0f2942]">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/10">
          <Search className="h-5 w-5 shrink-0 text-muted" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search doctors, departments, services, articles…" autoComplete="off" className="flex-1 bg-transparent text-base font-medium text-navy outline-none placeholder:text-muted dark:text-white" />
          <span className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold text-muted dark:border-white/10 dark:bg-white/5 sm:inline-flex"><Command className="h-3 w-3" />K</span>
          <button type="button" onClick={() => setCommandOpen(false)} aria-label="Close search" className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10"><X className="h-5 w-5" /></button>
        </div>
        <div className="overflow-auto p-3">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-heading font-bold text-navy dark:text-white">No results for “{q}”</p>
              <p className="text-sm text-muted">Try a department, doctor name or specialty.</p>
            </div>
          ) : (
            <ul className="space-y-1" role="listbox" aria-label="Search results">
              {filtered.map((it) => (
                <li key={it.to + it.label}>
                  <button type="button" role="option" onClick={() => go(it.to)} className="flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition hover:bg-sky-soft dark:hover:bg-white/5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300"><it.icon className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-heading text-sm font-extrabold text-navy dark:text-white">{it.label}</span>
                      <span className="block truncate text-xs text-muted dark:text-slate-400">{it.sub}</span>
                    </span>
                    <span className="hidden shrink-0 rounded-full bg-navy px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white dark:bg-primary sm:block">{it.kind}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-slate-100 bg-canvas px-5 py-3 text-xs text-muted dark:border-white/10 dark:bg-white/[0.03]">
          <span className="hidden sm:inline">Press <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] dark:border-white/10 dark:bg-white/10">ESC</kbd> to close · </span>
          Demo search — all data is local, no tracking.
        </div>
      </motion.div>
    </div>
  );
}

// ── Newsletter ──────────────────────────────────────────────────────────
export function Newsletter() {
  const { pushToast } = useApp();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr("Please enter a valid email address."); return; }
    setErr(""); setEmail("");
    pushToast("You're subscribed (demo)", "This is a frontend demo — no email was collected. Integrate your newsletter provider to make this live.", "success");
  };
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary to-primary-dark p-8 text-white shadow-xl sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-mint-dark/20 blur-2xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest"><Mail className="h-3.5 w-3.5" /> Health Tips in Your Inbox</span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold sm:text-3xl">Weekly health guidance from our specialists</h2>
            <p className="mt-2 text-sm leading-relaxed text-sky-100">Evidence-based articles, seasonal reminders and early-bird package alerts. Educational content — not medical advice. Unsubscribe anytime.</p>
          </div>
          <form onSubmit={submit} noValidate className="flex flex-col gap-3">
            <div className="flex gap-2">
              <label htmlFor="nl-email" className="sr-only">Email address</label>
              <input id="nl-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} placeholder="you@example.com" autoComplete="email" aria-invalid={!!err} aria-describedby={err ? "nl-err" : undefined} className="flex-1 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-navy placeholder:text-muted outline-none focus:ring-4 focus:ring-white/30" />
              <button type="submit" className="shrink-0 rounded-full bg-navy px-7 py-3.5 font-heading text-sm font-bold text-white transition hover:bg-black">Subscribe</button>
            </div>
            {err && <p id="nl-err" role="alert" className="text-sm font-semibold text-amber-200">{err}</p>}
            <p className="text-xs text-sky-200">Demo only — no data leaves your browser. See our Privacy Policy.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

// ── Cookie Banner ──────────────────────────────────────────────────────
export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem("mcp-cookie-ok")) setTimeout(() => setVisible(true), 800); } catch { } }, []);
  const accept = () => { try { localStorage.setItem("mcp-cookie-ok", "1"); } catch { } setVisible(false); };
  if (!visible) return null;
  return (
    <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80 }} className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-navy sm:left-auto sm:right-6">
      <div className="flex gap-4">
        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-soft text-primary dark:bg-white/10 sm:flex"><Cookie className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-sm font-extrabold text-navy dark:text-white">We use cookies to improve your experience</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-400">This demo template stores only your theme preference and demo bookings in your browser (localStorage). No tracking cookies are used. By continuing, you agree to our demo storage.</p>
        </div>
        <button type="button" onClick={accept} className="shrink-0 self-start rounded-full bg-primary px-5 py-2.5 font-heading text-xs font-bold text-white hover:bg-primary-dark">Accept</button>
      </div>
    </motion.div>
  );
}

// ── Trust Strip ────────────────────────────────────────────────────────
export function TrustStrip() {
  const items = [
    { title: "JCI-Inspired Standards", sub: "International safety protocols", icon: Shield },
    { title: "250+ Verified Doctors", sub: "Board-certified specialists", icon: Award },
    { title: "50000+ Patients", sub: "Trusted since 2010", icon: Heart },
    { title: "12 Departments", sub: "Coordinated care", icon: Building2 },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-mint-dark"><it.icon className="h-5 w-5" /></span>
            <div>
              <p className="font-heading text-sm font-extrabold text-navy dark:text-white">{it.title}</p>
              <p className="text-xs text-muted dark:text-slate-400">{it.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Live Search Dropdown ──────────────────────────────────────────────
export function LiveSearchDropdown({ query, onSelect }: { query: string; onSelect: (to: string) => void }) {
  const items = useMemo(() => {
    if (query.trim().length < 2) return [];
    const term = query.toLowerCase();
    const res: { label: string; to: string; kind: string }[] = [];
    DOCTORS.forEach((d) => { if (d.name.toLowerCase().includes(term) || d.specialty.toLowerCase().includes(term)) res.push({ label: `${d.name} · ${d.specialty}`, to: `/doctors/${d.id}`, kind: "Doctor" }); });
    DEPARTMENTS.forEach((d) => { if (d.name.toLowerCase().includes(term)) res.push({ label: d.name, to: `/departments/${d.slug}`, kind: "Department" }); });
    BLOG.forEach((b) => { if (b.title.toLowerCase().includes(term)) res.push({ label: b.title.slice(0, 56) + "…", to: `/blog/${b.slug}`, kind: "Article" }); });
    return res.slice(0, 6);
  }, [query]);
  if (items.length === 0) return null;
  return (
    <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl dark:border-white/10 dark:bg-navy">
      {items.map((it) => (
        <button key={it.to + it.label} type="button" onClick={() => onSelect(it.to)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-sky-soft dark:hover:bg-white/5">
          <span className="truncate text-sm font-semibold text-navy dark:text-white">{it.label}</span>
          <span className="shrink-0 rounded-full bg-navy px-2 py-0.5 text-[10px] font-bold uppercase text-white">{it.kind}</span>
        </button>
      ))}
    </div>
  );
}

// ── Compare Drawer ─────────────────────────────────────────────────────
export function CompareBar() {
  const { compareIds, clearCompare, pushToast } = useApp();
  const navigate = useNavigate();
  if (compareIds.length === 0) return null;
  const doctors = DOCTORS.filter((d) => compareIds.includes(d.id));
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-navy/95">
      <div className="mx-auto flex max-w-7xl items-center gap-4">
        <div className="hidden items-center gap-3 sm:flex">
          {doctors.map((d) => <img key={d.id} src={d.image} alt={d.name} className="h-12 w-12 rounded-xl object-cover object-top ring-2 ring-primary/20" />)}
          <span className="font-heading text-sm font-bold text-navy dark:text-white">{doctors.length} selected for comparison</span>
        </div>
        <span className="font-heading text-sm font-bold text-navy dark:text-white sm:hidden">{doctors.length} doctors</span>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={clearCompare} className="rounded-full border border-slate-200 px-4 py-2 font-heading text-xs font-bold text-navy dark:border-white/15 dark:text-white">Clear</button>
          <button
            type="button"
            onClick={() => {
              if (doctors.length < 2) { pushToast("Add one more", "Select at least 2 doctors to compare.", "info"); return; }
              // create compare query param
              navigate(`/doctors?compare=${compareIds.join(",")}`);
              pushToast("Compare view", "Opening comparison — see highlighting on results.", "info");
            }}
            className="rounded-full bg-primary px-5 py-2 font-heading text-xs font-bold text-white hover:bg-primary-dark"
          >
            Compare Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Insurance Banner ─────────────────────────────────────────────────
export function InsuranceBanner() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-4 rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:flex-row">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-mint-dark"><Shield className="h-6 w-6" /></span>
          <div>
            <p className="font-heading text-base font-extrabold text-navy dark:text-white">120+ insurance plans accepted</p>
            <p className="text-sm text-muted dark:text-slate-400">Check coverage before your visit — quick eligibility demo tool.</p>
          </div>
        </div>
        <Link to="/patients" className="shrink-0 rounded-full bg-navy px-6 py-3 font-heading text-sm font-bold text-white hover:bg-navy-light dark:bg-primary dark:hover:bg-primary-dark">Check Coverage</Link>
      </div>
    </div>
  );
}

// ── Breadcrumb JSON-LD helper (used in pages via effect) ──
export function useJsonLd(data: unknown) {
  useEffect(() => {
    const id = "mcp-jsonld";
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) { el = document.createElement("script"); el.id = id; el.type = "application/ld+json"; document.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
    return () => { /* keep for SPA */ };
  }, [data]);
}
