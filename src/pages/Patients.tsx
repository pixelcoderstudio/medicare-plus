import { useState } from "react";
import {
  UserPlus, ClipboardList, Clock, Scale, ShieldCheck, FileText, Phone,
  Download, Check, Info, CalendarCheck,
} from "lucide-react";
import { FAQS } from "../data";
import { PageHero, Reveal, SectionHeading, FAQAccordion, CTASection, PrimaryButton } from "../components";
import { useApp } from "../context";

const FORMS = [
  { name: "New Patient Registration Form", size: "PDF · 2 pages" },
  { name: "Medical History Questionnaire", size: "PDF · 4 pages" },
  { name: "Insurance Pre-Authorization Form", size: "PDF · 2 pages" },
  { name: "Consent for Treatment Form", size: "PDF · 1 page" },
];

export default function PatientsPage() {
  const { pushToast } = useApp();
  const [downloading, setDownloading] = useState<string | null>(null);
  const patientFaqs = FAQS.filter((f) => f.category === "Patient");

  const handleDownload = (name: string) => {
    setDownloading(name);
    setTimeout(() => {
      setDownloading(null);
      pushToast("Demo download", `"${name}" is a placeholder — no real file exists in this template.`, "info");
    }, 900);
  };

  return (
    <div>
      <PageHero eyebrow="Patient Information" title="Your Guide to a Smooth Visit" desc="Everything new patients need to know — preparation, visiting hours, rights, insurance and downloadable forms. Educational information only." crumbs="Patient Information" />

      {/* New patient guide */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="New Patient Guide" title="Your first visit, step by step" desc="A calm, prepared first visit makes all the difference." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: UserPlus, n: "Step 1", title: "Register", desc: "Complete registration online (demo) or at reception with photo ID." },
            { icon: ClipboardList, n: "Step 2", title: "Share History", desc: "Bring medication lists, allergies and recent test results." },
            { icon: Clock, n: "Step 3", title: "Arrive Early", desc: "Check in 10–15 minutes before your appointment time." },
            { icon: CalendarCheck, n: "Step 4", title: "Follow Up", desc: "Book follow-ups and ask questions before you leave." },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white"><s.icon className="h-6 w-6" /></span>
                <p className="mt-4 text-xs font-extrabold uppercase tracking-widest text-primary dark:text-sky-300">{s.n}</p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-navy dark:text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted dark:text-slate-400">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Preparation + visiting */}
      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading align="left" eyebrow="Appointment Preparation" title="How to prepare" />
            <div className="mt-6 space-y-3">
              {[
                "Arrive 10–15 minutes early and bring photo ID.",
                "List all current medications, vitamins and supplements.",
                "Note your symptoms, when they started and what helps.",
                "Ask about fasting requirements for blood tests.",
                "For video visits, test your camera and microphone beforehand.",
                "Bring a family member or friend for support if you wish.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-canvas p-4 dark:bg-white/5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint-dark" strokeWidth={3} />
                  <p className="text-sm font-medium text-ink dark:text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading align="left" eyebrow="Visiting Information" title="Visiting hours & guidance" />
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                <h3 className="flex items-center gap-2 font-heading text-base font-extrabold text-navy dark:text-white"><Clock className="h-5 w-5 text-primary" /> General Visiting Hours</h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[["Monday – Friday", "10:00 AM – 8:00 PM"], ["Saturday", "10:00 AM – 6:00 PM"], ["Sunday & Holidays", "12:00 PM – 6:00 PM"], ["ICU / Maternity", "Restricted — ask staff"]].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-white/10">
                      <dt className="text-muted dark:text-slate-400">{k}</dt>
                      <dd className="font-bold text-navy dark:text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs text-muted dark:text-slate-400">Sample hours for demonstration — confirm with the hospital before visiting.</p>
              </div>
              <div className="rounded-3xl bg-mint/50 p-6 dark:bg-mint-dark/10">
                <h3 className="font-heading text-base font-extrabold text-navy dark:text-white">Visitor guidelines</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted dark:text-slate-400">
                  <li>• Maximum 2 visitors per patient at a time.</li>
                  <li>• Children under 12 must be accompanied by an adult.</li>
                  <li>• Please switch phones to silent in patient areas.</li>
                  <li>• Do not visit if you are unwell — protect our patients.</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rights + insurance */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" eyebrow="Patient Rights" title="Your rights, respected" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, title: "Privacy & Confidentiality", desc: "Your records are private and shared only with your consent." },
                { icon: Scale, title: "Informed Consent", desc: "You receive clear explanations before any procedure." },
                { icon: FileText, title: "Access to Records", desc: "You may request copies of your medical records." },
                { icon: Phone, title: "Second Opinions", desc: "You may seek a second opinion at any time." },
              ].map((r) => (
                <div key={r.title} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <r.icon className="h-6 w-6 text-primary dark:text-sky-300" />
                  <h3 className="mt-3 font-heading text-sm font-extrabold text-navy dark:text-white">{r.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-400">{r.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading align="left" eyebrow="Insurance Information" title="Coverage & billing (demo)" />
            <div className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
              <div className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4 dark:bg-amber-400/10">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-200">
                  The following is <strong>editable sample content</strong> for the template. Real coverage depends on your insurer and plan — always verify directly with both.
                </p>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-muted dark:text-slate-400">
                <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> We work with 120+ insurance plans (sample figure).</li>
                <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Bring your insurance card and photo ID to every visit.</li>
                <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Pre-authorization may be required for procedures.</li>
                <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Itemized bills are available on request.</li>
                <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Self-pay patients receive transparent estimates before treatment.</li>
              </ul>
              <div className="mt-5">
                <PrimaryButton to="/contact">Ask About Coverage</PrimaryButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Forms */}
      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Downloadable Forms" title="Sample patient forms" desc="Placeholder forms for demonstration — replace with your hospital's real documents." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {FORMS.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.06}>
                <div className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300"><FileText className="h-6 w-6" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-extrabold text-navy dark:text-white">{f.name}</p>
                    <p className="text-xs text-muted dark:text-slate-400">{f.size} · Sample</p>
                  </div>
                  <button type="button" onClick={() => handleDownload(f.name)} disabled={downloading === f.name} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 font-heading text-xs font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
                    <Download className="h-3.5 w-3.5" /> {downloading === f.name ? "Preparing…" : "Download"}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Patient FAQs" title="Questions patients ask us" />
        <Reveal className="mt-10">
          <FAQAccordion items={patientFaqs} />
        </Reveal>
      </section>

      <CTASection />
    </div>
  );
}
