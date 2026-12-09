
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageUrl } from "@/lib/imageUrl";

type Post = {
  id: number;
  heading: string;
  subHeading?: string | null;
  category: string;
  image?: string | null;
  content: string;
  slug: string;
  createdAt: string;
};

const FEATURED_COUNT = 3;

const categoryGroups = [
  {
    title: "TheTechGossip Radar",
    subtitle: "MARKETING & BUSINESS",
    description:
      "Explore the latest developments transforming marketing, advertising, commerce and sales.",
    color: "#087BC1",
    categories: [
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
      "commerce-and-sales",
      "affiliate-marketing-and-management",
      "channel-partner-and-local-marketing",
      "demand-generation",
      "ecommerce",
      "retail-proximity-and-iot-marketing",
      "sales-automation-enablement-and-intelligence",
    ],
  },
  {
    title: "TheTechGossip Insights",
    subtitle: "CUSTOMER EXPERIENCE & ENGAGEMENT",
    description:
      "Discover the ideas and innovations shaping customer relationships and digital experiences.",
    color: "#285174",
    categories: [
      "content-and-experience",
      "chat",
      "customer-experience",
      "customer-engagement",
      "crm",
      "conversational-intelligence",
      "interactive-content",
      "chatbots",
    ],
  },
  {
    title: "AI Compass",
    subtitle: "ARTIFICIAL INTELLIGENCE",
    description:
      "Stay informed about artificial intelligence, machine learning and emerging technologies.",
    color: "#7356A5",
    categories: [
      "artificial-intelligence",
      "ai",
      "generative-ai",
      "machine-learning",
      "deep-learning",
      "robotics",
    ],
  },
];

function normalizeCategory(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function prettifyCategory(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getExcerpt(post: Post, length = 140) {
  if (post.subHeading) return post.subHeading;

  const text = (post.content || "").replace(/\s+/g, " ").trim();

  return text.length > length
    ? `${text.slice(0, length).trim()}…`
    : text;
}

/* Section heading */
function SectionHeading({
  eyebrow,
  title,
  description,
  href = "/news",
  color = "#087BC1",
}: {
  eyebrow: string;
  title: string;
  description: string;
  href?: string;
  color?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-5">
      <div>
        <p
          className="mb-2 text-xs font-bold uppercase tracking-[0.18em]"
          style={{ color }}
        >
          {eyebrow}
        </p>

        <h2 className="text-2xl font-extrabold tracking-tight text-[#172A3A] md:text-3xl">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {description}
        </p>
      </div>

      <Link
        href={href}
        className="shrink-0 text-sm font-bold text-[#087BC1] transition hover:text-[#172A3A]"
      >
        View All News →
      </Link>
    </div>
  );
}

/* Latest News carousel card */
function LatestNewsCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/news/${post.slug}`}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100"
      >
        {post.image ? (
          <img
            src={getImageUrl(post.image)}
            alt={post.heading}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No image available
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <span className="mb-3 inline-block max-w-full self-start truncate rounded bg-[#E5F3FC] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#07558B]">
          {prettifyCategory(post.category)}
        </span>

        <Link href={`/news/${post.slug}`}>
          <h3 className="line-clamp-3 text-base font-bold leading-snug text-[#172A3A] transition-colors group-hover:text-[#087BC1] md:text-lg">
            {post.heading}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
          {getExcerpt(post, 110)}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-4 mt-5">
          <span className="text-xs text-gray-400">
            {formatDate(post.createdAt)}
          </span>

          <Link
            href={`/news/${post.slug}`}
            className="shrink-0 text-xs font-bold text-[#087BC1] hover:text-[#172A3A]"
          >
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
}

/* Smaller article card for category sections */
function NewsCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/news/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
      >
        {post.image ? (
          <img
            src={getImageUrl(post.image)}
            alt={post.heading}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No image available
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <span className="mb-3 inline-block max-w-full self-start truncate rounded bg-[#E5F3FC] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#07558B]">
          {prettifyCategory(post.category)}
        </span>

        <Link href={`/news/${post.slug}`}>
          <h3 className="line-clamp-3 text-base font-bold leading-snug text-[#172A3A] transition-colors group-hover:text-[#087BC1] md:text-lg">
            {post.heading}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
          {getExcerpt(post, 110)}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-4 mt-5">
          <span className="text-xs text-gray-400">
            {formatDate(post.createdAt)}
          </span>

          <Link
            href={`/news/${post.slug}`}
            className="shrink-0 text-xs font-bold text-[#087BC1] hover:text-[#172A3A]"
          >
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
}

/* Homepage sidebar */
function ExploreSidebar() {
  const sections = [
    {
      name: "TheTechGossip Radar",
      description: "Marketing, advertising and commerce",
      href: "/category/advertising-and-promotion",
      color: "#087BC1",
    },
    {
      name: "TheTechGossip Insights",
      description: "Customer experience and engagement",
      href: "/category/customer-experience",
      color: "#285174",
    },
    {
      name: "AI Compass",
      description: "AI and emerging technologies",
      href: "/category/artificial-intelligence",
      color: "#087BC1",
    },
  ];

  return (
    <aside className="h-fit rounded-xl border border-gray-200 bg-[#F8FAFC] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087BC1]">
        Explore
      </p>

      <h3 className="mt-2 text-xl font-extrabold text-[#172A3A]">
        Explore Our Sections
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        Discover news and insights across the technology and business landscape.
      </p>

      <div className="mt-5 divide-y divide-gray-200">
        {sections.map((section) => (
          <Link
            key={section.name}
            href={section.href}
            className="group block py-4 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: section.color }}
              />
              <span className="font-bold text-[#172A3A] transition group-hover:text-[#087BC1]">
                {section.name}
              </span>
            </div>

            <p className="mt-1 pl-[18px] text-xs leading-5 text-gray-500">
              {section.description}
            </p>
          </Link>
        ))}
      </div>

      <Link
        href="/news"
        className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#087BC1] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#07558B]"
      >
        Browse All News →
      </Link>
    </aside>
  );
}

/* Main News Section */
export default function NewsSection() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  /* Fetch posts */
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }

        const data: Post[] = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error loading homepage news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  /* Move carousel automatically */
  useEffect(() => {
    if (isPaused || posts.length <= 1) return;

    const interval = setInterval(() => {
      const carousel = carouselRef.current;

      if (!carousel) return;

      const firstCard = carousel.querySelector<HTMLElement>(
        "[data-news-slide]"
      );

      if (!firstCard) return;

      const cardWidth =
        firstCard.getBoundingClientRect().width + 16;

      const maxScroll =
        carousel.scrollWidth - carousel.clientWidth;

      if (maxScroll <= 8) return;

      const isAtEnd =
        carousel.scrollLeft >= maxScroll - 8;

      if (isAtEnd) {
        carousel.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        carousel.scrollBy({
          left: cardWidth,
          behavior: "smooth",
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, posts]);

  /* Previous and Next buttons */
  const moveCarousel = (direction: "prev" | "next") => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>(
      "[data-news-slide]"
    );

    if (!firstCard) return;

    const cardWidth =
      firstCard.getBoundingClientRect().width + 16;

    const maxScroll =
      carousel.scrollWidth - carousel.clientWidth;

    if (direction === "next" && carousel.scrollLeft >= maxScroll - 8) {
      carousel.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    if (direction === "prev" && carousel.scrollLeft <= 8) {
      carousel.scrollTo({
        left: maxScroll,
        behavior: "smooth",
      });
      return;
    }

    carousel.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  /* Loading skeleton */
  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-[400px] animate-pulse rounded-xl bg-gray-200 lg:col-span-2" />
          <div className="h-[400px] animate-pulse rounded-xl bg-gray-200" />
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  const latestPosts = posts.slice(
    FEATURED_COUNT,
    FEATURED_COUNT + 6
  );

  return (
    <>
      {/* LATEST NEWS */}
      {latestPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
          <SectionHeading
            eyebrow="The Latest"
            title="Latest News"
            description="The latest technology, marketing and business developments from across the industry."
          />

          <div className="grid min-w-0 gap-10 lg:grid-cols-[1fr_320px]">

            {/* Main news carousel */}
            <div className="min-w-0">

              {/* Carousel heading and navigation */}
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-500">
                  Latest stories
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveCarousel("prev")}
                    aria-label="Previous news"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-[#172A3A] transition hover:border-[#087BC1] hover:bg-[#087BC1] hover:text-white"
                  >
                    <span className="text-xl">‹</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => moveCarousel("next")}
                    aria-label="Next news"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-[#172A3A] transition hover:border-[#087BC1] hover:bg-[#087BC1] hover:text-white"
                  >
                    <span className="text-xl">›</span>
                  </button>
                </div>
              </div>

              {/* Sliding news cards */}
              <div
                ref={carouselRef}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null
                    )
                  ) {
                    setIsPaused(false);
                  }
                }}
                className="flex min-w-0 gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {latestPosts.map((post) => (
                  <div
                    key={post.id}
                    data-news-slide
                    className="w-full shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
                  >
                    <LatestNewsCard post={post} />
                  </div>
                ))}
              </div>

              {/* Explore all news */}
              <div className="pt-5">
                <Link
                  href="/news"
                  className="inline-flex rounded-lg border border-[#087BC1] px-7 py-3 text-sm font-bold text-[#087BC1] transition hover:bg-[#087BC1] hover:text-white"
                >
                  Explore All News →
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <ExploreSidebar />
          </div>
        </section>
      )}

      {/* ADVERTISEMENT */}
      {/* <AdSlot /> */}

      {/* RADAR, INSIGHTS AND AI COMPASS */}
      {categoryGroups.map((group) => {
        const categoryPosts = posts
          .filter((post) =>
            group.categories.includes(normalizeCategory(post.category))
          )
          .slice(0, 3);

        if (categoryPosts.length === 0) return null;

        return (
          <section
            key={group.title}
            className="border-t border-gray-100 bg-[#F7FAFC] py-12 md:py-16"
          >
            <div className="mx-auto max-w-7xl px-5">
              <div
                className="mb-3 h-1 w-14 rounded-full"
                style={{ backgroundColor: group.color }}
              />

              <SectionHeading
                eyebrow={group.subtitle}
                title={group.title}
                description={group.description}
                color={group.color}
              />

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryPosts.map((post) => (
                  <NewsCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* NEWSLETTER PROMOTION */}
      <section className="px-5 pb-14 md:pb-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#172A3A] px-6 py-12 text-center sm:px-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#75C8F0]">
            TheTechGossip Newsletter
          </p>

          <h2 className="text-2xl font-extrabold text-white md:text-4xl">
            Stay Ahead of What's Next
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Keep up with the latest developments in artificial intelligence,
            technology, digital marketing and business.
          </p>

          <Link
            href="/news"
            className="mt-7 inline-flex rounded-lg bg-[#087BC1] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#07558B]"
          >
            Explore Latest News →
          </Link>
        </div>
      </section>
    </>
  );
}
