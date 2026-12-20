import { useMemo, useState, useEffect } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router-dom";
import {
  Award, Clock, CalendarCheck, GraduationCap, Languages, Check, Star,
  Video, MapPin, ArrowRight, BadgeCheck, Heart, Share2, Scale, ShieldCheck, Phone
} from "lucide-react";
import { DOCTORS, DEPARTMENTS, TESTIMONIALS } from "../data";
import { DoctorCard, SearchBar, FilterPills, EmptyState } from "../cards";
import { PageHero, Reveal, SectionHeading, CTASection, PrimaryButton, Stars } from "../components";
import { CompareBar, LiveSearchDropdown } from "../features";
import { useApp } from "../context";

const SORTS = ["All", "Available Today", "Top Rated", "Most Experienced", "Lowest Fee"];

export function DoctorsPage() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [sort, setSort] = useState("All");
  const [searchParams] = useSearchParams();
  const compareParam = searchParams.get("compare");
  const { compareIds } = useApp();
  const highlightIds = compareParam ? compareParam.split(",") : compareIds;
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const deptOptions = ["All", ...DEPARTMENTS.map((d) => d.name)];

  const filtered = useMemo(() => {
    let list = DOCTORS.filter(
      (d) =>
        (dept === "All" || d.department === dept) &&
        (d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.specialty.toLowerCase().includes(query.toLowerCase()) ||
          d.department.toLowerCase().includes(query.toLowerCase()))
    );
    if (sort === "Available Today") list = [...list].filter((d) => d.availability === "Available Today");
    if (sort === "Top Rated") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "Most Experienced") list = [...list].sort((a, b) => b.experience - a.experience);
    if (sort === "Lowest Fee") list = [...list].sort((a, b) => a.fee - b.fee);
    // bring compare highlighted to top if in compare mode
    if (highlightIds.length > 0 && compareParam) {
      list = [...list].sort((a, b) => (highlightIds.includes(b.id) ? 1 : 0) - (highlightIds.includes(a.id) ? 1 : 0));
    }
    return list;
  }, [query, dept, sort, highlightIds, compareParam]);

  const isHighlight = (id: string) => highlightIds.includes(id) && highlightIds.length > 1;

  return (
    <div className="pb-20">
      <PageHero eyebrow="Doctor Directory" title="Find Your Doctor" desc="Search by name, specialty or department. Save favorites, compare up to 3 doctors, and book in minutes. All profiles are sample demo data." crumbs="Doctors" />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <SearchBar value={query} onChange={(v) => { setQuery(v); setShowDropdown(v.length >= 2); }} placeholder="Try 'cardiologist' or 'Dr. Carter'…" />
              {showDropdown && <LiveSearchDropdown query={query} onSelect={(to) => { setShowDropdown(false); navigate(to); }} />}
            </div>
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              aria-label="Filter by department"
              className="rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-navy shadow-sm outline-none focus:borderPrimary dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              {deptOptions.map((o) => <option key={o} value={o}>{o === "All" ? "All Departments" : o}</option>)}
            </select>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <FilterPills options={SORTS} active={sort} onSelect={setSort} />
            {highlightIds.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-bold text-white">
                <Scale className="h-3.5 w-3.5" /> {highlightIds.length} in compare
              </span>
            )}
          </div>
        </Reveal>
        <p className="mt-6 text-sm font-semibold text-muted dark:text-slate-400" aria-live="polite">
          Showing {filtered.length} of {DOCTORS.length} doctors {query && <>for “{query}”</>}
        </p>
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((d, i) => (
              <div key={d.id} className={isHighlight(d.id) ? "ring-2 ring-primary rounded-3xl" : ""}>
                <DoctorCard doctor={d} index={i} />
                {isHighlight(d.id) && <p className="mt-2 text-center text-xs font-bold text-primary">★ Compared</p>}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState title="No doctors found" desc="Try a different name, specialty or department filter." action={<button type="button" onClick={() => { setQuery(""); setDept("All"); setSort("All"); }} className="mt-5 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark">Reset Filters</button>} />
          </div>
        )}
        <Reveal className="mt-8">
          <p className="rounded-2xl bg-sky-soft px-5 py-4 text-center text-xs font-semibold text-primary dark:bg-white/5 dark:text-sky-300">
            * Consultation fees, ratings and availability are illustrative demo data — not verified real-world information. Save favorites with the ♥ icon — stored locally in your browser.
          </p>
        </Reveal>
      </section>
      <CTASection />
      <CompareBar />
    </div>
  );
}

export function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const doctor = DOCTORS.find((d) => d.id === id);
  const related = doctor ? DOCTORS.filter((d) => d.departmentSlug === doctor.departmentSlug && d.id !== doctor.id).slice(0, 3) : [];
  const relatedFill = related.length < 3 ? [...related, ...DOCTORS.filter((d) => d.id !== doctor?.id && !related.includes(d)).slice(0, 3 - related.length)] : related;
  const reviews = TESTIMONIALS.slice(0, 3);
  const { toggleFavorite, isFavorite, toggleCompare, compareIds, pushToast } = useApp();
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!doctor) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-navy dark:text-white">Doctor not found</h1>
        <p className="mt-3 text-muted">This profile may have been removed. Browse the full directory instead.</p>
        <div className="mt-6"><PrimaryButton to="/doctors">Browse Doctors</PrimaryButton></div>
      </div>
    );
  }

  const fav = isFavorite(doctor.id);
  const inCompare = compareIds.includes(doctor.id);
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); pushToast("Link copied", "Profile link copied to clipboard.", "info"); } catch { pushToast("Share", window.location.href, "info"); }
  };

  return (
    <div className="pb-20">
      {/* sticky booking bar */}
      <div className={`sticky top-[88px] z-30 border-b border-slate-100 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-xl transition dark:border-white/10 dark:bg-[#0b1d2e]/95 sm:px-6 lg:px-8 ${sticky ? "flex" : "hidden"} items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          <img src={doctor.image} alt={doctor.name} className="h-10 w-10 rounded-full object-cover object-top" />
          <div><p className="font-heading text-sm font-extrabold text-navy dark:text-white">{doctor.name}</p><p className="text-xs text-muted">{doctor.specialty} · ${doctor.fee}/visit*</p></div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => toggleFavorite(doctor.id)} className={`hidden rounded-full border px-4 py-2 text-xs font-bold sm:inline-flex ${fav ? "border-red-200 bg-red-50 text-red-600" : "border-slate-200 text-navy dark:border-white/15 dark:text-white"}`}><Heart className={`h-4 w-4 ${fav ? "fill-red-500 text-red-500" : ""}`} /> {fav ? "Saved" : "Save"}</button>
          <Link to={`/appointment?doctor=${doctor.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 font-heading text-xs font-bold text-white hover:bg-primary-dark"><CalendarCheck className="h-4 w-4" /> Book Now</Link>
        </div>
      </div>

      <section className="hero-grid bg-gradient-to-b from-sky-soft via-white to-canvas dark:from-navy dark:via-[#0e2a44] dark:to-[#0b1d2e]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted dark:text-slate-400">
            <Link to="/" className="font-semibold text-primary hover:underline dark:text-sky-300">Home</Link>
            <span>/</span>
            <Link to="/doctors" className="font-semibold text-primary hover:underline dark:text-sky-300">Doctors</Link>
            <span>/</span>
            <span className="truncate">{doctor.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/15">
                <img src={doctor.image} alt={`${doctor.name}, ${doctor.specialty}`} className="aspect-[4/4.4] w-full object-cover object-top" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-mint-dark shadow dark:bg-navy">
                  <span className={`h-2 w-2 rounded-full ${doctor.availability === "Available Today" ? "bg-emerald-500" : "bg-amber-500"}`} /> {doctor.availability}
                </span>
                <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-navy/90 px-3.5 py-2 text-xs font-bold text-white backdrop-blur">
                  <ShieldCheck className="h-4 w-4 text-mint" /> Verified · Demo
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm dark:bg-white/5"><p className="font-heading text-lg font-extrabold text-navy dark:text-white">{doctor.experience} yrs</p><p className="text-xs text-muted">Experience</p></div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm dark:bg-white/5"><p className="font-heading text-lg font-extrabold text-navy dark:text-white">{doctor.rating.toFixed(1)} ★</p><p className="text-xs text-muted">{doctor.reviews} reviews</p></div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm dark:bg-white/5"><p className="font-heading text-lg font-extrabold text-navy dark:text-white">${doctor.fee}</p><p className="text-xs text-muted">From / visit*</p></div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm dark:bg-white/10 dark:text-sky-300">
                  <BadgeCheck className="h-4 w-4" /> Verified Specialist · Demo Profile
                </span>
                <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy dark:text-white sm:text-5xl">{doctor.name}</h1>
                <p className="mt-2 text-lg font-semibold text-primary dark:text-sky-300">{doctor.title} · {doctor.specialty}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5"><Stars rating={doctor.rating} /> <strong className="text-navy dark:text-white">{doctor.rating.toFixed(1)}</strong> ({doctor.reviews} reviews)</span>
                  <span className="inline-flex items-center gap-1.5"><Award className="h-4 w-4" /> {doctor.experience} years</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> Next: {doctor.nextSlot}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {doctor.mode.map((m) => (
                    <span key={m} className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1.5 text-xs font-bold text-navy dark:bg-mint-dark/15 dark:text-mint">
                      {m === "Video Visit" ? <Video className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />} {m}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-3.5 py-1.5 text-xs font-bold text-primary dark:bg-white/10 dark:text-sky-300">
                    <Languages className="h-3.5 w-3.5" /> {doctor.languages.join(" · ")}
                  </span>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton to={`/appointment?doctor=${doctor.id}`}>Book Appointment</PrimaryButton>
                  <Link to={`/departments/${doctor.departmentSlug}`} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-7 py-3.5 font-heading text-sm font-bold text-navy transition hover:border-primary hover:text-primary dark:border-white/15 dark:bg-transparent dark:text-white">
                    View {doctor.department} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => toggleFavorite(doctor.id)} className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 font-heading text-sm font-bold transition ${fav ? "border-red-200 bg-red-50 text-red-600 dark:bg-red-500/10" : "border-slate-200 bg-white text-navy hover:border-red-300 hover:text-red-500 dark:border-white/15 dark:bg-transparent dark:text-white"}`}>
                    <Heart className={`h-4 w-4 ${fav ? "fill-red-500" : ""}`} /> {fav ? "Saved to Favorites" : "Save to Favorites"}
                  </button>
                  <button type="button" onClick={() => toggleCompare(doctor.id)} className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 font-heading text-sm font-bold transition ${inCompare ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:bg-transparent dark:text-white"}`}>
                    <Scale className="h-4 w-4" /> {inCompare ? "In Compare" : "Add to Compare"}
                  </button>
                  <button type="button" onClick={share} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-bold text-navy hover:border-primary hover:text-primary dark:border-white/15 dark:bg-transparent dark:text-white">
                    <Share2 className="h-4 w-4" /> Share
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted dark:text-slate-400">Consultation fee from ${doctor.fee} (demo price — verify with hospital).</p>
              </Reveal>

              <div className="mt-10 grid gap-8 lg:grid-cols-2">
                <Reveal>
                  <h2 className="font-heading text-lg font-extrabold text-navy dark:text-white">Biography</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted dark:text-slate-400">{doctor.bio}</p>
                  <h3 className="mt-6 font-heading text-base font-extrabold text-navy dark:text-white">Areas of Focus</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {doctor.focus.map((f) => (
                      <span key={f} className="rounded-full bg-sky-soft px-3.5 py-1.5 text-xs font-bold text-primary dark:bg-white/10 dark:text-sky-300">{f}</span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <h2 className="flex items-center gap-2 font-heading text-lg font-extrabold text-navy dark:text-white"><GraduationCap className="h-5 w-5 text-primary" /> Qualifications</h2>
                  <ul className="mt-3 space-y-2.5">
                    {doctor.qualifications.map((q) => (
                      <li key={q} className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-white p-3.5 text-sm font-medium text-ink shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" /> {q}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" eyebrow="Availability" title="Working Hours" desc="Sample weekly schedule — demo data only." />
            <div className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
              {doctor.schedule.map((s, i) => (
                <div key={s.day} className={`flex items-center justify-between px-6 py-4 ${i !== doctor.schedule.length - 1 ? "border-b border-slate-100 dark:border-white/10" : ""}`}>
                  <span className="font-heading text-sm font-extrabold text-navy dark:text-white">{s.day}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted dark:text-slate-400"><Clock className="h-4 w-4" /> {s.time}</span>
                </div>
              ))}
            </div>
            <Link to={`/appointment?doctor=${doctor.id}`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-heading text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark">
              <CalendarCheck className="h-4 w-4" /> Book with {doctor.name.split(" ")[1] ?? "Doctor"}
            </Link>
            <a href={`tel:+15550102400`} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-200 py-3.5 font-heading text-sm font-bold text-navy dark:border-white/15 dark:text-white">
              <Phone className="h-4 w-4" /> Call Clinic
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading align="left" eyebrow="Patient Feedback" title="What patients say" desc="Demo testimonials for this specialist." />
            <div className="mt-6 space-y-4">
              {reviews.map((r) => (
                <figure key={r.id} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <Stars rating={r.rating} />
                  <blockquote className="mt-3 text-sm leading-relaxed text-ink dark:text-slate-300">“{r.text}”</blockquote>
                  <figcaption className="mt-3 flex items-center gap-3">
                    <img src={r.image} alt={r.name} loading="lazy" className="h-9 w-9 rounded-full object-cover" />
                    <span>
                      <span className="block font-heading text-sm font-extrabold text-navy dark:text-white">{r.name}</span>
                      <span className="block text-xs text-muted dark:text-slate-400">{r.role}</span>
                    </span>
                    <Star className="ml-auto h-4 w-4 fill-amber-400 text-amber-400" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="You May Also Like" title="Related Doctors" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFill.map((d, i) => <DoctorCard key={d.id} doctor={d} index={i} />)}
          </div>
        </div>
      </section>

      <CTASection title={`Ready to see ${doctor.name}?`} desc="Book a demo consultation today — choose a date and time that works for you." />
      <CompareBar />
    </div>
  );
}
