import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AppProvider } from "./context";
import { Navbar, Footer } from "./layout";
import { Toasts } from "./components";
import { CookieBanner } from "./features";
import Home from "./pages/Home";
import About from "./pages/About";
import { DepartmentsPage, DepartmentDetailPage } from "./pages/Departments";
import { DoctorsPage, DoctorProfilePage } from "./pages/Doctors";
import AppointmentPage from "./pages/Appointment";
import ServicesPage from "./pages/Services";
import PatientsPage from "./pages/Patients";
import PackagesPage from "./pages/Packages";
import { BlogPage, BlogDetailPage } from "./pages/Blog";
import ContactPage from "./pages/Contact";
import { FaqPage, NotFoundPage } from "./pages/Faq";
import { FavoritesPage, AppointmentsPage } from "./pages/MyPages";

const TITLES: Record<string, { title: string; desc: string }> = {
  "/": { title: "MediCare Plus — Your Health. Our Priority. | Premium Hospital Template", desc: "Premium international hospital & medical center template — doctor directory, departments, services and interactive demo appointment booking. By PixelCoderStudio." },
  "/about": { title: "About Us | MediCare Plus — Our Story & Values", desc: "Learn about MediCare Plus — our story since 2010, mission, vision, core values, facilities and leadership team." },
  "/departments": { title: "Medical Departments | MediCare Plus", desc: "Explore 12 medical departments: Cardiology, Neurology, Pediatrics, Orthopedics and more — with specialists and FAQs." },
  "/doctors": { title: "Find a Doctor | MediCare Plus", desc: "Search and filter 12 specialist doctors by name, specialty and department. Save favorites and compare — demo profiles." },
  "/appointment": { title: "Book Appointment — Demo Wizard | MediCare Plus", desc: "Multi-step demo appointment booking: department → doctor → date & time → details → confirm. Frontend only." },
  "/appointments": { title: "My Appointments | MediCare Plus", desc: "View and manage your demo appointments — stored locally in your browser." },
  "/favorites": { title: "Favorites | MediCare Plus", desc: "Your saved doctors — shortlist and compare specialists." },
  "/services": { title: "Medical Services | MediCare Plus", desc: "General consultation, diagnostics, laboratory, imaging, preventive and 24/7 emergency care services." },
  "/patients": { title: "Patient Information | MediCare Plus", desc: "New patient guide, visiting hours, rights, insurance demo info and downloadable sample forms." },
  "/packages": { title: "Health Checkup Packages | MediCare Plus", desc: "Compare 5 preventive health packages with feature comparison. Illustrative demo pricing — verify with hospital." },
  "/blog": { title: "Health Journal — Articles & Guides | MediCare Plus", desc: "Evidence-based health articles from specialists — heart health, pediatrics, skin, eye and more." },
  "/contact": { title: "Contact Us | MediCare Plus", desc: "Hospital contact details, opening hours, validated demo contact form and illustrated map." },
  "/faq": { title: "FAQ & Help Center | MediCare Plus", desc: "Searchable answers about appointments, departments, patient care and general information." },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);
  useEffect(() => {
    const meta = TITLES[pathname];
    if (meta) {
      document.title = meta.title;
      const el = document.querySelector('meta[name="description"]');
      if (el) el.setAttribute("content", meta.desc);
      // update OG
      const ogTitle = document.querySelector('meta[property="og:title"]'); if (ogTitle) ogTitle.setAttribute("content", meta.title);
      const ogDesc = document.querySelector('meta[property="og:description"]'); if (ogDesc) ogDesc.setAttribute("content", meta.desc);
    } else if (pathname.startsWith("/doctors/")) document.title = "Doctor Profile | MediCare Plus";
    else if (pathname.startsWith("/departments/")) document.title = "Department Details | MediCare Plus";
    else if (pathname.startsWith("/blog/")) document.title = "Health Article | MediCare Plus";

    // JSON-LD breadcrumb
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: window.location.origin + "/" },
        { "@type": "ListItem", position: 2, name: document.title, item: window.location.href },
      ],
    };
    let s = document.getElementById("mcp-jsonld") as HTMLScriptElement | null;
    if (!s) { s = document.createElement("script"); s.id = "mcp-jsonld"; s.type = "application/ld+json"; document.head.appendChild(s); }
    s.textContent = JSON.stringify(jsonLd);
  }, [pathname]);
  return null;
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageShell><Home /></PageShell>} />
        <Route path="/about" element={<PageShell><About /></PageShell>} />
        <Route path="/departments" element={<PageShell><DepartmentsPage /></PageShell>} />
        <Route path="/departments/:slug" element={<PageShell><DepartmentDetailPage /></PageShell>} />
        <Route path="/doctors" element={<PageShell><DoctorsPage /></PageShell>} />
        <Route path="/doctors/:id" element={<PageShell><DoctorProfilePage /></PageShell>} />
        <Route path="/appointment" element={<PageShell><AppointmentPage /></PageShell>} />
        <Route path="/appointments" element={<PageShell><AppointmentsPage /></PageShell>} />
        <Route path="/favorites" element={<PageShell><FavoritesPage /></PageShell>} />
        <Route path="/services" element={<PageShell><ServicesPage /></PageShell>} />
        <Route path="/patients" element={<PageShell><PatientsPage /></PageShell>} />
        <Route path="/packages" element={<PageShell><PackagesPage /></PageShell>} />
        <Route path="/blog" element={<PageShell><BlogPage /></PageShell>} />
        <Route path="/blog/:slug" element={<PageShell><BlogDetailPage /></PageShell>} />
        <Route path="/contact" element={<PageShell><ContactPage /></PageShell>} />
        <Route path="/faq" element={<PageShell><FaqPage /></PageShell>} />
        <Route path="*" element={<PageShell><NotFoundPage /></PageShell>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-canvas text-ink dark:bg-[#0b1d2e] dark:text-slate-100">
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:font-heading focus:text-sm focus:font-bold focus:text-white">
            Skip to content
          </a>
          <Navbar />
          <div id="main" className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
          <Toasts />
          <CookieBanner />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
