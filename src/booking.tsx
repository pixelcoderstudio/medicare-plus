import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Check, ChevronLeft, ChevronRight, CalendarDays, Clock, User, Mail, Phone,
  MessageSquare, Video, MapPin, ShieldCheck, AlertTriangle, RotateCcw, Home, Printer, Share2
} from "lucide-react";
import { DEPARTMENTS, DOCTORS, TIME_SLOTS } from "./data";
import { deptIcon } from "./cards";
import { useApp } from "./context";
import { Stars } from "./components";

export type BookingState = {
  departmentSlug: string; doctorId: string; date: string; time: string;
  visitType: "In-Person" | "Video Visit" | "Phone Call"; name: string; email: string; phone: string; message: string;
  confirmed: boolean; ref: string;
};

const STEPS = ["Department", "Doctor", "Date & Time", "Your Details", "Review & Confirm"];

function nextDays(count: number) {
  const days: { date: Date; label: string; sub: string }[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today); d.setDate(today.getDate() + i);
    const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({ date: d, label, sub: d.toLocaleDateString("en-US", { weekday: "short" }) });
  }
  return days;
}

export function AppointmentWizard({ initialDoctor = "", initialDepartment = "" }: { initialDoctor?: string; initialDepartment?: string }) {
  const { pushToast, addAppointment } = useApp();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<BookingState>({
    departmentSlug: initialDepartment, doctorId: initialDoctor, date: "", time: "", visitType: "In-Person",
    name: "", email: "", phone: "", message: "", confirmed: false, ref: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showAllSlots, setShowAllSlots] = useState(false);
  const [dateOffset, setDateOffset] = useState(0);

  const dept = DEPARTMENTS.find((d) => d.slug === data.departmentSlug);
  const doctor = DOCTORS.find((d) => d.id === data.doctorId);
  const deptDoctors = useMemo(() => (data.departmentSlug ? DOCTORS.filter((d) => d.departmentSlug === data.departmentSlug) : DOCTORS), [data.departmentSlug]);
  const days = useMemo(() => nextDays(14), []);
  const visibleDays = days.slice(dateOffset, dateOffset + 7);
  const slots = showAllSlots ? TIME_SLOTS : TIME_SLOTS.slice(0, 8);
  const set = (patch: Partial<BookingState>) => setData((d) => ({ ...d, ...patch }));

  const validateStep = (): boolean => {
    const errs: Record<string, string> = {};
    if (step === 0 && !data.departmentSlug) errs.department = "Please select a department.";
    if (step === 1 && !data.doctorId) errs.doctor = "Please select a doctor.";
    if (step === 2) { if (!data.date) errs.date = "Please choose a date."; if (!data.time) errs.time = "Please choose a time slot."; }
    if (step === 3) {
      if (data.name.trim().length < 2) errs.name = "Please enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Please enter a valid email address.";
      if (!/^[+\d][\d\s\-()]{6,}$/.test(data.phone.trim())) errs.phone = "Please enter a valid phone number.";
    }
    setErrors(errs); return Object.keys(errs).length === 0;
  };

  const next = () => { if (!validateStep()) { pushToast("Almost there", "Please complete the highlighted fields to continue.", "info"); return; } if (step < STEPS.length - 1) setStep(step + 1); };

  const confirm = () => {
    if (!validateStep()) return;
    const ref = "MCP-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const updated = { ...data, confirmed: true, ref };
    setData(updated as BookingState);
    addAppointment({
      id: Date.now().toString(), ref, doctorId: data.doctorId, departmentSlug: data.departmentSlug,
      date: data.date, time: data.time, visitType: data.visitType, name: data.name, email: data.email, createdAt: new Date().toISOString()
    });
    pushToast("Demo booking confirmed", `Reference ${ref} — saved to My Appointments (demo).`);
  };

  const reset = () => { setData({ departmentSlug: "", doctorId: "", date: "", time: "", visitType: "In-Person", name: "", email: "", phone: "", message: "", confirmed: false, ref: "" }); setStep(0); setErrors({}); };

  const inputCls = (hasErr: boolean) => `w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition focus:ring-4 dark:bg-white/5 dark:text-white ${hasErr ? "border-red-400 focus:ring-red-100" : "border-slate-200 focus:border-primary focus:ring-primary/10 dark:border-white/10"}`;
  const fieldErr = (key: string) => errors[key] ? <p role="alert" className="mt-1.5 text-xs font-semibold text-red-500">{errors[key]}</p> : null;

  if (data.confirmed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-2xl rounded-[2rem] border border-slate-100 bg-white p-8 text-center shadow-xl dark:border-white/10 dark:bg-white/5 sm:p-12">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-mint-dark"><Check className="h-10 w-10" strokeWidth={3} /></motion.span>
        <h2 className="mt-6 font-heading text-3xl font-extrabold text-navy dark:text-white">Demo Booking Confirmed</h2>
        <p className="mt-2 font-mono text-sm font-bold text-primary dark:text-sky-300">Reference: {data.ref}</p>
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-left dark:bg-amber-400/10">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
          <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-200"><strong>Important:</strong> This is a frontend demonstration only. No real appointment has been made and no medical booking exists. Saved locally to “My Appointments” for preview.</p>
        </div>
        <dl className="mt-6 grid gap-3 rounded-2xl bg-canvas p-5 text-left text-sm dark:bg-white/5 sm:grid-cols-2">
          {[["Patient", data.name], ["Doctor", doctor?.name ?? "—"], ["Department", dept?.name ?? "—"], ["Date", data.date], ["Time", data.time], ["Visit Type", data.visitType]].map(([k, v]) => (
            <div key={k}><dt className="text-xs font-bold uppercase tracking-wide text-muted">{k}</dt><dd className="font-semibold text-navy dark:text-white">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 font-heading text-xs font-bold text-navy dark:border-white/15 dark:text-white"><Printer className="h-4 w-4" /> Print</button>
          <button type="button" onClick={async () => { const text = `MediCare Plus — ${data.ref}\n${doctor?.name} · ${dept?.name}\n${data.date} at ${data.time} · ${data.visitType}\nPatient: ${data.name}`; try { await navigator.clipboard.writeText(text); pushToast("Copied", "Booking details copied.", "info"); } catch { } }} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 font-heading text-xs font-bold text-navy dark:border-white/15 dark:text-white"><Share2 className="h-4 w-4" /> Copy Details</button>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/appointments" className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-heading text-sm font-bold text-white hover:bg-navy-light dark:bg-primary">View My Appointments</Link>
          <Link to="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-heading text-sm font-bold text-white hover:bg-primary-dark"><Home className="h-4 w-4" /> Back to Home</Link>
          <button type="button" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-7 py-3.5 font-heading text-sm font-bold text-navy dark:border-white/15 dark:text-white"><RotateCcw className="h-4 w-4" /> Book Another</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-xl dark:border-white/10 dark:bg-white/5">
      <ol className="flex flex-wrap items-center gap-y-3 border-b border-slate-100 bg-canvas px-5 py-5 dark:border-white/10 dark:bg-white/5 sm:px-8" aria-label="Booking progress">
        {STEPS.map((label, i) => {
          const done = i < step; const current = i === step;
          return (
            <li key={label} className="flex items-center">
              <button type="button" onClick={() => i < step && setStep(i)} className="flex items-center gap-2.5" aria-current={current ? "step" : undefined}>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full font-heading text-sm font-extrabold transition ${done ? "bg-mint-dark text-white" : current ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-slate-100 text-muted dark:bg-white/10"}`}>{done ? <Check className="h-4 w-4" /> : i + 1}</span>
                <span className={`hidden font-heading text-sm font-bold sm:block ${current ? "text-navy dark:text-white" : "text-muted"}`}>{label}</span>
              </button>
              {i < STEPS.length - 1 && <span className={`mx-3 h-0.5 w-6 rounded-full sm:w-10 ${done ? "bg-mint-dark" : "bg-slate-200 dark:bg-white/10"}`} aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="grid lg:grid-cols-[1fr_340px]">
        <div className="p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
              {step === 0 && (
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">Select a Department</h2>
                  <p className="mt-1 text-sm text-muted dark:text-slate-400">Choose the specialty you would like to consult.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {DEPARTMENTS.map((d) => {
                      const Icon = deptIcon(d.icon); const selected = data.departmentSlug === d.slug;
                      return (
                        <button key={d.slug} type="button" onClick={() => { set({ departmentSlug: d.slug, doctorId: "" }); setErrors({}); }} aria-pressed={selected} className={`flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition ${selected ? "border-primary bg-sky-soft dark:bg-primary/10" : "border-slate-100 hover:border-primary/40 dark:border-white/10"}`}>
                          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-primary text-white" : "bg-mint text-mint-dark dark:bg-mint-dark/15"}`}><Icon className="h-5 w-5" /></span>
                          <span><span className="block font-heading text-sm font-extrabold text-navy dark:text-white">{d.name}</span><span className="block text-xs text-muted dark:text-slate-400">{d.category}</span></span>
                          {selected && <Check className="ml-auto h-5 w-5 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErr("department")}
                </div>
              )}
              {step === 1 && (
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">Select a Doctor</h2>
                  <p className="mt-1 text-sm text-muted dark:text-slate-400">{dept ? `Specialists in ${dept.name}.` : "All available specialists."} Fees shown are illustrative demo prices.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {deptDoctors.map((d) => {
                      const selected = data.doctorId === d.id;
                      return (
                        <button key={d.id} type="button" onClick={() => { set({ doctorId: d.id }); setErrors({}); }} aria-pressed={selected} className={`flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition ${selected ? "border-primary bg-sky-soft dark:bg-primary/10" : "border-slate-100 hover:border-primary/40 dark:border-white/10"}`}>
                          <img src={d.image} alt={d.name} className="h-14 w-14 shrink-0 rounded-xl object-cover object-top" />
                          <span className="min-w-0"><span className="block truncate font-heading text-sm font-extrabold text-navy dark:text-white">{d.name}</span><span className="block text-xs text-muted dark:text-slate-400">{d.specialty} · {d.experience} yrs</span><span className="mt-0.5 flex items-center gap-1 text-xs font-bold text-amber-500">★ {d.rating.toFixed(1)} <span className="font-medium text-muted">({d.reviews})</span></span></span>
                          {selected && <Check className="ml-auto h-5 w-5 shrink-0 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                  {deptDoctors.length === 0 && <p className="mt-4 text-sm text-muted">No doctors listed for this department in demo data.</p>}
                  {fieldErr("doctor")}
                </div>
              )}
              {step === 2 && (
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">Choose Date &amp; Time</h2>
                  <p className="mt-1 text-sm text-muted dark:text-slate-400">Demo availability — slots are illustrative only.</p>
                  <div className="mt-6">
                    <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy dark:text-white"><CalendarDays className="h-4 w-4 text-primary" /> Select Date</h3>
                      <div className="flex gap-1.5"><button type="button" aria-label="Previous week" disabled={dateOffset === 0} onClick={() => setDateOffset((o) => Math.max(0, o - 7))} className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 disabled:opacity-40 dark:border-white/10"><ChevronLeft className="h-4 w-4" /></button><button type="button" aria-label="Next week" disabled={dateOffset + 7 >= days.length} onClick={() => setDateOffset((o) => Math.min(days.length - 7, o + 7))} className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 disabled:opacity-40 dark:border-white/10"><ChevronRight className="h-4 w-4" /></button></div>
                    </div>
                    <div className="mt-3 grid grid-cols-7 gap-2" role="radiogroup" aria-label="Appointment date">
                      {visibleDays.map((d) => {
                        const iso = d.date.toISOString().slice(0, 10); const pretty = d.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); const selected = data.date === pretty;
                        return (<button key={iso} type="button" role="radio" aria-checked={selected} onClick={() => { set({ date: pretty, time: "" }); setErrors({}); }} className={`flex flex-col items-center rounded-2xl border-2 py-3 transition ${selected ? "border-primary bg-primary text-white" : "border-slate-100 hover:border-primary/40 dark:border-white/10"}`}><span className={`text-[11px] font-bold uppercase ${selected ? "text-sky-200" : "text-muted"}`}>{d.label}</span><span className="font-heading text-lg font-extrabold">{d.date.getDate()}</span><span className={`text-[10px] ${selected ? "text-sky-200" : "text-muted"}`}>{d.date.toLocaleDateString("en-US", { month: "short" })}</span></button>);
                      })}
                    </div>
                    {fieldErr("date")}
                  </div>
                  <div className="mt-7">
                    <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy dark:text-white"><Clock className="h-4 w-4 text-primary" /> Select Time Slot</h3>
                    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Appointment time">
                      {slots.map((t) => {
                        const selected = data.time === t; const taken = (t.charCodeAt(0) + t.length) % 9 === 0;
                        return (<button key={t} type="button" role="radio" aria-checked={selected} disabled={taken} onClick={() => { set({ time: t }); setErrors({}); }} className={`rounded-xl border-2 py-2.5 text-sm font-bold transition ${selected ? "border-primary bg-primary text-white" : taken ? "cursor-not-allowed border-slate-100 text-slate-300 line-through dark:border-white/5 dark:text-slate-600" : "border-slate-100 hover:border-primary/40 dark:border-white/10"}`}>{t}</button>);
                      })}
                    </div>
                    <button type="button" onClick={() => setShowAllSlots((v) => !v)} className="mt-3 text-sm font-bold text-primary hover:underline dark:text-sky-300">{showAllSlots ? "Show fewer slots" : `Show more slots (${TIME_SLOTS.length - 8} more available)`}</button>
                    {fieldErr("time")}
                  </div>
                  <div className="mt-7">
                    <h3 className="font-heading text-sm font-extrabold text-navy dark:text-white">How would you like to meet?</h3>
                    <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Visit type">
                      {([[ "In-Person", MapPin], ["Video Visit", Video], ["Phone Call", Phone]] as const).map(([label, Icon]) => (
                        <button key={label} type="button" role="radio" aria-checked={data.visitType === label} onClick={() => set({ visitType: label })} className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 py-3.5 text-xs font-bold transition ${data.visitType === label ? "border-primary bg-sky-soft text-primary dark:bg-primary/10 dark:text-sky-300" : "border-slate-100 text-muted hover:border-primary/40 dark:border-white/10"}`}><Icon className="h-5 w-5" /> {label}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">Patient Details</h2>
                  <p className="mt-1 text-sm text-muted dark:text-slate-400">Demo form — information stays in your browser and is never sent anywhere.</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2"><label htmlFor="bk-name" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><User className="h-4 w-4 text-primary" /> Full Name *</label><input id="bk-name" type="text" autoComplete="name" value={data.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Jane Smith" className={inputCls(!!errors.name)} />{fieldErr("name")}</div>
                    <div><label htmlFor="bk-email" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><Mail className="h-4 w-4 text-primary" /> Email *</label><input id="bk-email" type="email" autoComplete="email" value={data.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@example.com" className={inputCls(!!errors.email)} />{fieldErr("email")}</div>
                    <div><label htmlFor="bk-phone" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><Phone className="h-4 w-4 text-primary" /> Phone *</label><input id="bk-phone" type="tel" autoComplete="tel" value={data.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+1 555 000 0000" className={inputCls(!!errors.phone)} />{fieldErr("phone")}</div>
                    <div className="sm:col-span-2"><label htmlFor="bk-msg" className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-navy dark:text-white"><MessageSquare className="h-4 w-4 text-primary" /> Reason for Visit <span className="font-medium text-muted">(optional)</span></label><textarea id="bk-msg" rows={4} value={data.message} onChange={(e) => set({ message: e.target.value })} placeholder="Briefly describe your concern (demo only — do not enter real medical details)…" className={inputCls(false)} /></div>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">Review &amp; Confirm</h2>
                  <p className="mt-1 text-sm text-muted dark:text-slate-400">Please check your demo booking details before confirming.</p>
                  <dl className="mt-6 space-y-3">
                    {[["Department", dept?.name ?? "—"], ["Doctor", doctor ? `${doctor.name} · ${doctor.specialty}` : "—"], ["Date", data.date || "—"], ["Time", data.time || "—"], ["Visit Type", data.visitType], ["Patient", data.name || "—"], ["Email", data.email || "—"], ["Phone", data.phone || "—"], ...(data.message ? [["Reason", data.message] as [string, string]] : [])].map(([k, v]) => (
                      <div key={k} className="flex items-start justify-between gap-4 rounded-2xl bg-canvas px-5 py-3.5 dark:bg-white/5"><dt className="text-xs font-bold uppercase tracking-wide text-muted">{k}</dt><dd className="text-right text-sm font-bold text-navy dark:text-white">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 dark:bg-amber-400/10"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" /><p className="text-sm leading-relaxed text-amber-800 dark:text-amber-200">By confirming, you acknowledge this is a <strong>demonstration booking</strong>. No real appointment will be created and no information leaves your browser.</p></div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6 dark:border-white/10">
            <button type="button" onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0} className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-200 px-6 py-3 font-heading text-sm font-bold text-navy transition disabled:opacity-40 dark:border-white/15 dark:text-white"><ChevronLeft className="h-4 w-4" /> Back</button>
            {step < STEPS.length - 1 ? <button type="button" onClick={next} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-8 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark">Next <ChevronRight className="h-4 w-4" /></button>
              : <button type="button" onClick={confirm} className="inline-flex items-center gap-1.5 rounded-full bg-mint-dark px-8 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-mint-dark/25 transition hover:brightness-110"><Check className="h-4 w-4" /> Confirm Demo Booking</button>}
          </div>
        </div>
        <aside className="border-t border-slate-100 bg-canvas p-5 dark:border-white/10 dark:bg-white/5 sm:p-8 lg:border-l lg:border-t-0" aria-label="Booking summary">
          <h3 className="font-heading text-base font-extrabold text-navy dark:text-white">Booking Summary</h3>
          {doctor ? <div className="mt-4 flex items-center gap-3"><img src={doctor.image} alt={doctor.name} className="h-14 w-14 rounded-2xl object-cover object-top" /><div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{doctor.name}</p><p className="text-xs text-muted dark:text-slate-400">{doctor.specialty}</p><Stars rating={doctor.rating} className="h-3 w-3" /></div></div> : <p className="mt-4 rounded-2xl bg-white p-4 text-sm text-muted dark:bg-white/5">Select a doctor to see their details here.</p>}
          <dl className="mt-5 space-y-3 text-sm">{[["Department", dept?.name ?? "Not selected"], ["Date", data.date || "Not selected"], ["Time", data.time || "Not selected"], ["Visit Type", data.visitType]].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-white/10"><dt className="text-muted dark:text-slate-400">{k}</dt><dd className="text-right font-bold text-navy dark:text-white">{v}</dd></div>))}</dl>
          <div className="mt-5 rounded-2xl bg-white p-4 dark:bg-white/5"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-muted">Estimated Fee*</span><span className="font-heading text-lg font-extrabold text-navy dark:text-white">{doctor ? `$${doctor.fee}` : "—"}</span></div><p className="mt-1 text-[11px] text-muted">*Illustrative demo price. Verify with the hospital.</p></div>
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-mint/60 p-4 dark:bg-mint-dark/10"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint-dark" /><p className="text-xs leading-relaxed text-ink dark:text-slate-300"><strong>Demo only.</strong> Your details are stored locally in your browser (localStorage) and never transmitted. Do not enter real medical information.</p></div>
          <p className="mt-4 text-center text-xs text-muted">Need help? Call <a href="tel:+15550102400" className="font-bold text-primary hover:underline">+1 (555) 010-2400</a></p>
        </aside>
      </div>
    </div>
  );
}
