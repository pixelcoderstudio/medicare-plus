import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertTriangle, MessageSquare, User, AtSign, Tag, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { HOSPITAL } from "../data";
import { PageHero, Reveal, SectionHeading, CTASection } from "../components";
import { useApp } from "../context";

const SUBJECTS = ["General Inquiry", "Appointment Help", "Insurance & Billing", "Feedback", "Other"];

export default function ContactPage() {
  const { pushToast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "General Inquiry", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please write a message (at least 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length > 0) { pushToast("Check the form", "Please fix the highlighted fields and try again.", "info"); return; }
    setSent(true); pushToast("Demo message sent", "This is a demonstration — no message was actually sent.", "success");
  };
  const inputCls = (hasErr: boolean) => `w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition focus:ring-4 dark:bg-white/5 dark:text-white ${hasErr ? "border-red-400 focus:ring-red-100" : "border-slate-200 focus:border-primary focus:ring-primary/10 dark:border-white/10"}`;

  return (
    <div>
      <PageHero eyebrow="Contact Us — We're Here 24/7" title="We're Here to Help" desc="Questions, feedback or appointment help — reach out anytime. Demo form with validation — nothing is transmitted." crumbs="Contact" />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-xs font-bold text-navy"><Building2 className="h-4 w-4" /> Free Parking</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-3.5 py-2 text-xs font-bold text-primary"><ShieldCheck className="h-4 w-4" /> Wheelchair Accessible</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-bold text-white"><Sparkles className="h-4 w-4 text-mint" /> Multilingual Staff</span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Phone, title: "Call Us", lines: [HOSPITAL.phone, `Emergency: ${HOSPITAL.emergency}`], cta: `tel:${HOSPITAL.phone.replace(/[^0-9+]/g,"")}`, ctaLabel: "Call Now" },
            { icon: Mail, title: "Email Us", lines: [HOSPITAL.email, "Replies within 1 business day"], cta: `mailto:${HOSPITAL.email}`, ctaLabel: "Email Us" },
            { icon: MapPin, title: "Visit Us", lines: [HOSPITAL.address], cta: "https://maps.google.com/?q=hospital", ctaLabel: "Directions" },
            { icon: Clock, title: "Opening Hours", lines: HOSPITAL.hours.map((h) => `${h.day}: ${h.time}`), cta: "/appointment", ctaLabel: "Book Online" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="group h-full rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-soft text-primary group-hover:bg-primary group-hover:text-white transition dark:bg-white/10 dark:text-sky-300"><c.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 font-heading text-base font-extrabold text-navy dark:text-white">{c.title}</h3>
                {c.lines.map((l) => <p key={l} className="mt-1 text-sm text-muted dark:text-slate-400">{l}</p>)}
                <a href={c.cta} target={c.cta.startsWith("http") ? "_blank" : undefined} rel={c.cta.startsWith("http") ? "noreferrer" : undefined} className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline dark:text-sky-300">{c.ctaLabel} →</a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <SectionHeading align="left" eyebrow="Send a Message" title="Contact form" desc="Demo form with validation — nothing is transmitted. We typically reply within one business day (real hospital)." />
            <div className="mt-6">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[1.75rem] border border-slate-100 bg-white p-8 text-center shadow-premium dark:border-white/10 dark:bg-white/5">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint text-mint-dark shadow-sm"><CheckCircle2 className="h-8 w-8" /></span>
                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-navy dark:text-white">Message received (demo)</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted dark:text-slate-400">Thank you, {form.name}. This is a frontend demonstration — no message was sent. In a real deployment, this connects to your email or CRM.</p>
                  <button type="button" onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "General Inquiry", message: "" }); }} className="mt-6 rounded-full border-2 border-slate-200 px-6 py-3 font-heading text-sm font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white">Send Another Message</button>
                </motion.div>
              ) : (
                <form onSubmit={submit} noValidate className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><User className="h-4 w-4 text-primary" /> Full Name *</label>
                      <input id="ct-name" type="text" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className={inputCls(!!errors.name)} />
                      {errors.name && <p role="alert" className="mt-1.5 text-xs font-semibold text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="ct-email" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><AtSign className="h-4 w-4 text-primary" /> Email *</label>
                      <input id="ct-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={inputCls(!!errors.email)} />
                      {errors.email && <p role="alert" className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="ct-subject" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><Tag className="h-4 w-4 text-primary" /> Subject</label>
                      <select id="ct-subject" value={form.subject} onChange={(e) => set("subject", e.target.value)} className={inputCls(false)}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="ct-msg" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><MessageSquare className="h-4 w-4 text-primary" /> Message *</label>
                      <textarea id="ct-msg" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="How can we help you? (demo — don't enter real medical details)" className={inputCls(!!errors.message)} />
                      {errors.message && <p role="alert" className="mt-1.5 text-xs font-semibold text-red-500">{errors.message}</p>}
                    </div>
                  </div>
                  <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark hover:-translate-y-0.5"><Send className="h-4 w-4" /> Send Message (Demo)</button>
                  <p className="mt-3 text-center text-xs text-muted dark:text-slate-400">By submitting, you agree this is a demonstration form. No medical advice.</p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading align="left" eyebrow="Find Us" title="Our location" desc="Illustrated map placeholder — replace with your Google Maps embed." />
            <div className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-sky-soft shadow-sm dark:border-white/10 dark:bg-white/5">
              <svg viewBox="0 0 600 420" className="h-[420px] w-full" role="img" aria-label="Illustrated map placeholder showing hospital location">
                <defs><pattern id="grid-contact" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1769AA" strokeOpacity="0.12" strokeWidth="1" /></pattern></defs>
                <rect width="600" height="420" fill="url(#grid-contact)" />
                <path d="M0 180 C120 160 200 220 320 190 S520 140 600 170" fill="none" stroke="#24A88A" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
                <path d="M140 0 C160 120 120 240 180 420" fill="none" stroke="#1769AA" strokeWidth="12" strokeLinecap="round" opacity="0.25" />
                <path d="M0 320 C180 300 360 340 600 300" fill="none" stroke="#1769AA" strokeWidth="10" strokeLinecap="round" opacity="0.18" />
                <circle cx="300" cy="200" r="52" fill="#1769AA" opacity="0.12" /><circle cx="300" cy="200" r="34" fill="#1769AA" opacity="0.18" />
                <g transform="translate(300 200)"><circle r="26" fill="#1769AA" /><path d="M0 -12 V12 M-12 0 H12" stroke="white" strokeWidth="6" strokeLinecap="round" /></g>
                <g transform="translate(300 118)"><rect x="-78" y="-20" width="156" height="34" rx="17" fill="#12304A" /><text x="0" y="3" textAnchor="middle" fill="white" fontSize="13" fontWeight="700" fontFamily="Manrope, sans-serif">MediCare Plus</text></g>
                <text x="60" y="60" fontSize="12" fill="#788899" fontFamily="Inter, sans-serif">Wellness Avenue</text>
                <text x="440" y="380" fontSize="12" fill="#788899" fontFamily="Inter, sans-serif">Medical District</text>
              </svg>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur dark:bg-navy/95">
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /><div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{HOSPITAL.address}</p><p className="text-xs text-muted dark:text-slate-400">Free parking · Wheelchair accessible · Family seating</p></div></div>
                <a href="https://maps.google.com/?q=hospital" target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 font-heading text-xs font-bold text-white hover:bg-primary-dark">Get Directions</a>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-400/20 dark:bg-amber-400/10">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-100"><strong>Placeholder contact details:</strong> Phone, email and address are editable samples. Replace them in <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">src/data.ts</code> with your hospital's real information.</p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { k: "Phone", v: HOSPITAL.phone },
                { k: "Emergency", v: HOSPITAL.emergency },
                { k: "Email", v: HOSPITAL.email },
              ].map((c) => (
                <div key={c.k} className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-100 dark:bg-white/5 dark:ring-white/10">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted">{c.k}</p><p className="mt-1 font-heading text-sm font-extrabold text-navy dark:text-white">{c.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
