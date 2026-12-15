import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Link2,
  Search,
} from "lucide-react";
import {
  insightCategories,
  insights,
  getArticle,
  getCategory,
  getRelatedArticles,
  readingTime,
  formatDate,
} from "./insights.js";
import portrait from "./assets/my image.png";
import "./insights.css";

/* Blog (Insights) — a real magazine index and article pages.
   Covers are bright editorial SVG illustrations (src/assets/insights/),
   clean artwork with no text overlay; titles sit beside/below them. */

const byNewest = [...insights].sort((a, b) =>
  b.published.localeCompare(a.published),
);

function AuthorChip({ article, size = "sm" }) {
  return (
    <span className={`blog-author blog-author--${size}`}>
      <img src={portrait} alt="" width="72" height="72" loading="lazy" />
      <span className="blog-author-text">
        <strong>James Akingbade</strong>
        <span>
          <time dateTime={article.published}>
            {formatDate(article.published)}
          </time>
          {" · "}
          {readingTime(article.body)} min read
        </span>
      </span>
    </span>
  );
}

function CategoryTag({ slug }) {
  const category = getCategory(slug);
  if (!category) return null;
  return <span className="blog-tag">{category.name}</span>;
}

function Cover({ article, variant = "card" }) {
  if (!article.cover) return null;
  return (
    <span className={`blog-cover blog-cover--${variant}`}>
      <img
        src={article.cover.src}
        alt={variant === "hero" ? article.cover.alt || "" : ""}
        width={article.cover.width || 1200}
        height={article.cover.height || 800}
        loading={variant === "hero" ? "eager" : "lazy"}
        decoding="async"
      />
    </span>
  );
}

function ArticleCard({ article, index = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="blog-card"
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: "easeOut" }}
    >
      <Link className="blog-card-link" to={`/insights/${article.slug}`}>
        <Cover article={article} />
        <span className="blog-card-body">
          <CategoryTag slug={article.category} />
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <span className="blog-card-foot">
            <AuthorChip article={article} />
            <span className="blog-read">
              Read article <ArrowRight size={15} aria-hidden="true" />
            </span>
          </span>
        </span>
      </Link>
    </motion.article>
  );
}

function FeaturedCard({ article }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="blog-featured"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className="blog-featured-link" to={`/insights/${article.slug}`}>
        <Cover article={article} variant="featured" />
        <span className="blog-featured-body">
          <span className="blog-featured-kicker">
            Latest article
            <CategoryTag slug={article.category} />
          </span>
          <h2>{article.title}</h2>
          <p>{article.excerpt}</p>
          <AuthorChip article={article} size="md" />
          <span className="blog-read blog-read--lg">
            Read the article <ArrowRight size={17} aria-hidden="true" />
          </span>
        </span>
      </Link>
    </motion.article>
  );
}

function Sidebar({ activeCategory, onSelectCategory }) {
  const latest = byNewest.slice(0, 4);
  return (
    <aside className="blog-sidebar">
      <section className="blog-side-box" aria-label="Topics">
        <h2>Topics</h2>
        <ul className="blog-topics">
          <li>
            <button
              type="button"
              className={activeCategory === "all" ? "is-on" : ""}
              onClick={() => onSelectCategory("all")}
            >
              All articles
              <span>{insights.length}</span>
            </button>
          </li>
          {insightCategories.map((category) => (
            <li key={category.slug}>
              <button
                type="button"
                className={activeCategory === category.slug ? "is-on" : ""}
                onClick={() => onSelectCategory(category.slug)}
              >
                {category.name}
                <span>
                  {insights.filter((a) => a.category === category.slug).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="blog-side-box" aria-label="Most recent articles">
        <h2>Most recent</h2>
        <ol className="blog-recent">
          {latest.map((article) => (
            <li key={article.slug}>
              <Link to={`/insights/${article.slug}`}>
                <Cover article={article} variant="thumb" />
                <span>
                  <strong>{article.title}</strong>
                  <small>
                    {formatDate(article.published)} ·{" "}
                    {readingTime(article.body)} min read
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="blog-side-box blog-side-cta">
        <h2>Losing enquiries?</h2>
        <p>
          If something here sounds familiar, tell me what happens after
          someone contacts you. No newsletter form, no fake download, just a
          conversation.
        </p>
        <Link className="blog-cta-btn" to="/contact">
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </aside>
  );
}

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return byNewest.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory)
        return false;
      if (!term) return true;
      const category = getCategory(article.category);
      const haystack =
        `${article.title} ${article.excerpt} ${category ? category.name : ""}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [activeCategory, query]);

  const browsing = activeCategory === "all" && !query.trim();
  const featured = browsing ? filtered[0] : null;
  const gridArticles = featured ? filtered.slice(1) : filtered;

  return (
    <div className="ins blog">
      <section className="blog-masthead">
        <div className="section-wrap">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="blog-eyebrow">The Beakon Blog</span>
            <h1>
              Insights on enquiries,
              <br />
              <em>follow-up and what happens next.</em>
            </h1>
            <p className="blog-lede">
              Practical articles for businesses that already get enquiries and
              want to stop losing them. Written by James Akingbade. No theory,
              no jargon, no results I cannot show you.
            </p>
            <label className="blog-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles…"
                aria-label="Search articles"
              />
            </label>
          </motion.div>
        </div>
      </section>

      <section className="blog-controls">
        <div className="section-wrap">
          <div
            className="ins-filters blog-filters"
            role="tablist"
            aria-label="Article categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              className={activeCategory === "all" ? "is-on" : ""}
              onClick={() => setActiveCategory("all")}
            >
              All articles
            </button>
            {insightCategories.map((category) => (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.slug}
                className={activeCategory === category.slug ? "is-on" : ""}
                onClick={() => setActiveCategory(category.slug)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-main">
        <div className="section-wrap">
          {filtered.length === 0 ? (
            <div className="blog-empty">
              <h2>Nothing matches that yet.</h2>
              <p>
                There is no article for that search or category right now.
                Clear the filters to see everything published so far.
              </p>
              <button
                type="button"
                className="blog-cta-btn"
                onClick={() => {
                  setActiveCategory("all");
                  setQuery("");
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {featured && <FeaturedCard article={featured} />}
              <div className="blog-layout">
                <div className="blog-grid-wrap">
                  <h2 className="blog-grid-title">
                    {browsing
                      ? "More from the blog"
                      : `${filtered.length} article${filtered.length === 1 ? "" : "s"}`}
                  </h2>
                  <div className="blog-grid">
                    {gridArticles.map((article, index) => (
                      <ArticleCard
                        key={article.slug}
                        article={article}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
                <Sidebar
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                />
              </div>
            </>
          )}
        </div>
      </section>

      <section className="blog-cta">
        <div className="section-wrap blog-cta-inner">
          <div>
            <span className="blog-eyebrow">If something here sounds familiar</span>
            <h2>
              Tell me what happens
              <br />
              <em>after someone contacts you.</em>
            </h2>
          </div>
          <Link className="blog-cta-btn blog-cta-btn--lg" to="/contact">
            Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function BodyBlock({ block }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <blockquote className="blog-pullquote">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </blockquote>
      );
    case "figure":
      return (
        <figure className="blog-figure">
          <img
            src={block.src}
            alt={block.alt}
            width={block.width || 1200}
            height={block.height || 750}
            loading="lazy"
            decoding="async"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    default:
      return <p>{block.text}</p>;
  }
}

function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; leave button as-is */
    }
  };
  return (
    <button type="button" className="blog-share" onClick={share}>
      {copied ? (
        <>
          <Check size={15} aria-hidden="true" /> Link copied
        </>
      ) : (
        <>
          <Link2 size={15} aria-hidden="true" /> Share article
        </>
      )}
    </button>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);

  if (!article) {
    return (
      <div className="ins blog">
        <section className="blog-masthead">
          <div className="section-wrap">
            <span className="blog-eyebrow">The Beakon Blog</span>
            <h1>
              That article
              <br />
              <em>is not here.</em>
            </h1>
            <p className="blog-lede">
              The link may be old or mistyped. Everything published is on the
              blog page.
            </p>
            <Link className="blog-cta-btn" to="/insights">
              <ArrowLeft size={16} aria-hidden="true" /> Back to the blog
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const category = getCategory(article.category);
  // Related: the article's own related list first, then same-category
  // articles, up to three cards.
  const related = [...getRelatedArticles(article)];
  for (const item of byNewest) {
    if (related.length >= 3) break;
    if (item.slug !== article.slug && item.category === article.category)
      if (!related.some((r) => r.slug === item.slug)) related.push(item);
  }
  const index = byNewest.findIndex((item) => item.slug === article.slug);
  const newer = index > 0 ? byNewest[index - 1] : null;
  const older = index < byNewest.length - 1 ? byNewest[index + 1] : null;

  return (
    <div className="ins blog">
      <article className="blog-article">
        <div className="section-wrap">
          <nav className="blog-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights">Blog</Link>
            {category && (
              <>
                <span aria-hidden="true">/</span>
                <span>{category.name}</span>
              </>
            )}
          </nav>

          <header className="blog-article-head">
            <CategoryTag slug={article.category} />
            <h1>{article.title}</h1>
            <p className="blog-standfirst">{article.excerpt}</p>
            <div className="blog-article-byline">
              <AuthorChip article={article} size="md" />
              <span className="blog-byline-read">
                <Clock size={15} aria-hidden="true" />
                {readingTime(article.body)} minute read
              </span>
              <ShareButton title={article.title} />
            </div>
          </header>

          {article.cover && (
            <figure className="blog-article-cover">
              <Cover article={article} variant="hero" />
              {article.cover.caption && (
                <figcaption>{article.cover.caption}</figcaption>
              )}
            </figure>
          )}

          <div className="blog-prose">
            {article.body.map((block, i) => (
              <BodyBlock key={`${block.type}-${i}`} block={block} />
            ))}
          </div>

          <aside className="blog-author-box">
            <img src={portrait} alt="James Akingbade" width="160" height="160" />
            <div>
              <span className="blog-eyebrow">Written by</span>
              <h2>James Akingbade</h2>
              <p>
                Independent digital specialist. I build the website and
                follow-up systems that turn enquiries into booked clients:
                websites, GoHighLevel CRM automation, interactive learning
                and presentations.
              </p>
              <div className="blog-author-links">
                <Link to="/about">
                  More about James <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/insights">
                  More articles <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          <aside className="blog-article-cta">
            <span className="blog-eyebrow">Next step</span>
            <p>{article.cta.text}</p>
            <div className="blog-article-cta-actions">
              <Link className="blog-cta-btn" to="/contact">
                Start a conversation{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="blog-text-link" to={article.cta.serviceHref}>
                {article.cta.serviceLabel}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {(newer || older) && (
            <nav className="blog-prevnext" aria-label="More articles">
              {older ? (
                <Link to={`/insights/${older.slug}`} className="blog-prevnext-link">
                  <small>
                    <ArrowLeft size={14} aria-hidden="true" /> Older article
                  </small>
                  <strong>{older.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {newer && (
                <Link
                  to={`/insights/${newer.slug}`}
                  className="blog-prevnext-link is-next"
                >
                  <small>
                    Newer article <ArrowRight size={14} aria-hidden="true" />
                  </small>
                  <strong>{newer.title}</strong>
                </Link>
              )}
            </nav>
          )}

          {related.length > 0 && (
            <section className="blog-related">
              <h2>Related reading</h2>
              <div className="blog-grid blog-grid--related">
                {related.slice(0, 3).map((item, i) => (
                  <ArticleCard key={item.slug} article={item} index={i} />
                ))}
              </div>
              <p className="blog-related-all">
                <Link className="blog-text-link" to="/insights">
                  <ArrowLeft size={15} aria-hidden="true" /> Back to all
                  articles
                </Link>
              </p>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
