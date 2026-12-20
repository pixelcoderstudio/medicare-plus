import { useSearchParams } from "react-router-dom";
import { ShieldCheck, Clock, CalendarCheck, FileText, CheckCircle2, Phone } from "lucide-react";
import { AppointmentWizard } from "../booking";
import { PageHero, Reveal } from "../components";
import { TrustStrip } from "../features";

export default function AppointmentPage() {
  const [params] = useSearchParams();
  const doctor = params.get("doctor") ?? "";
  const department = params.get("department") ?? "";

  return (
    <div>
      <PageHero eyebrow="Appointment Booking — Demo Experience" title="Book Your Appointment" desc="Beautiful 5-step demo wizard: department, doctor, date & time, details, review. No account needed — data stays in your browser." crumbs="Book Appointment" />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: CalendarCheck, title: "Under 1 Minute", desc: "5 quick steps, no registration required." },
              { icon: Clock, title: "Flexible Slots", desc: "Morning & afternoon demo availability." },
              { icon: ShieldCheck, title: "Private by Design", desc: "Data stays in your browser — never sent." },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3.5 rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-mint-dark"><f.icon className="h-5 w-5" /></span>
                <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{f.title}</p><p className="text-xs text-muted dark:text-slate-400">{f.desc}</p></div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-6">
          <AppointmentWizard initialDoctor={doctor} initialDepartment={department} />
        </Reveal>

        <Reveal className="mt-8">
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h3 className="flex items-center gap-2 font-heading text-base font-extrabold text-navy dark:text-white"><FileText className="h-5 w-5 text-primary" /> Before you book — please read</h3>
            <div className="mt-4 grid gap-3 text-sm text-muted dark:text-slate-400 sm:grid-cols-2">
              <p className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Arrive 10–15 min early, bring photo ID & medication list.</p>
              <p className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> Video visits need quiet space + stable internet.</p>
              <p className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> This is a <strong className="text-navy dark:text-white">frontend demo</strong> — no real appointment is created.</p>
              <p className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-red-500" /> For genuine medical needs, contact hospital or emergency services.</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8">
          <TrustStrip />
        </div>

        <Reveal className="mt-8 rounded-[1.75rem] bg-navy p-6 text-white dark:bg-gradient-to-br dark:from-navy dark:to-primary-dark">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-lg font-extrabold">Need help choosing?</p>
              <p className="text-sm text-slate-300">Not sure which department? Start with General Medicine — we'll guide you.</p>
            </div>
            <a href="tel:+15550102400" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-heading text-sm font-bold text-navy hover:bg-slate-100"><Phone className="h-4 w-4" /> Call +1 (555) 010-2400</a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
