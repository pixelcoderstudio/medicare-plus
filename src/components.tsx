import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronDown, ArrowRight, Star, Check, X, Info, CalendarCheck, Phone, ShieldCheck, AlertTriangle, Sparkles, Award
} from "lucide-react";
import { useApp } from "./context";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, desc, align = "center" }: { eyebrow: string; title: string; desc?: string; align?: "center" | "left" }) {
  const alignCls = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 ${alignCls}`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-sky-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary dark:bg-white/10 dark:text-sky-300">
        <span className="h-1.5 w-1.5 rounded-full bg-mint-dark animate-pulse" />{eyebrow}
      </span>
      <h2 className="font-heading text-3xl font-extrabold tracking-tight text-navy dark:text-white sm:text-4xl text-balance">{title}</h2>
      {desc && <p className="text-base leading-relaxed text-muted dark:text-slate-400 text-pretty">{desc}</p>}
    </Reveal>
  );
}

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1600; const start = performance.now(); let raf: number;
    const tick = (now: number) => { const p = Math.min((now - start) / duration, 1); const eased = 1 - Math.pow(1 - p, 3); setN(Math.round(eased * value)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

export function PageHero({ eyebrow, title, desc, crumbs }: { eyebrow: string; title: string; desc?: string; crumbs: string }) {
  return (
    <section className="hero-grid relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-canvas dark:from-navy dark:via-[#0e2a44] dark:to-[#0b1d2e]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/60 blur-3xl dark:bg-mint-dark/10" />
      <div className="pointer-events-none absolute -left-24 top-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/5 via-transparent to-mint/5 blur-2xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted dark:text-slate-400">
            <Link to="/" className="font-semibold text-primary hover:underline dark:text-sky-300">Home</Link>
            <span aria-hidden className="text-slate-300">/</span><span className="truncate font-medium text-ink dark:text-slate-200">{crumbs}</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm ring-1 ring-slate-100 dark:bg-white/10 dark:ring-white/10 dark:text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" />{eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-navy dark:text-white sm:text-5xl text-balance">{title}</h1>
          {desc && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted dark:text-slate-400 text-pretty">{desc}</p>}
        </motion.div>
      </div>
    </section>
  );
}

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:divide-white/10 dark:border-white/10 dark:bg-white/5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-sky-soft/60 dark:hover:bg-white/5">
              <span className="font-heading text-base font-bold text-navy dark:text-white text-pretty">{item.q}</span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "rotate-180 bg-primary text-white shadow-md" : "bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300"}`}><ChevronDown className="h-4 w-4" /></span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="px-6 pb-6 leading-relaxed text-muted dark:text-slate-400">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function CTASection({ title = "Your health can't wait. Neither should you.", desc = "Book a consultation with our specialists today — in person or by video. Demo booking takes less than a minute." }: { title?: string; desc?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12 dark:bg-gradient-to-br dark:from-navy dark:to-primary-dark">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-mint-dark/30 blur-3xl" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-mint ring-1 ring-white/10"><ShieldCheck className="h-4 w-4" /> Trusted care since 2010 <span className="hidden sm:inline">· 4.9/5 from 2,100+ reviews</span></span>
            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl font-extrabold text-white sm:text-4xl text-balance">{title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300 text-pretty">{desc}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/appointment" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark hover:-translate-y-0.5 sm:w-auto"><CalendarCheck className="h-4 w-4" /> Book Appointment</Link>
              <a href="tel:+15550102400" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 font-heading text-sm font-bold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto"><Phone className="h-4 w-4" /> Call +1 (555) 010-2400</a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><Award className="h-3.5 w-3.5 text-mint" /> JCI-Inspired Standards</span>
              <span className="h-3 w-px bg-white/15" />
              <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-mint" /> No referral needed (demo)</span>
              <span className="h-3 w-px bg-white/15" />
              <span className="inline-flex items-center gap-1.5"><AlertTriangle className="h-3 w-3" /> Demo — not a real booking</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-3" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} initial={{ opacity: 0, x: 60, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 60, scale: 0.98 }} className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-navy">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${t.type === "success" ? "bg-mint text-mint-dark" : t.type === "warning" ? "bg-amber-50 text-amber-600" : "bg-sky-soft text-primary"}`}>
              {t.type === "success" ? <Check className="h-5 w-5" /> : t.type === "warning" ? <AlertTriangle className="h-5 w-5" /> : <Info className="h-5 w-5" />}
            </span>
            <div className="min-w-0 flex-1"><p className="font-heading text-sm font-bold text-navy dark:text-white">{t.title}</p><p className="text-sm text-muted dark:text-slate-400">{t.message}</p></div>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="rounded-full p-1 text-muted hover:bg-slate-100 dark:hover:bg-white/10"><X className="h-4 w-4" /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Stars({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`${className} ${i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"}`} />)}
    </span>
  );
}

export function PrimaryButton({ children, to, onClick, className = "" }: { children: ReactNode; to?: string; onClick?: () => void; className?: string }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:translate-y-0 ${className}`;
  if (to) return <Link to={to} className={cls}>{children}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>;
  return <button type="button" onClick={onClick} className={cls}>{children}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></button>;
}
export function GhostButton({ children, to, className = "" }: { children: ReactNode; to?: string; className?: string }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-7 py-3.5 font-heading text-sm font-bold text-navy transition hover:border-primary hover:text-primary hover:bg-primary/5 dark:border-white/15 dark:bg-transparent dark:text-white dark:hover:border-sky-300 dark:hover:text-sky-300 ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <span className={cls}>{children}</span>;
}

export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 dark:border-white/10 dark:bg-white/5">
      <div className="h-40 rounded-2xl bg-slate-100 dark:bg-white/10 shimmer" />
      <div className="mt-4 h-4 w-3/4 rounded bg-slate-100 dark:bg-white/10 shimmer" />
      <div className="mt-2 h-3 w-1/2 rounded bg-slate-100 dark:bg-white/10" />
    </div>
  );
}

export function TrustPills() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-muted dark:text-slate-400">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm ring-1 ring-slate-100 dark:bg-white/5 dark:ring-white/10"><ShieldCheck className="h-4 w-4 text-mint-dark" /> HIPAA-aware demo</span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm ring-1 ring-slate-100 dark:bg-white/5 dark:ring-white/10"><Award className="h-4 w-4 text-primary" /> Board-Certified</span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm ring-1 ring-slate-100 dark:bg-white/5 dark:ring-white/10"><CalendarCheck className="h-4 w-4 text-mint-dark" /> Same-week slots</span>
    </div>
  );
}
