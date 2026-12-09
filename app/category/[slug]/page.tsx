
"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { FormEvent } from "react";

import { getImageUrl } from "@/lib/imageUrl";

type NewsPost = {
  id: string | number;
  heading: string;
  subHeading?: string | null;
  slug: string;
  category: string;
  image?: string | null;
  content?: string;
  author?: string | null;
  createdAt?: string;
  published?: boolean;
};

// Parent categories and their subcategories
const categoryGroups: Record<string, string[]> = {
  "commerce-sales": [
    "commerce-sales",
    "commerce-and-sales",
    "affiliate-marketing-management",
    "affiliate-marketing-and-management",
    "channel-partner-local-marketing",
    "channel-partner-and-local-marketing",
    "conversational-intelligence",
    "demand-generation",
    "ecommerce",
    "retail-proximity-iot-marketing",
    "retail-proximity-and-iot-marketing",
    "sales-automation-enablement-and-intelligence",
  ],

  "content-experience": [
    "content-experience",
    "content-and-experience",
    "chat",
    "customer-experience",
    "customer-engagement",
    "interactive-content",
    "chatbots",
  ],

  "advertising-promotion": [
    "advertising-promotion",
    "advertising-and-promotion",
    "adtech",
    "digital-marketing",
    "digital-advertising",
    "display-and-programmatic-advertising",
    "mobile-advertising",
    "mobile-marketing",
    "native-content-advertising",
    "ppc",
    "pr",
    "performance-marketing",
    "search-and-social-advertising",
    "video-advertising",
  ],

  "artificial-intelligence": [
    "artificial-intelligence",
    "ai",
    "generative-ai",
    "machine-learning",
    "deep-learning",
    "robotics",
  ],
};

// Category display names
const categoryLabels: Record<string, string> = {
  "commerce-sales": "Commerce & Sales",
  "affiliate-marketing-management": "Affiliate Marketing & Management",
  "affiliate-marketing-and-management": "Affiliate Marketing & Management",
  "channel-partner-local-marketing": "Channel, Partner & Local Marketing",
  "channel-partner-and-local-marketing": "Channel, Partner & Local Marketing",
  "conversational-intelligence": "Conversational Intelligence",
  "demand-generation": "Demand Generation",
  ecommerce: "Ecommerce",
  "retail-proximity-iot-marketing": "Retail, Proximity & IoT Marketing",
  "retail-proximity-and-iot-marketing": "Retail, Proximity & IoT Marketing",

  "content-experience": "Content & Experience",
  "content-and-experience": "Content & Experience",
  chat: "Chat",
  "customer-experience": "Customer Experience",
  "customer-engagement": "Customer Engagement",
  "interactive-content": "Interactive Content",
  chatbots: "Chatbots",

  "advertising-promotion": "Advertising & Promotion",
  "advertising-and-promotion": "Advertising & Promotion",
  adtech: "Adtech",
  "digital-marketing": "Digital Marketing",
  "digital-advertising": "Digital Advertising",
  "display-and-programmatic-advertising": "Display & Programmatic Advertising",
  "mobile-advertising": "Mobile Advertising",
  "mobile-marketing": "Mobile Marketing",
  "native-content-advertising": "Native/Content Advertising",
  ppc: "PPC",
  pr: "PR",
  "performance-marketing": "Performance Marketing",
  "search-and-social-advertising": "Search & Social Advertising",
  "video-advertising": "Video Advertising",

  "artificial-intelligence": "Artificial Intelligence",
  ai: "AI",
  "generative-ai": "Generative AI",
  "machine-learning": "Machine Learning",
  "deep-learning": "Deep Learning",
  robotics: "Robotics",

  "sales-automation-enablement-and-intelligence":
    "Sales Automation, Enablement & Intelligence",
};

function normalizeCategory(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCategoryLabel(slug: string) {
  return (
    categoryLabels[slug] ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )
  );
}

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();

  const categorySlug = normalizeCategory(
    decodeURIComponent(params.slug)
  );

  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search input and submitted search
  const [searchInput, setSearchInput] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  // Load all published news
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Unable to load news articles.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the news API.");
        }

        setPosts(data);
      } catch (err) {
        console.error("Category news error:", err);
        setError("We couldn't load the news. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  // Current category articles
  const categoryPosts = useMemo(() => {
    const allowedCategories = categoryGroups[categorySlug] || [
      categorySlug,
    ];

    return posts.filter((post) => {
      const postCategory = normalizeCategory(post.category || "");

      return (
        allowedCategories.includes(postCategory) &&
        post.published !== false
      );
    });
  }, [posts, categorySlug]);

  // Build category sidebar from published database categories
  const allCategories = useMemo(() => {
    const categorySet = new Set<string>();

    posts.forEach((post) => {
      if (post.published !== false && post.category) {
        categorySet.add(normalizeCategory(post.category));
      }
    });

    // Include currently opened category
    categorySet.add(categorySlug);

    return Array.from(categorySet)
      .filter(Boolean)
      .sort((a, b) =>
        getCategoryLabel(a).localeCompare(getCategoryLabel(b))
      );
  }, [posts, categorySlug]);

  // Search only after clicking Search Articles
  // Submitted search checks all published categories
  const filteredPosts = useMemo(() => {
    const query = submittedQuery.trim().toLowerCase();

    // No submitted search: show selected category articles
    if (!query) {
      return categoryPosts;
    }

    // Search across all published articles
    return posts.filter((post) => {
      if (post.published === false) return false;

      return (
        post.heading?.toLowerCase().includes(query) ||
        post.subHeading?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query) ||
        post.content?.toLowerCase().includes(query)
      );
    });
  }, [posts, categoryPosts, submittedQuery]);

  const categoryTitle = getCategoryLabel(categorySlug);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedQuery(searchInput.trim());
  }

  function clearSearch() {
    setSearchInput("");
    setSubmittedQuery("");
  }

  return (
    <main className="min-h-screen bg-[#f5f8fc]">

      {/* Category heading and search */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-12 md:flex-row md:items-end md:px-8 md:py-16">

          {/* Category information */}
          <div className="min-w-0">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#087BC1]">
              TheTechGossip
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#122858] md:text-5xl">
              {categoryTitle}
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Explore the latest news, updates, and insights in{" "}
              {categoryTitle}.
            </p>

            {!loading && !error && (
              <p className="mt-5 text-sm font-semibold text-slate-500">
                {filteredPosts.length}{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}

                {submittedQuery && (
                  <span className="font-normal">
                    {" "}found for "{submittedQuery}"
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Search form */}
          <form
            onSubmit={handleSearch}
            className="w-full md:max-w-sm"
          >
            <label
              htmlFor="category-search"
              className="mb-2 block text-sm font-semibold text-[#122858]"
            >
              Search in {categoryTitle}
            </label>

            <div className="relative">
              <input
                id="category-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search news, topics..."
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#087BC1] focus:ring-2 focus:ring-[#087BC1]/15"
              />

              {/* Search icon */}
              <svg
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>

              {/* Single clear icon */}
              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#087BC1]"
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-[#087BC1] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#07558B]"
            >
              Search Articles
            </button>

            <p className="mt-2 text-xs text-slate-400">
              Search headlines, topics and article content
            </p>
          </form>
        </div>
      </section>

      {/* Main content: News LEFT and Categories RIGHT */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_280px]">

        {/* NEWS ARTICLES - LEFT SIDE */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">

          {/* Search results heading */}
          {submittedQuery && !loading && !error && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#087BC1]/20 bg-white p-4">
              <div>
                <p className="font-bold text-[#122858]">
                  Search results
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Results from all categories for "{submittedQuery}"
                </p>
              </div>

              <button
                type="button"
                onClick={clearSearch}
                className="text-sm font-bold text-[#087BC1] hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
              <p className="text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-[#122858] px-5 py-3 font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Articles */}
          {!loading && !error && filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    href={`/news/${post.slug}`}
                    className="block h-full"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      {post.image ? (
                        <img
                          src={getImageUrl(post.image)}
                          alt={post.heading}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#e5f3fc] to-[#edf2fa]">
                          <span className="text-4xl font-extrabold text-[#087BC1]">
                            TG
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <span className="inline-flex rounded-full bg-[#e5f3fc] px-3 py-1 text-xs font-bold text-[#087BC1]">
                        {getCategoryLabel(
                          normalizeCategory(post.category)
                        )}
                      </span>

                      <h2 className="mt-4 text-xl font-bold leading-snug text-[#122858] transition-colors group-hover:text-[#087BC1]">
                        {post.heading}
                      </h2>

                      {post.subHeading && (
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                          {post.subHeading}
                        </p>
                      )}

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs text-slate-500">
                          {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "Latest News"}
                        </span>

                        <span className="text-sm font-bold text-[#087BC1]">
                          Read Article →
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* No articles */}
          {!loading && !error && filteredPosts.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mb-4 text-4xl">
                {submittedQuery ? "🔎" : "📰"}
              </div>

              <h2 className="text-2xl font-bold text-[#122858]">
                {submittedQuery
                  ? "No matching articles found"
                  : "No articles yet"}
              </h2>

              <p className="mt-3 text-slate-600">
                {submittedQuery
                  ? `We couldn't find any articles matching "${submittedQuery}".`
                  : `There are currently no published articles in ${categoryTitle}.`}
              </p>

              {submittedQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-6 rounded-lg bg-[#087BC1] px-5 py-3 font-semibold text-white transition hover:bg-[#07558B]"
                >
                  Clear Search
                </button>
              )}

              {!submittedQuery && (
                <Link
                  href="/"
                  className="mt-6 inline-flex rounded-lg bg-[#087BC1] px-5 py-3 font-semibold text-white transition hover:bg-[#07558B]"
                >
                  Explore Latest News
                </Link>
              )}
            </div>
          )}
        </div>

        {/* ALL CATEGORIES - RIGHT SIDE */}
        <aside className="order-last h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:order-none lg:col-start-2 lg:row-start-1">

          <div className="border-b-2 border-[#087BC1] pb-3">
            <h2 className="text-lg font-extrabold text-[#122858]">
              All Categories
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Explore news by category
            </p>
          </div>

          {loading ? (
            <div className="space-y-4 py-5">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-5 animate-pulse rounded bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <div className="mt-2 max-h-[650px] overflow-y-auto pr-2">
              {allCategories.map((slug) => {
                const isActive = slug === categorySlug;

                return (
                  <Link
                    key={slug}
                    href={`/category/${slug}`}
                    className={`flex items-center gap-3 border-b border-slate-100 px-2 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#e5f3fc] text-[#087BC1]"
                        : "text-[#122858] hover:bg-slate-50 hover:text-[#087BC1]"
                    }`}
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#087BC1]"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>

                    <span>{getCategoryLabel(slug)}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </aside>

      </section>
    </main>
  );
}
