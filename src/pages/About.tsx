import { HeartHandshake, Target, Eye, Award, Users, ShieldPlus, HeartPulse, Stethoscope, GraduationCap, Globe, CheckCircle2, Sparkles, Building2, BadgeCheck, Clock } from "lucide-react";
import { DOCTORS, TESTIMONIALS, STATS } from "../data";
import { PageHero, Reveal, SectionHeading, Counter, CTASection, PrimaryButton } from "../components";
import { TestimonialCard } from "../cards";
import { Newsletter } from "../features";

const IMG_TEAM = "https://images.pexels.com/photos/6129870/pexels-photo-6129870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const IMG_LAB = "https://images.pexels.com/photos/33216715/pexels-photo-33216715.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const IMG_SURGERY = "https://images.pexels.com/photos/18112241/pexels-photo-18112241.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const IMG_HALL = "https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function About() {
  const leadership = DOCTORS.slice(0, 4);
  return (
    <div>
      <PageHero eyebrow="About MediCare Plus — Est. 2010" title="Your Health. Our Priority. Always." desc="A premium international hospital built on compassion, expertise and trust — 15 years, 50,000+ patients, one promise: care that treats you as a person first." crumbs="About Us" />

      {/* Intro with badge */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-3xl bg-mint/40 blur-2xl" />
              <img src={IMG_TEAM} alt="Medical team caring for a patient" className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-premium" />
              <div className="absolute -bottom-6 right-6 rounded-3xl bg-navy px-6 py-5 text-white shadow-xl ring-1 ring-white/10">
                <p className="font-heading text-3xl font-extrabold">15+</p>
                <p className="text-xs font-semibold tracking-widest uppercase text-mint">Years of Excellence</p>
                <p className="mt-2 flex items-center gap-1 text-xs text-slate-300"><BadgeCheck className="h-3.5 w-3.5 text-mint" /> JCI-Inspired Care</p>
              </div>
              <div className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-2xl bg-white p-4 shadow-xl dark:bg-navy lg:flex">
                <img src={DOCTORS[0].image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                <div className="ml-3">
                  <p className="font-heading text-sm font-extrabold text-navy dark:text-white">Dr. Amelia Carter</p>
                  <p className="text-xs text-muted">Chief of Cardiology</p>
                  <p className="text-xs font-bold text-mint-dark">● Leading our heart program</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title="A hospital built around people, not procedures" desc="MediCare Plus brings together 250+ specialists, 12 departments and modern facilities — with one promise: care that treats you as a person first." />
            <div className="mt-8 space-y-4">
              {[
                { icon: HeartHandshake, title: "Patient-first philosophy", desc: "Every decision starts with your goals, questions and comfort — not a checklist." },
                { icon: Award, title: "International standards", desc: "Accredited processes, evidence-based protocols and continuous quality review." },
                { icon: Globe, title: "Care for everyone", desc: "Multilingual staff, family-centered wards and accessible pricing (demo)." },
              ].map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-mint-dark shadow-sm"><v.icon className="h-5 w-5" /></span>
                    <div><h3 className="font-heading text-base font-extrabold text-navy dark:text-white">{v.title}</h3><p className="mt-1 text-sm text-muted dark:text-slate-400">{v.desc}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-soft px-4 py-2 text-xs font-bold text-primary dark:bg-white/10"><Building2 className="h-4 w-4" /> 120 Beds</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-xs font-bold text-navy dark:bg-mint-dark/20"><Users className="h-4 w-4" /> 250+ Doctors</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700 dark:bg-amber-500/10"><Award className="h-4 w-4" /> 12 Specialties</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our Journey" title="From a small clinic to a medical center" desc="Editable sample timeline — replace with your hospital's real history." />
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-mint-dark to-transparent sm:block lg:left-1/2" />
            {[
              { year: "2010", title: "Community Clinic Founded", desc: "20 beds, 8 doctors, one vision: personal, world-class medicine.", icon: Building2 },
              { year: "2014", title: "12 Departments Launched", desc: "Cardiology, Neurology, Pediatrics and more — coordinated care under one roof.", icon: Stethoscope },
              { year: "2018", title: "Advanced Diagnostics", desc: "MRI, CT, digital lab and cardiac cath lab — same-day results.", icon: Sparkles },
              { year: "2023", title: "50,000+ Patients", desc: "Trusted by families across Springfield — 4.9/5 average rating (demo).", icon: HeartPulse },
            ].map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08} className={`relative mt-8 flex gap-6 sm:gap-8 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={`hidden w-1/2 lg:block ${i % 2 === 1 ? "text-left" : "text-right"}`}>
                  {i % 2 === 1 ? null : <div><p className="font-heading text-sm font-extrabold text-primary">{t.year}</p><h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">{t.title}</h3><p className="text-sm text-muted dark:text-slate-400">{t.desc}</p></div>}
                </div>
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-4 ring-white dark:ring-[#0b1d2e] sm:h-12 sm:w-12"><t.icon className="h-5 w-5" /></div>
                <div className="w-1/2 lg:w-1/2">
                  {i % 2 === 0 ? null : <div className="lg:text-left"><p className="font-heading text-sm font-extrabold text-primary">{t.year}</p><h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">{t.title}</h3><p className="text-sm text-muted dark:text-slate-400">{t.desc}</p></div>}
                  <div className="sm:hidden"><p className="font-heading text-sm font-extrabold text-primary">{t.year}</p><h3 className="font-heading text-base font-extrabold text-navy dark:text-white">{t.title}</h3><p className="text-sm text-muted">{t.desc}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-10 max-w-2xl rounded-3xl bg-sky-soft p-6 text-center font-heading text-sm font-bold text-navy dark:bg-white/5 dark:text-white">Note: This story is editable sample content for the template. Replace it with your hospital's real history in src/data.ts → README.</Reveal>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What Drives Us" title="Mission, Vision & Promise" desc="Transparent care, honest guidance and respect for every patient's dignity." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "Our Mission", desc: "To deliver compassionate, evidence-based healthcare that improves lives — through expert specialists, modern technology and human connection.", accent: "primary" },
            { icon: Eye, title: "Our Vision", desc: "To be the most trusted medical center in our region — where every family feels confident, informed and cared for.", accent: "mint" },
            { icon: ShieldPlus, title: "Our Promise", desc: "Transparent care, honest guidance and respect for dignity, privacy and choices — always.", accent: "navy" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="group h-full rounded-[1.75rem] border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-premium dark:border-white/10 dark:bg-white/5">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ${c.accent === "primary" ? "bg-primary" : c.accent === "mint" ? "bg-mint-dark" : "bg-navy"}`}><c.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-heading text-xl font-extrabold text-navy dark:text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: HeartPulse, title: "Compassion", desc: "Kindness in every interaction" },
            { icon: Stethoscope, title: "Excellence", desc: "Highest clinical standards" },
            { icon: Users, title: "Teamwork", desc: "Coordinated multidisciplinary care" },
            { icon: GraduationCap, title: "Learning", desc: "Continuous education & research" },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="flex items-center gap-4 rounded-3xl bg-mint/50 p-5 dark:bg-mint-dark/10">
                <v.icon className="h-7 w-7 shrink-0 text-mint-dark" />
                <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{v.title}</p><p className="text-xs text-muted dark:text-slate-400">{v.desc}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats dark */}
      <section className="relative overflow-hidden bg-navy py-14 text-white dark:bg-black/30">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-4xl font-extrabold text-mint tracking-tight"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm font-semibold text-slate-300">{s.label}</p>
              <p className="mt-1 text-xs text-slate-400">Trusted care since 2010</p>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Facilities" title="Designed for healing" desc="Calm, clean and thoughtfully designed spaces that support recovery." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { img: IMG_SURGERY, title: "Operating Theatres", desc: "8 sterile surgical suites with advanced anesthesia and monitoring.", stat: "8 Theatres" },
            { img: IMG_LAB, title: "Imaging & Laboratory", desc: "MRI, CT, digital X-ray and accredited pathology laboratory.", stat: "24/7 Lab" },
            { img: IMG_HALL, title: "Patient Wards", desc: "Private and shared rooms with family seating and 24/7 nursing.", stat: "120 Beds" },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                <div className="relative overflow-hidden">
                  <img src={f.img} alt={f.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-navy shadow">{f.stat}</span>
                </div>
                <div className="p-6"><h3 className="font-heading text-lg font-extrabold text-navy dark:text-white">{f.title}</h3><p className="mt-1.5 text-sm text-muted dark:text-slate-400">{f.desc}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="flex items-center gap-2 text-sm font-bold text-navy dark:text-white"><CheckCircle2 className="h-5 w-5 text-mint-dark" /> Accredited processes · Evidence-based protocols · Continuous quality review</p>
            <PrimaryButton to="/departments">Explore Departments</PrimaryButton>
          </div>
        </Reveal>
      </section>

      {/* Leadership */}
      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Leadership Team" title="Meet our medical leaders" desc="Sample leadership — replace with your executive and clinical team." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06}>
                <article className="group overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white text-center shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                  <div className="relative">
                    <img src={d.image} alt={d.name} loading="lazy" className="aspect-square w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary shadow">{d.department}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-base font-extrabold text-navy dark:text-white">{d.name}</h3>
                    <p className="text-sm font-semibold text-primary dark:text-sky-300">{d.title}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted dark:text-slate-400"><Clock className="h-3 w-3" /> {d.experience} years · ★ {d.rating}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center"><PrimaryButton to="/doctors">Meet All Doctors</PrimaryButton></Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Patient Voices" title="Trusted by families" desc="Demo testimonials — replace with verified stories." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">{TESTIMONIALS.slice(0, 3).map((t, i) => <TestimonialCard key={t.id} t={t} index={i} />)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8"><Newsletter /></section>

      <CTASection title="Experience care that puts you first" desc="Join 50,000+ patients who trust MediCare Plus. Book a demo appointment today — takes 60 seconds." />
    </div>
  );
}
