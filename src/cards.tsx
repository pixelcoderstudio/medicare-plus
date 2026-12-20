import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HeartPulse, Brain, Baby, Sparkles, Bone, Smile, Eye, HeartHandshake,
  Stethoscope, Ribbon, Ear, Activity, ArrowRight, ArrowUpRight, CalendarCheck,
  Award, Clock, Check, X, Video, MapPin, Search, SlidersHorizontal, Heart, Scale, Share2
} from "lucide-react";
import type { Doctor, Department } from "./data";
import { Stars } from "./components";
import { useApp } from "./context";

export const DEPT_ICONS: Record<string, typeof HeartPulse> = {
  HeartPulse, Brain, Baby, Sparkles, Bone, Smile, Eye, HeartHandshake,
  Stethoscope, Ribbon, Ear, Activity,
};
export function deptIcon(name: string) { return DEPT_ICONS[name] ?? Stethoscope; }

/* ── Doctor card ───────────────────────────────────────────────────────── */
export function DoctorCard({ doctor, index = 0, compact = false }: { doctor: Doctor; index?: number; compact?: boolean }) {
  const { toggleFavorite, isFavorite, toggleCompare, compareIds, pushToast } = useApp();
  const fav = isFavorite(doctor.id);
  const inCompare = compareIds.includes(doctor.id);
  const share = async () => {
    const url = `${window.location.origin}/doctors/${doctor.id}`;
    try { await navigator.clipboard.writeText(url); pushToast("Link copied", "Doctor profile link copied.", "info"); } catch { pushToast("Share", url, "info"); }
  };
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5 ${inCompare ? "border-primary ring-2 ring-primary/20" : "border-slate-100"}`}
    >
      <div className="relative overflow-hidden">
        <img src={doctor.image} alt={`${doctor.name}, ${doctor.specialty} at MediCare Plus`} loading="lazy" className={`${compact ? "aspect-[4/3]" : "aspect-[4/3.4]"} w-full object-cover object-top transition duration-500 group-hover:scale-105`} />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-mint-dark shadow dark:bg-navy">
          <span className={`h-2 w-2 rounded-full ${doctor.availability === "Available Today" ? "bg-emerald-500" : "bg-amber-500"}`} /> {doctor.availability}
        </span>
        <div className="absolute right-4 top-4 flex gap-1.5">
          <button type="button" onClick={() => toggleFavorite(doctor.id)} aria-label={fav ? "Remove from favorites" : "Add to favorites"} aria-pressed={fav} className={`flex h-9 w-9 items-center justify-center rounded-full shadow backdrop-blur transition ${fav ? "bg-red-500 text-white" : "bg-white/95 text-navy hover:bg-red-500 hover:text-white dark:bg-navy"}`}>
            <Heart className={`h-4 w-4 ${fav ? "fill-white" : ""}`} />
          </button>
          <Link to={`/doctors/${doctor.id}`} aria-label={`View ${doctor.name} profile`} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy shadow transition hover:bg-primary hover:text-white dark:bg-navy">
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        {inCompare && <span className="absolute bottom-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">In compare</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-lg font-extrabold text-navy dark:text-white">
              <Link to={`/doctors/${doctor.id}`} className="transition hover:text-primary">{doctor.name}</Link>
            </h3>
            <p className="truncate text-sm font-semibold text-primary dark:text-sky-300">{doctor.specialty} · {doctor.department}</p>
          </div>
          <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">★ {doctor.rating.toFixed(1)}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted dark:text-slate-400">
          <span className="inline-flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {doctor.experience} yrs</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {doctor.nextSlot}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {doctor.mode.map((m) => (
            <span key={m} className="inline-flex items-center gap-1 rounded-full bg-sky-soft px-2.5 py-1 text-[11px] font-bold text-primary dark:bg-white/10 dark:text-sky-300">
              {m === "Video Visit" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />} {m}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4 dark:border-white/10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Starting at</p>
            <p className="font-heading text-xl font-extrabold text-navy dark:text-white">${doctor.fee}<span className="text-xs font-semibold text-muted"> /visit*</span></p>
          </div>
          <Link to={`/appointment?doctor=${doctor.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 font-heading text-xs font-bold text-white transition hover:bg-primary-dark">
            <CalendarCheck className="h-3.5 w-3.5" /> Book Now
          </Link>
        </div>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => toggleCompare(doctor.id)} className={`flex flex-1 items-center justify-center gap-1 rounded-full border px-3 py-2 text-xs font-bold transition ${inCompare ? "border-primary bg-primary text-white" : "border-slate-200 text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"}`}>
            <Scale className="h-3.5 w-3.5" /> {inCompare ? "Remove" : "Compare"}
          </button>
          <button type="button" onClick={share} className="flex items-center justify-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white">
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Department card ───────────────────────────────────────────────────── */
export function DepartmentCard({ dept, index = 0, featured = false }: { dept: Department; index?: number; featured?: boolean }) {
  const Icon = deptIcon(dept.icon);
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className={`group flex h-full flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${featured ? "bg-navy text-white shadow-xl shadow-navy/20 dark:bg-gradient-to-br dark:from-navy dark:to-primary-dark" : "border border-slate-100 bg-white shadow-sm hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5"}`}>
      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${featured ? "bg-white/15 text-mint" : "bg-mint text-mint-dark dark:bg-mint-dark/15"}`}><Icon className="h-7 w-7" /></span>
      <h3 className={`mt-5 font-heading text-xl font-extrabold ${featured ? "text-white" : "text-navy dark:text-white"}`}>{dept.name}</h3>
      <p className={`mt-2 flex-1 text-sm leading-relaxed ${featured ? "text-slate-300" : "text-muted dark:text-slate-400"}`}>{dept.short}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{dept.specialists.slice(0, 2).map((s) => <span key={s} className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${featured ? "bg-white/10 text-slate-200" : "bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300"}`}>{s}</span>)}</div>
      <Link to={`/departments/${dept.slug}`} className={`mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold ${featured ? "text-mint" : "text-primary dark:text-sky-300"}`}>Explore Department <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
    </motion.article>
  );
}

/* ── Service card ──────────────────────────────────────────────────────── */
export function ServiceCard({ service, index = 0 }: { service: { id: string; name: string; icon: string; desc: string; benefits: string[] }; index?: number }) {
  const Icon = deptIcon(service.icon) ?? Stethoscope;
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-soft text-primary transition group-hover:bg-primary group-hover:text-white dark:bg-white/10 dark:text-sky-300"><Icon className="h-7 w-7" /></span>
      <h3 className="mt-5 font-heading text-lg font-extrabold text-navy dark:text-white">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-slate-400">{service.desc}</p>
      <ul className="mt-4 space-y-1.5">{service.benefits.map((b) => <li key={b} className="flex items-center gap-2 text-xs font-semibold text-ink dark:text-slate-300"><Check className="h-3.5 w-3.5 text-mint-dark" /> {b}</li>)}</ul>
      <Link to="/appointment" className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-primary dark:text-sky-300">Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
    </motion.article>
  );
}

/* ── Blog card ─────────────────────────────────────────────────────────── */
export function BlogCard({ article, index = 0 }: { article: { slug: string; title: string; excerpt: string; category: string; author: string; date: string; readTime: number; image: string }; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5">
      <Link to={`/blog/${article.slug}`} className="relative block overflow-hidden">
        <img src={article.image} alt={article.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary shadow dark:bg-navy">{article.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted dark:text-slate-400"><span>{article.date}</span><span className="h-1 w-1 rounded-full bg-slate-300" /><span>{article.readTime} min read</span></div>
        <h3 className="mt-2 font-heading text-lg font-extrabold leading-snug text-navy dark:text-white"><Link to={`/blog/${article.slug}`} className="transition hover:text-primary">{article.title}</Link></h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-slate-400">{article.excerpt}</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
          <span className="text-xs font-bold text-ink dark:text-slate-300">{article.author}</span>
          <Link to={`/blog/${article.slug}`} className="inline-flex items-center gap-1 font-heading text-xs font-bold text-primary dark:text-sky-300">Read More <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Testimonial card ──────────────────────────────────────────────────── */
export function TestimonialCard({ t, index = 0 }: { t: { name: string; role: string; rating: number; text: string; image: string }; index?: number }) {
  return (
    <motion.figure initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
      <Stars rating={t.rating} />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink dark:text-slate-300">“{t.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
        <img src={t.image} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
        <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{t.name}</p><p className="text-xs text-muted dark:text-slate-400">{t.role} · Demo testimonial</p></div>
      </figcaption>
    </motion.figure>
  );
}

/* ── Health package card ───────────────────────────────────────────────── */
export function HealthPackageCard({ pkg, index = 0 }: { pkg: { id: string; name: string; price: number; tagline: string; features: string[]; notIncluded: string[]; popular: boolean }; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={`relative flex h-full flex-col rounded-3xl p-7 ${pkg.popular ? "bg-navy text-white shadow-2xl shadow-navy/25 dark:bg-gradient-to-b dark:from-navy dark:to-primary-dark" : "border border-slate-100 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"}`}>
      {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-mint-dark px-4 py-1 text-xs font-extrabold uppercase tracking-wide text-white">Most Popular</span>}
      <h3 className={`font-heading text-xl font-extrabold ${pkg.popular ? "text-white" : "text-navy dark:text-white"}`}>{pkg.name}</h3>
      <p className={`mt-1 text-sm ${pkg.popular ? "text-slate-300" : "text-muted dark:text-slate-400"}`}>{pkg.tagline}</p>
      <p className="mt-5 flex items-end gap-1"><span className={`font-heading text-4xl font-extrabold ${pkg.popular ? "text-white" : "text-navy dark:text-white"}`}>${pkg.price}</span><span className={`pb-1 text-xs font-semibold ${pkg.popular ? "text-slate-300" : "text-muted"}`}>/ person*</span></p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {pkg.features.map((f) => <li key={f} className={`flex items-start gap-2 text-sm ${pkg.popular ? "text-slate-200" : "text-ink dark:text-slate-300"}`}><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> {f}</li>)}
        {pkg.notIncluded.map((f) => <li key={f} className={`flex items-start gap-2 text-sm opacity-50 ${pkg.popular ? "text-slate-300" : "text-muted"}`}><X className="mt-0.5 h-4 w-4 shrink-0" /> {f}</li>)}
      </ul>
      <Link to="/appointment" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-heading text-sm font-bold text-white transition hover:bg-primary-dark"><CalendarCheck className="h-4 w-4" /> Book Package</Link>
      <p className={`mt-3 text-center text-[11px] ${pkg.popular ? "text-slate-400" : "text-muted"}`}>*Illustrative demo pricing — verify with hospital.</p>
    </motion.article>
  );
}

/* ── Search + filter bar ─────────────────────────────────────────────── */
export function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block flex-1">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder}
        className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm font-medium text-ink shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-white/5 dark:text-white" />
    </label>
  );
}
export function FilterPills({ options, active, onSelect }: { options: string[]; active: string; onSelect: (v: string) => void }) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filters">
      {options.map((opt) => <button key={opt} type="button" role="tab" aria-selected={active === opt} onClick={() => onSelect(opt)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${active === opt ? "bg-navy text-white dark:bg-primary" : "border border-slate-200 bg-white text-muted hover:border-primary hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-slate-300"}`}>{opt}</button>)}
    </div>
  );
}
export function EmptyState({ title, desc, action }: { title: string; desc: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-white/5">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-soft text-primary dark:bg-white/10"><SlidersHorizontal className="h-6 w-6" /></span>
      <h3 className="mt-4 font-heading text-lg font-extrabold text-navy dark:text-white">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted dark:text-slate-400">{desc}</p>
      {action}
    </div>
  );
}

