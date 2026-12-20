import { useState } from "react";
import { Check, X, AlertTriangle, CalendarCheck, ShieldCheck, Clock, FileText, Sparkles, BadgeCheck, ArrowRight } from "lucide-react";
import { PACKAGES } from "../data";
import { HealthPackageCard } from "../cards";
import { PageHero, Reveal, SectionHeading, CTASection } from "../components";
import { Newsletter } from "../features";
import { useApp } from "../context";
import { Link } from "react-router-dom";

const COMPARE_ROWS = [
  "Complete physical examination",
  "Blood pressure & BMI",
  "Full blood count (CBC)",
  "Lipid profile & blood sugar",
  "Liver & kidney panels",
  "ECG & echocardiography",
  "Chest X-ray",
  "Thyroid, Vitamin D & B12",
  "Specialist review",
  "Personalized health report",
  "Gynecological / prostate screening",
  "Bone density (DEXA)",
  "Priority follow-up",
];

export default function PackagesPage() {
  const [compare, setCompare] = useState<string[]>(["basic", "complete", "senior"]);
  const { pushToast } = useApp();
  const toggleCompare = (id: string) => {
    setCompare((c) => {
      if (c.includes(id)) return c.filter((x) => x !== id);
      if (c.length >= 3) { pushToast("Compare limit", "You can compare up to 3 packages at a time.", "info"); return c; }
      return [...c, id];
    });
  };
  const compared = PACKAGES.filter((p) => compare.includes(p.id));
  const has = (pkgId: string, row: string) => {
    const pkg = PACKAGES.find((p) => p.id === pkgId);
    if (!pkg) return false;
    return pkg.features.some((f) => f.toLowerCase().includes(row.toLowerCase().split(" ")[0]) || row.toLowerCase().includes(f.toLowerCase().split(" ").slice(0, 2).join(" ")));
  };

  return (
    <div>
      <PageHero eyebrow="Preventive Care — Since 2010" title="Health Checkups, Done Right" desc="One morning, complete clarity. Laboratory, imaging and specialist review — with a personalized report you can actually understand. Illustrative demo pricing." crumbs="Health Packages" />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm dark:border-amber-400/20 dark:bg-amber-400/10">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white"><AlertTriangle className="h-5 w-5" /></span>
            <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-100"><strong>Demonstration pricing:</strong> All prices and included services are sample content requiring hospital verification. Not real offers. Contact the hospital for current pricing.</p>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-navy"><BadgeCheck className="h-4 w-4" /> Accredited Lab</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-3.5 py-2 text-primary"><ShieldCheck className="h-4 w-4" /> Specialist Reviewed</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-navy ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10"><Clock className="h-4 w-4" /> One-Day Completion</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-white"><Sparkles className="h-4 w-4 text-mint" /> Since 2010</span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PACKAGES.map((p, i) => (
            <div key={p.id} className="relative">
              <HealthPackageCard pkg={p} index={i} />
              <button type="button" onClick={() => toggleCompare(p.id)} aria-pressed={compare.includes(p.id)} className={`absolute right-4 top-4 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold shadow-sm transition ${compare.includes(p.id) ? "bg-mint-dark text-white" : "bg-white text-primary ring-1 ring-slate-200 hover:bg-primary hover:text-white dark:bg-navy dark:text-white dark:ring-white/10"}`}>
                {compare.includes(p.id) ? "✓ Comparing" : "+ Compare"}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Clock, title: "One-Day Completion", desc: "Most packages completed in a single morning visit." },
            { icon: FileText, title: "Personalized Report", desc: "Written findings with clear next-step guidance." },
            { icon: ShieldCheck, title: "Specialist Review", desc: "Results reviewed by a physician, not just a machine." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="flex items-start gap-3.5 rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm card-lift dark:border-white/10 dark:bg-white/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-mint-dark"><f.icon className="h-5 w-5" /></span>
                <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{f.title}</p><p className="text-xs text-muted dark:text-slate-400">{f.desc}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Feature Comparison" title="Compare packages side by side" desc="Select up to 3 packages above. Sticky header keeps you oriented — demo data, verify with hospital." />
          <Reveal className="mt-10">
            <div className="overflow-x-auto rounded-[1.75rem] border border-slate-100 bg-white shadow-premium dark:border-white/10 dark:bg-white/5">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="sticky top-0 bg-white dark:bg-[#0f2942]">
                  <tr className="border-b border-slate-100 dark:border-white/10">
                    <th className="px-6 py-5 font-heading text-sm font-extrabold text-navy dark:text-white">What's included</th>
                    {compared.map((p) => (
                      <th key={p.id} className="px-4 py-5">
                        <span className="block font-heading text-sm font-extrabold text-navy dark:text-white">{p.name}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary dark:text-sky-300">${p.price}* <span className="hidden sm:inline font-normal text-muted">/ person</span></span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr key={row} className={i % 2 === 0 ? "bg-canvas dark:bg-white/[0.03]" : ""}>
                      <td className="px-6 py-3.5 font-semibold text-ink dark:text-slate-200">{row}</td>
                      {compared.map((p) => (
                        <td key={p.id} className="px-4 py-3.5">{has(p.id, row) ? <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-mint text-mint-dark"><Check className="h-4 w-4" strokeWidth={3} /></span> : <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-white/5"><X className="h-4 w-4" /></span>}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="mt-8 flex flex-col items-center gap-3">
            <Link to="/appointment" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark hover:-translate-y-0.5"><CalendarCheck className="h-4 w-4" /> Book a Health Checkup</Link>
            <p className="text-xs text-muted dark:text-slate-400">*Illustrative demo pricing. Confirm current prices with hospital. <Link to="/contact" className="font-bold text-primary hover:underline">Contact us →</Link></p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-[1.75rem] bg-navy p-8 text-white dark:bg-gradient-to-br dark:from-navy dark:to-primary-dark">
          <h3 className="font-heading text-xl font-extrabold">Not sure which package fits?</h3>
          <p className="mt-2 text-sm text-slate-300">Talk to our care team — we'll recommend based on age, history and goals. Free 10-minute guidance (demo).</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/appointment" className="rounded-full bg-white px-6 py-3 font-heading text-sm font-bold text-navy hover:bg-slate-100">Get Recommendation <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
            <Link to="/contact" className="rounded-full border border-white/20 px-6 py-3 font-heading text-sm font-bold text-white hover:bg-white/10">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8"><Newsletter /></section>

      <CTASection title="Prevention is the best medicine" desc="Schedule your annual checkup today — one visit, complete peace of mind. Trusted by 50,000+ families." />
    </div>
  );
}
