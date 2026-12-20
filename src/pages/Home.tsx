import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarCheck, ArrowRight, Phone, HeartHandshake, Users, ShieldPlus, HeartPulse,
  Star, Check, Clock, MapPin, Video, ChevronRight, ChevronLeft, ArrowUpRight, Play, Shield
} from "lucide-react";
import { DEPARTMENTS, DOCTORS, SERVICES, TESTIMONIALS, FACILITIES, BLOG, FAQS, STATS, HOSPITAL } from "../data";
import { DoctorCard, DepartmentCard, ServiceCard, BlogCard } from "../cards";
import { Reveal, SectionHeading, Counter, FAQAccordion, CTASection, PrimaryButton, GhostButton } from "../components";
import { Newsletter, InsuranceBanner, CookieBanner, CompareBar } from "../features";
import { MiniDashboard } from "./MyPages";
import { useApp } from "../context";

const HERO_IMG = "https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const HERO_IMG_2 = "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function Home() {
  const [testiIdx, setTestiIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { pushToast } = useApp();
  const featuredDoctors = DOCTORS.filter((d) => d.featured).slice(0, 4);
  const homeDepts = DEPARTMENTS.slice(0, 6);
  const homeServices = SERVICES.slice(0, 4);
  const homeArticles = BLOG.slice(0, 3);
  const homeFaqs = FAQS.slice(0, 4);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setTestiIdx((i) => (i + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="hero-grid relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-canvas dark:from-navy dark:via-[#0e2a44] dark:to-[#0b1d2e]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-mint/50 blur-3xl dark:bg-mint-dark/10" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm dark:bg-white/10 dark:text-sky-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint-dark" /> Expert Care. Every Time. <span className="hidden sm:inline text-muted dark:text-slate-400">· No.1 Rated in Springfield</span>
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-navy dark:text-white sm:text-5xl lg:text-6xl">
              Your Health Deserves the <span className="text-primary dark:text-sky-300">Best Care.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted dark:text-slate-400">
              Compassionate care, experienced specialists and modern healthcare services for you and your family.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton to="/appointment">Book Appointment</PrimaryButton>
              <GhostButton to="/services">Explore Services</GhostButton>
              <button type="button" onClick={() => pushToast("Video tour (demo)", "Replace this with your hospital's real introduction video.", "info")} className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-heading text-sm font-bold text-white transition hover:bg-navy-light dark:bg-white dark:text-navy">
                <Play className="h-4 w-4 fill-white dark:fill-navy" /> Watch Tour
              </button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <a href={`tel:${HOSPITAL.emergency.replace(/[^0-9+]/g, "")}`} className="flex items-center gap-2 font-bold text-navy dark:text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-400/10"><Phone className="h-4 w-4" /></span>
                Emergency: {HOSPITAL.emergency}
              </a>
              <span className="flex items-center gap-2 text-muted dark:text-slate-400"><Clock className="h-4 w-4 text-mint-dark" /> Open Mon–Fri 8AM–8PM</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-mint-dark"><Check className="h-4 w-4" /> 4.9/5 from 2,100+ reviews</span>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/70 pt-8 dark:border-white/10 sm:grid-cols-4">
              {[
                { icon: HeartHandshake, title: "Patient First", desc: "Your well-being comes first" },
                { icon: Users, title: "Expert Team", desc: "Highly qualified doctors" },
                { icon: ShieldPlus, title: "Advanced Care", desc: "Modern facilities" },
                { icon: HeartPulse, title: "24/7 Support", desc: "Round-the-clock care" },
              ].map((f) => (
                <div key={f.title}>
                  <f.icon className="h-6 w-6 text-primary dark:text-sky-300" />
                  <p className="mt-2 font-heading text-xs font-extrabold uppercase tracking-wide text-navy dark:text-white">{f.title}</p>
                  <p className="mt-0.5 text-xs text-muted dark:text-slate-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/20">
              <img src={HERO_IMG} alt="Smiling doctor at MediCare Plus hospital" className="aspect-[4/4.6] w-full object-cover object-top sm:aspect-[4/3.8] lg:aspect-[4/4.4]" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
              {/* bottom gradient stat pill */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/90 p-3 backdrop-blur sm:left-5 sm:right-5 dark:bg-navy/90">
                <span className="flex items-center gap-2 text-xs font-bold text-navy dark:text-white"><Shield className="h-4 w-4 text-mint-dark" /> JCI-Inspired Safety Standards</span>
                <span className="text-xs font-bold text-primary dark:text-sky-300">Since 2010 →</span>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="absolute -left-3 top-8 rounded-2xl bg-white p-4 shadow-xl dark:bg-navy sm:-left-8">
              <div className="flex items-center gap-3">
                <img src={DOCTORS[0].image} alt="Dr. Amelia Carter" className="h-11 w-11 rounded-full object-cover object-top" />
                <div>
                  <p className="font-heading text-sm font-extrabold text-navy dark:text-white">Dr. Amelia Carter</p>
                  <p className="text-xs text-muted dark:text-slate-400">Chief Cardiologist</p>
                </div>
                <span className="ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-mint text-mint-dark"><Check className="h-4 w-4" /></span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs font-bold text-amber-500"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9 · 342 reviews · <span className="text-mint-dark">● Available</span></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="absolute -right-3 bottom-16 rounded-2xl bg-navy p-4 text-white shadow-xl sm:-right-6">
              <p className="flex items-center gap-2 font-heading text-sm font-extrabold"><Video className="h-4 w-4 text-mint" /> Next Available</p>
              <p className="mt-1 text-xs text-slate-300">Today, 2:30 PM · Video Visit</p>
              <Link to="/appointment" className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white hover:bg-primary-dark">
                <CalendarCheck className="h-3.5 w-3.5" /> Book Now
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="absolute -bottom-5 left-6 rounded-2xl bg-white px-5 py-3.5 shadow-xl dark:bg-navy">
              <p className="font-heading text-lg font-extrabold text-navy dark:text-white">50,000+</p>
              <p className="text-xs text-muted dark:text-slate-400">Patients cared for</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/5 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-3xl font-extrabold text-primary dark:text-sky-300 sm:text-4xl"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-1 text-sm font-semibold text-muted dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="mt-6">
          <MiniDashboard />
        </div>
      </section>

      {/* ── DEPARTMENTS ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Explore Our Departments" title="Our Specialties" desc="Twelve specialized departments working together to give you complete, coordinated care." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeDepts.map((d, i) => <DepartmentCard key={d.slug} dept={d} index={i} featured={i === 0} />)}
        </div>
        <Reveal className="mt-10 text-center">
          <GhostButton to="/departments">Explore All Departments</GhostButton>
        </Reveal>
      </section>

      {/* ── FEATURED DOCTORS ───────────────────────────────────────────── */}
      <section className="bg-white py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Meet Our Experts" title="Featured Doctors" desc="Hand-picked specialists trusted by thousands — save, compare and book in seconds." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}
          </div>
          <Reveal className="mt-10 text-center">
            <GhostButton to="/doctors">View All Doctors</GhostButton>
          </Reveal>
        </div>
      </section>

      {/* ── WHY CHOOSE US ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img src={HERO_IMG_2} alt="Doctor consulting a patient at MediCare Plus" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-xl" />
              <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-3xl bg-white p-5 shadow-xl dark:bg-navy sm:left-10 sm:right-auto">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-mint-dark"><HeartHandshake className="h-7 w-7" /></span>
                <div>
                  <p className="font-heading text-lg font-extrabold text-navy dark:text-white">Your health. Our commitment.</p>
                  <p className="text-sm text-muted dark:text-slate-400">Together, for a healthier tomorrow.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Why Choose Us" title="Care that puts you first, always" desc="We combine international medical standards with genuine human warmth — so every visit feels personal." />
            <div className="mt-8 space-y-4">
              {[
                { title: "Experienced specialists", desc: "Board-certified doctors with 10–18 years of experience across 12 specialties." },
                { title: "Advanced technology", desc: "Digital imaging, accredited laboratory and modern operating theatres." },
                { title: "Transparent, honest care", desc: "Clear explanations, written treatment plans and no unnecessary procedures." },
                { title: "Easy access", desc: "Online demo booking, video visits and same-week appointments for most specialties." },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-mint-dark"><Check className="h-5 w-5" strokeWidth={3} /></span>
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-navy dark:text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────── */}
      <section className="bg-sky-soft/60 py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Offer" title="Our Medical Services" desc="From everyday consultations to advanced diagnostics — everything under one roof." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
          <Reveal className="mt-10 text-center">
            <GhostButton to="/services">View All Services</GhostButton>
          </Reveal>
        </div>
      </section>

      {/* ── APPOINTMENT PROCESS ────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How It Works" title="Book in 4 Simple Steps" desc="Our demo booking wizard takes less than a minute — no account needed." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", title: "Choose Department", desc: "Pick the specialty that matches your concern." },
            { n: "02", title: "Select Doctor", desc: "Compare specialists, ratings and availability." },
            { n: "03", title: "Pick Date & Time", desc: "Choose a slot that fits your schedule." },
            { n: "04", title: "Confirm Details", desc: "Review and confirm your demo booking." },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5">
                <span className="font-heading text-5xl font-extrabold text-sky-soft dark:text-white/10">{s.n}</span>
                <h3 className="mt-3 font-heading text-lg font-extrabold text-navy dark:text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted dark:text-slate-400">{s.desc}</p>
                {i < 3 && <ChevronRight className="absolute right-5 top-7 hidden h-5 w-5 text-slate-300 lg:block" />}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <PrimaryButton to="/appointment">Start Demo Booking</PrimaryButton>
        </Reveal>
      </section>

      {/* ── TESTIMONIALS CAROUSEL ───────────────────────────────────────── */}
      <section className="bg-navy py-20 text-white dark:bg-black/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" /> Patient Stories
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">What Our Patients Say</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">Demo testimonials — replace with real patient stories when customizing.</p>
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="relative">
              <motion.figure key={testiIdx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-[2rem] bg-white/5 p-8 text-center backdrop-blur sm:p-12">
                <div className="flex justify-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />)}</div>
                <blockquote className="mt-5 text-lg leading-relaxed text-slate-100 sm:text-xl">“{TESTIMONIALS[testiIdx].text}”</blockquote>
                <figcaption className="mt-6 flex items-center justify-center gap-3">
                  <img src={TESTIMONIALS[testiIdx].image} alt={TESTIMONIALS[testiIdx].name} className="h-12 w-12 rounded-full object-cover" />
                  <span className="text-left">
                    <span className="block font-heading text-sm font-extrabold">{TESTIMONIALS[testiIdx].name}</span>
                    <span className="block text-xs text-slate-400">{TESTIMONIALS[testiIdx].role}</span>
                  </span>
                </figcaption>
              </motion.figure>
              <button type="button" onClick={() => setTestiIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} aria-label="Previous testimonial" className="absolute left-0 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:flex"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => setTestiIdx((i) => (i + 1) % TESTIMONIALS.length)} aria-label="Next testimonial" className="absolute right-0 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:flex"><ChevronRight className="h-5 w-5" /></button>
            </div>
            <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Testimonials">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === testiIdx} aria-label={`Testimonial ${i + 1}`} onClick={() => setTestiIdx(i)} className={`h-2.5 rounded-full transition-all ${i === testiIdx ? "w-8 bg-mint-dark" : "w-2.5 bg-white/25 hover:bg-white/50"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FACILITIES ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Inside MediCare Plus" title="Hospital Facilities" desc="Modern, calming spaces designed around patient comfort and clinical excellence." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.name} delay={(i % 3) * 0.08}>
              <article className="group h-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
                <div className="relative overflow-hidden">
                  <img src={f.image} alt={f.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{f.stat}</span>
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">{f.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-slate-400">{f.desc}</p>
                  <Link to="/about" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline dark:text-sky-300">Learn more <ArrowRight className="h-3 w-3" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── INSURANCE + BLOG ────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal><InsuranceBanner /></Reveal>
      </div>
      <section className="bg-white py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Health Journal" title="Latest Health Articles" desc="Evidence-based guidance from our specialists — educational content, not medical advice." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeArticles.map((a, i) => <BlogCard key={a.slug} article={a} index={i} />)}
          </div>
          <Reveal className="mt-10 text-center">
            <GhostButton to="/blog">Read All Articles</GhostButton>
          </Reveal>
        </div>
      </section>

      {/* ── NEWSLETTER ─────────────────────────────────────────────────── */}
      <div className="py-12">
        <Reveal><Newsletter /></Reveal>
      </div>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" desc="Quick answers about appointments, departments and patient care." />
        <Reveal className="mt-10">
          <FAQAccordion items={homeFaqs} />
        </Reveal>
        <Reveal className="mt-8 text-center">
          <Link to="/faq" className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-primary hover:underline dark:text-sky-300">
            View all FAQs <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* ── CONTACT STRIP ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/5 sm:grid-cols-3">
            {[
              { icon: Phone, title: "Call Us", desc: HOSPITAL.phone, sub: "Mon–Fri, 8AM–8PM" },
              { icon: MapPin, title: "Visit Us", desc: "1200 Wellness Avenue", sub: "Medical District, Springfield" },
              { icon: Clock, title: "Emergency", desc: HOSPITAL.emergency, sub: "24/7 emergency care" },
            ].map((c) => (
              <div key={c.title} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300"><c.icon className="h-5 w-5" /></span>
                <div>
                  <p className="font-heading text-sm font-extrabold text-navy dark:text-white">{c.title}</p>
                  <p className="text-sm font-semibold text-ink dark:text-slate-200">{c.desc}</p>
                  <p className="text-xs text-muted dark:text-slate-400">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <CTASection />
      <CookieBanner />
      <CompareBar />
    </div>
  );
}
