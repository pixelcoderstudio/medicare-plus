import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu, X, Moon, Sun, CalendarCheck, Phone, Mail, MapPin, Clock,
  Globe, Share2, AtSign, MessageCircle, Play, Plus, ChevronDown, Trash2,
  Search, Heart, ClipboardList, ArrowRight
} from "lucide-react";
import { useApp } from "./context";
import { HOSPITAL } from "./data";
import { ScrollProgress, EmergencyBar, CommandPalette, BackToTop } from "./features";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Departments", to: "/departments" },
  { label: "Doctors", to: "/doctors" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="MediCare Plus home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/30">
        <Plus className="h-6 w-6 text-white" strokeWidth={3} />
      </span>
      <span className="leading-tight">
        <span className={`block font-heading text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-navy dark:text-white"}`}>
          MediCare <span className="text-primary dark:text-sky-300">Plus</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${light ? "text-slate-300" : "text-muted dark:text-slate-400"}`}>Your Health. Our Priority.</span>
      </span>
    </Link>
  );
}

export function ThemeToggle() {
  const { dark, toggleTheme } = useApp();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy transition hover:border-primary hover:text-primary dark:border-white/15 dark:bg-white/5 dark:text-white"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const { favorites, appointments, setCommandOpen } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMoreOpen(false); }, [location.pathname]);

  // lock body scroll when mobile menu open
  useEffect(() => {
    if (open) { document.body.style.overflow = "hidden"; } else { document.body.style.overflow = ""; }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-full px-3.5 py-2 text-sm font-semibold transition ${isActive ? "text-primary dark:text-sky-300" : "text-ink hover:text-primary dark:text-slate-200 dark:hover:text-sky-300"}`;

  return (
    <>
      <ScrollProgress />
      <CommandPalette />
      <header className={`sticky top-0 z-50 transition-all ${scrolled ? "bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:bg-[#0b1d2e]/90" : "bg-white dark:bg-[#0b1d2e]"}`}>
        {/* emergency ticker */}
        <div className="bg-red-600 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
            <span className="hidden items-center gap-2 font-bold sm:flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> 24/7 Emergency: <a href={`tel:${HOSPITAL.emergency.replace(/[^0-9+]/g, "")}`} className="underline decoration-white/40 underline-offset-2 hover:decoration-white">{HOSPITAL.emergency}</a>
              <span className="hidden lg:inline">· Mon–Fri 8AM–8PM · Sat 9AM–5PM</span>
            </span>
            <span className="flex items-center gap-3 sm:hidden font-bold"><Phone className="h-3 w-3" /> {HOSPITAL.emergency}</span>
            <Link to="/appointment" className="hidden items-center gap-1 rounded-full bg-white px-3 py-1 font-heading text-xs font-extrabold text-red-600 hover:bg-red-50 sm:inline-flex">
              Book Now <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
        {/* top bar */}
        <div className="hidden bg-navy text-white lg:block dark:bg-black/30">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-6">
              <a href={`tel:${HOSPITAL.phone.replace(/[^0-9+]/g, "")}`} className="flex items-center gap-1.5 hover:text-sky-300"><Phone className="h-3.5 w-3.5" /> {HOSPITAL.phone}</a>
              <a href={`mailto:${HOSPITAL.email}`} className="flex items-center gap-1.5 hover:text-sky-300"><Mail className="h-3.5 w-3.5" /> {HOSPITAL.email}</a>
              <span className="flex items-center gap-1.5 text-slate-300"><MapPin className="h-3.5 w-3.5" /> {HOSPITAL.address}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Link to="/appointments" className="flex items-center gap-1.5 font-bold text-white hover:text-sky-300"><ClipboardList className="h-3.5 w-3.5" /> My Appointments {appointments.length > 0 && <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px]">{appointments.length}</span>}</Link>
              <span className="opacity-40">·</span>
              <Link to="/favorites" className="flex items-center gap-1 font-bold hover:text-sky-300"><Heart className="h-3.5 w-3.5" /> {favorites.length > 0 ? `${favorites.length} saved` : "Favorites"}</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkCls}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary dark:bg-sky-300" />}
                  </>
                )}
              </NavLink>
            ))}
            <div className="relative">
              <button type="button" onClick={() => setMoreOpen((v) => !v)} aria-expanded={moreOpen} aria-haspopup="menu" className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-ink transition hover:text-primary dark:text-slate-200">
                More <ChevronDown className={`h-4 w-4 transition ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-navy">
                    {[
                      { label: "Patient Information", to: "/patients" },
                      { label: "Health Packages", to: "/packages" },
                      { label: "My Appointments", to: "/appointments" },
                      { label: "Favorites", to: "/favorites" },
                      { label: "FAQ & Help", to: "/faq" },
                    ].map((l) => (
                      <Link key={l.to} to={l.to} className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-ink hover:bg-sky-soft hover:text-primary dark:text-slate-200 dark:hover:bg-white/10">
                        {l.label} <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setCommandOpen(true)} aria-label="Open quick search (Cmd+K)" className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-muted hover:border-primary hover:text-primary dark:border-white/15 dark:bg-white/5 dark:text-slate-300 lg:inline-flex">
              <Search className="h-4 w-4" /> Search <span className="ml-1 hidden rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold dark:bg-white/10 xl:inline">⌘K</span>
            </button>
            <button type="button" onClick={() => setCommandOpen(true)} aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-white">
              <Search className="h-5 w-5" />
            </button>
            <ThemeToggle />
            <Link to="/appointment" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-heading text-sm font-bold text-white shadow-md shadow-primary/25 transition hover:bg-primary-dark sm:inline-flex">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy dark:border-white/15 dark:text-white xl:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 top-[108px] bg-navy/40 backdrop-blur-sm xl:hidden" onClick={() => setOpen(false)} aria-hidden />
              <motion.nav
                id="mobile-nav"
                initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
                className="fixed bottom-0 right-0 top-[108px] w-[86%] max-w-sm overflow-auto bg-white p-6 shadow-2xl dark:bg-[#0b1d2e] xl:hidden" aria-label="Mobile"
              >
                <div className="space-y-1">
                  {[...NAV, { label: "Patient Information", to: "/patients" }, { label: "Health Packages", to: "/packages" }, { label: "My Appointments", to: "/appointments" }, { label: "Favorites", to: "/favorites" }, { label: "FAQ", to: "/faq" }].map((item) => (
                    <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `flex items-center justify-between rounded-xl px-4 py-3 font-heading text-sm font-bold ${isActive ? "bg-sky-soft text-primary dark:bg-white/10 dark:text-sky-300" : "text-ink dark:text-slate-200"}`}>
                      {item.label} <ArrowRight className="h-4 w-4 opacity-30" />
                    </NavLink>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  <Link to="/appointment" className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 font-heading text-sm font-bold text-white">
                    <CalendarCheck className="h-4 w-4" /> Book Appointment
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/appointments" className="flex items-center justify-center gap-1.5 rounded-full border-2 border-slate-200 px-4 py-3 font-heading text-sm font-bold text-navy dark:border-white/15 dark:text-white">
                      <ClipboardList className="h-4 w-4" /> Appointments {appointments.length > 0 && <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-white">{appointments.length}</span>}
                    </Link>
                    <Link to="/favorites" className="flex items-center justify-center gap-1.5 rounded-full border-2 border-slate-200 px-4 py-3 font-heading text-sm font-bold text-navy dark:border-white/15 dark:text-white">
                      <Heart className="h-4 w-4" /> Saved {favorites.length > 0 && <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">{favorites.length}</span>}
                    </Link>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-canvas p-4 dark:bg-white/5">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy dark:text-white"><Phone className="h-4 w-4 text-primary" /> {HOSPITAL.phone}</p>
                  <p className="mt-1 text-xs text-muted dark:text-slate-400">{HOSPITAL.address}</p>
                  <p className="mt-1 text-xs text-muted dark:text-slate-400">Emergency 24/7: {HOSPITAL.emergency}</p>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>
      <EmergencyBar />
      <BackToTop />
    </>
  );
}

export function Footer() {
  const { resetDemo, pushToast, favorites, appointments } = useApp();
  const year = new Date().getFullYear();
  const cols: { title: string; links: { label: string; to: string }[] }[] = [
    { title: "Quick Links", links: [{ label: "About Us", to: "/about" }, { label: "Departments", to: "/departments" }, { label: "Our Doctors", to: "/doctors" }, { label: "Book Appointment", to: "/appointment" }] },
    { title: "Patient Care", links: [{ label: "Patient Information", to: "/patients" }, { label: "Health Packages", to: "/packages" }, { label: "Medical Services", to: "/services" }, { label: "FAQ & Help", to: "/faq" }] },
    { title: "Resources", links: [{ label: "Health Journal", to: "/blog" }, { label: "Contact Us", to: "/contact" }, { label: "My Appointments", to: "/appointments" }, { label: "Find a Doctor", to: "/doctors" }] },
  ];
  return (
    <footer className="bg-navy text-white dark:bg-black/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Premium international healthcare and hospital website template. Compassionate care, experienced specialists and modern medical services for you and your family.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /> {HOSPITAL.address}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-sky-300" /> {HOSPITAL.phone} · Emergency: {HOSPITAL.emergency}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-sky-300" /> {HOSPITAL.email}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-sky-300" /> Mon–Fri 8AM–8PM · Sat 9AM–5PM · Emergency 24/7</p>
            </div>
            <div className="mt-6 flex gap-2">
              {[Globe, Share2, AtSign, MessageCircle, Play].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social media link" onClick={(e) => { e.preventDefault(); pushToast("Demo link", "Social links are placeholders in this template.", "info"); }} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-widest text-white">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate-300 transition hover:text-sky-300">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-widest text-white">Demo Tools</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li><Link to="/appointment" className="transition hover:text-sky-300">Booking Wizard</Link></li>
              <li><Link to="/appointments" className="transition hover:text-sky-300">My Appointments {appointments.length > 0 && <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-xs text-white">{appointments.length}</span>}</Link></li>
              <li><Link to="/favorites" className="transition hover:text-sky-300">Favorites {favorites.length > 0 && <span className="ml-1 rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">{favorites.length}</span>}</Link></li>
              <li><button type="button" onClick={resetDemo} className="flex items-center gap-1.5 transition hover:text-sky-300"><Trash2 className="h-3.5 w-3.5" /> Reset Demo Data</button></li>
            </ul>
            <div className="mt-6 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-slate-400">
              All doctors, prices and availability are sample demo data — not verified real-world information. Payments not processed.
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {year} MediCare Plus. All rights reserved. Designed by <span className="font-semibold text-sky-300">PixelCoderStudio</span>.</p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-sky-300">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-sky-300">Terms of Service</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-sky-300">License</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
