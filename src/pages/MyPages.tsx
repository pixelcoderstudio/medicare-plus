import { Link } from "react-router-dom";
import { Heart, Trash2, CalendarCheck, Clock, MapPin, Video, Phone, ArrowRight, Search, ClipboardList, AlertTriangle, Sparkles, ShieldCheck } from "lucide-react";
import { DOCTORS, DEPARTMENTS } from "../data";
import { useApp } from "../context";
import { PageHero, Reveal } from "../components";
import { DoctorCard, EmptyState } from "../cards";
import { TrustStrip } from "../features";

export function FavoritesPage() {
  const { favorites, compareIds } = useApp();
  const docs = DOCTORS.filter((d) => favorites.includes(d.id));
  return (
    <div>
      <PageHero eyebrow={`${favorites.length} doctor${favorites.length === 1 ? "" : "s"} saved`} title="Your Favorites" desc="Doctors you've shortlisted — compare side by side, book instantly, or remove anytime. Saved locally in your browser." crumbs="Favorites" />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {docs.length > 0 ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-slate-100 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-sm font-semibold text-muted dark:text-slate-400">Showing <strong className="text-navy dark:text-white">{docs.length}</strong> saved doctor{docs.length !== 1 ? "s" : ""}</p>
              <div className="flex flex-wrap gap-2">
                {compareIds.length > 0 && <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-bold text-white">{compareIds.length} in compare</span>}
                <Link to="/doctors" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"><Search className="h-3.5 w-3.5" /> Browse more</Link>
              </div>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{docs.map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}</div>
          </>
        ) : (
          <EmptyState
            title="No favorites yet"
            desc="Tap the ♥ heart icon on any doctor card to save them here. Then compare up to 3 specialists side by side before booking."
            action={<Link to="/doctors" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark"><Search className="h-4 w-4" /> Browse Doctors</Link>}
          />
        )}
        <div className="mt-10"><TrustStrip /></div>
      </section>
    </div>
  );
}

export function AppointmentsPage() {
  const { appointments, cancelAppointment } = useApp();
  const getDoctor = (id: string) => DOCTORS.find((d) => d.id === id);
  const getDept = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug);

  return (
    <div>
      <PageHero eyebrow={`${appointments.length} demo booking${appointments.length === 1 ? "" : "s"}`} title="My Appointments" desc="Your demo booking history — stored locally in your browser. No real appointments are created and nothing is sent to any hospital." crumbs="My Appointments" />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {appointments.length === 0 ? (
          <EmptyState
            title="No appointments yet"
            desc="Complete the 5-step booking wizard and your demo appointments will appear here — with reference numbers you can print or copy."
            action={<Link to="/appointment" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark"><CalendarCheck className="h-4 w-4" /> Book Appointment</Link>}
          />
        ) : (
          <>
            <div className="flex items-start gap-3 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-4 dark:border-amber-400/20 dark:bg-amber-400/10">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white"><AlertTriangle className="h-5 w-5" /></span>
              <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-100">These are <strong>demonstration bookings only</strong>. They are stored in your browser's localStorage and are never sent to a hospital. Do not rely on this for real medical care.</p>
            </div>
            <div className="mt-6 grid gap-4">
              {appointments.map((a, i) => {
                const doc = getDoctor(a.doctorId); const dept = getDept(a.departmentSlug);
                return (
                  <Reveal key={a.id} delay={i * 0.04}>
                    <article className="flex flex-col gap-5 rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm card-lift dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-center sm:p-6">
                      {doc ? <img src={doc.image} alt={doc.name} className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top" /> : <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-primary"><CalendarCheck className="h-8 w-8" /></span>}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-white">{a.ref}</span>
                          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${a.visitType === "Video Visit" ? "bg-mint text-mint-dark" : a.visitType === "Phone Call" ? "bg-sky-soft text-primary" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>
                            {a.visitType === "Video Visit" ? <Video className="mr-1 inline h-3 w-3" /> : a.visitType === "Phone Call" ? <Phone className="mr-1 inline h-3 w-3" /> : <MapPin className="mr-1 inline h-3 w-3" />}{a.visitType}
                          </span>
                        </div>
                        <h3 className="mt-3 font-heading text-lg font-extrabold text-navy dark:text-white">{doc ? doc.name : "Doctor"} <span className="font-semibold text-primary dark:text-sky-300">· {dept?.name ?? a.departmentSlug}</span></h3>
                        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted dark:text-slate-400">
                          <span className="inline-flex items-center gap-1"><CalendarCheck className="h-3.5 w-3.5" /> {a.date}</span>
                          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {a.time}</span>
                          <span>Patient: <strong className="text-navy dark:text-white">{a.name}</strong></span>
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
                        {doc && <Link to={`/doctors/${doc.id}`} className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200 px-5 py-2.5 font-heading text-xs font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white sm:flex-none">View Doctor</Link>}
                        <button type="button" onClick={() => cancelAppointment(a.id)} className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-red-50 px-5 py-2.5 font-heading text-xs font-bold text-red-600 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 sm:flex-none"><Trash2 className="h-3.5 w-3.5" /> Cancel</button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mt-8 grid gap-4 sm:grid-cols-3">
              <Link to="/appointment" className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-heading text-sm font-bold text-white hover:bg-primary-dark"><CalendarCheck className="h-4 w-4" /> Book Another</Link>
              <Link to="/favorites" className="flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-6 py-3.5 font-heading text-sm font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"><Heart className="h-4 w-4" /> My Favorites</Link>
              <Link to="/departments" className="flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-6 py-3.5 font-heading text-sm font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"><Sparkles className="h-4 w-4" /> Explore Departments</Link>
            </Reveal>
          </>
        )}
        <div className="mt-10"><TrustStrip /></div>
        <Reveal className="mt-6 flex items-start gap-3 rounded-[1.5rem] bg-mint/60 p-5 dark:bg-mint-dark/10">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint-dark" />
          <p className="text-sm leading-relaxed text-ink dark:text-slate-300"><strong>Privacy:</strong> Nothing leaves your browser. Use “Reset Demo Data” in the footer to clear all saved favorites, appointments and preferences.</p>
        </Reveal>
      </section>
    </div>
  );
}

export function MiniDashboard() {
  const { favorites, appointments } = useApp();
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: "Saved Doctors", value: favorites.length, to: "/favorites", icon: Heart, color: "bg-red-50 text-red-500 dark:bg-red-500/10" },
        { label: "Demo Appointments", value: appointments.length, to: "/appointments", icon: ClipboardList, color: "bg-sky-soft text-primary dark:bg-white/10" },
        { label: "Departments", value: DEPARTMENTS.length, to: "/departments", icon: ArrowRight, color: "bg-mint text-mint-dark" },
      ].map((s) => (
        <Link key={s.label} to={s.to} className="group flex items-center gap-4 rounded-[1.5rem] border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.color}`}><s.icon className="h-6 w-6" /></span>
          <div className="min-w-0 flex-1"><p className="font-heading text-2xl font-extrabold text-navy dark:text-white">{s.value}</p><p className="text-xs font-bold uppercase tracking-wide text-muted">{s.label}</p></div>
          <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
        </Link>
      ))}
    </div>
  );
}
