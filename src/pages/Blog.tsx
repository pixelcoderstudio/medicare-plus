import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, CalendarDays, Share2, AlertTriangle, ArrowRight, List } from "lucide-react";
import { BLOG } from "../data";
import { BlogCard, SearchBar, FilterPills, EmptyState } from "../cards";
import { PageHero, Reveal, SectionHeading, CTASection, PrimaryButton } from "../components";
import { useApp } from "../context";

const PER_PAGE = 6;
const CATEGORIES = ["All", ...Array.from(new Set(BLOG.map((b) => b.category)))];

export function BlogPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      BLOG.filter(
        (b) =>
          (cat === "All" || b.category === cat) &&
          (b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase()))
      ),
    [query, cat]
  );

  const featured = BLOG.find((b) => b.featured) ?? BLOG[0];
  const rest = filtered.filter((b) => b.slug !== featured.slug || query || cat !== "All");
  const totalPages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const paged = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <PageHero eyebrow="12 Evidence-Based Articles" title="Health Journal & Guidance" desc="Easy-to-read articles written by our specialists. Educational content — not a substitute for professional medical advice." crumbs="Blog" />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex-1"><SearchBar value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder="Search articles… e.g. blood pressure, sleep, pregnancy" /></div>
              <div className="lg:min-w-[420px]"><FilterPills options={CATEGORIES} active={cat} onSelect={(v) => { setCat(v); setPage(1); }} /></div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-muted dark:text-slate-400" aria-live="polite"><strong className="text-navy dark:text-white">{rest.length}</strong> articles {query && <>matching “{query}”</>}</p>
              {(query || cat !== "All") && <button type="button" onClick={() => { setQuery(""); setCat("All"); setPage(1); }} className="text-xs font-bold text-primary hover:underline dark:text-sky-300">Clear filters</button>}
            </div>
          </div>
        </Reveal>

        {/* Featured */}
        {!query && cat === "All" && (
          <Reveal className="mt-10">
            <article className="grid overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-lg dark:border-white/10 dark:bg-white/5 lg:grid-cols-2">
              <Link to={`/blog/${featured.slug}`} className="relative block overflow-hidden">
                <img src={featured.image} alt={featured.title} className="h-full min-h-[280px] w-full object-cover transition duration-500 hover:scale-105" />
                <span className="absolute left-5 top-5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-extrabold text-white shadow">Featured Article</span>
              </Link>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <span className="text-xs font-extrabold uppercase tracking-widest text-primary dark:text-sky-300">{featured.category}</span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-navy dark:text-white sm:text-3xl">
                  <Link to={`/blog/${featured.slug}`} className="transition hover:text-primary">{featured.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted dark:text-slate-400">{featured.excerpt}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted dark:text-slate-400">
                  <span className="font-bold text-ink dark:text-slate-200">{featured.author} · {featured.authorRole}</span>
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {featured.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featured.readTime} min read</span>
                </div>
                <div className="mt-6">
                  <PrimaryButton to={`/blog/${featured.slug}`}>Read Article</PrimaryButton>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {paged.length > 0 ? (
          <>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paged.map((a, i) => <BlogCard key={a.slug} article={a} index={i} />)}
            </div>
            {totalPages > 1 && (
              <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Blog pagination">
                <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded-full border border-slate-200 px-5 py-2.5 font-heading text-sm font-bold text-navy transition disabled:opacity-40 dark:border-white/15 dark:text-white">Previous</button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button key={i} type="button" onClick={() => setPage(i + 1)} aria-current={page === i + 1 ? "page" : undefined} className={`h-10 w-10 rounded-full font-heading text-sm font-extrabold transition ${page === i + 1 ? "bg-primary text-white" : "border border-slate-200 text-navy dark:border-white/15 dark:text-white"}`}>
                    {i + 1}
                  </button>
                ))}
                <button type="button" disabled={page === totalPages} onClick={() => setPage(page + 1)} className="rounded-full border border-slate-200 px-5 py-2.5 font-heading text-sm font-bold text-navy transition disabled:opacity-40 dark:border-white/15 dark:text-white">Next</button>
              </nav>
            )}
          </>
        ) : (
          <div className="mt-5">
            <EmptyState title="No articles found" desc="Try a different search term or category." action={<button type="button" onClick={() => { setQuery(""); setCat("All"); setPage(1); }} className="mt-5 rounded-full bg-primary px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-primary-dark">Clear Filters</button>} />
          </div>
        )}
      </section>
      <CTASection />
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG.find((b) => b.slug === slug);
  const { pushToast } = useApp();
  const related = article ? BLOG.filter((b) => b.slug !== article.slug && b.category === article.category).slice(0, 3) : [];
  const relatedFill = related.length < 3 ? [...related, ...BLOG.filter((b) => b.slug !== article?.slug && !related.includes(b)).slice(0, 3 - related.length)] : related;

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-navy dark:text-white">Article not found</h1>
        <p className="mt-3 text-muted">This article may have been removed. Browse the journal instead.</p>
        <div className="mt-6"><PrimaryButton to="/blog">Browse Articles</PrimaryButton></div>
      </div>
    );
  }

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: article.title, url }); } catch { /* dismissed */ }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        pushToast("Link copied", "Article link copied to your clipboard.", "info");
      } catch {
        pushToast("Share", "Copy the URL from your browser to share this article.", "info");
      }
    }
  };

  return (
    <div>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-primary hover:underline dark:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Health Journal
        </Link>
        <span className="mt-6 inline-block rounded-full bg-sky-soft px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-primary dark:bg-white/10 dark:text-sky-300">{article.category}</span>
        <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy dark:text-white sm:text-4xl lg:text-5xl">{article.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted dark:text-slate-400">{article.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-slate-100 py-5 dark:border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-extrabold text-white">
              {article.author.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}
            </span>
            <div>
              <p className="font-heading text-sm font-extrabold text-navy dark:text-white">{article.author}</p>
              <p className="text-xs text-muted dark:text-slate-400">{article.authorRole}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted dark:text-slate-400"><CalendarDays className="h-4 w-4" /> {article.date}</span>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted dark:text-slate-400"><Clock className="h-4 w-4" /> {article.readTime} min read</span>
          <button type="button" onClick={share} className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 font-heading text-xs font-bold text-navy transition hover:border-primary hover:text-primary dark:border-white/15 dark:text-white">
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
        </div>
        <img src={article.image} alt={article.title} className="mt-8 aspect-[16/8] w-full rounded-[2rem] object-cover shadow-lg" />

        <div className="mt-8 flex items-start gap-3 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5 dark:border-amber-400/20 dark:bg-amber-400/10">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white"><AlertTriangle className="h-5 w-5" /></span>
          <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-100">
            <strong>Educational information only:</strong> This article provides general health information and is not medical advice, diagnosis or treatment. Always consult a qualified healthcare professional about your personal health concerns.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="space-y-8">
            {article.content.map((section, i) => (
              <section key={i} id={`section-${i}`}>
                <h2 className="font-heading text-2xl font-extrabold text-navy dark:text-white">{section.heading}</h2>
                {section.body.map((p, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-muted dark:text-slate-400">{p}</p>
                ))}
              </section>
            ))}
            <div className="rounded-[1.5rem] bg-gradient-to-br from-navy to-primary-dark p-6 text-white">
              <h3 className="font-heading text-base font-extrabold">Have a health concern?</h3>
              <p className="mt-1 text-sm text-slate-300">Talk to a specialist — book a demo consultation today in under a minute.</p>
              <div className="mt-4"><PrimaryButton to="/appointment">Book Appointment</PrimaryButton></div>
            </div>
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
              <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wide text-navy dark:text-white"><List className="h-4 w-4 text-primary" /> In This Article</h3>
              <ol className="mt-4 space-y-2.5">
                {article.content.map((s, i) => (
                  <li key={i}>
                    <a href={`#section-${i}`} className="text-sm font-semibold text-muted transition hover:text-primary dark:text-slate-400 dark:hover:text-sky-300">
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </article>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Keep Reading" title="Related Articles" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedFill.map((a, i) => <BlogCard key={a.slug} article={a} index={i} />)}
        </div>
        <Reveal className="mt-10 text-center">
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-primary hover:underline dark:text-sky-300">
            View all articles <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
