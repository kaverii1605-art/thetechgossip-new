"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getImageUrl } from "@/lib/imageUrl";

type Post = {
  id: number;
  heading: string;
  subHeading?: string | null;
  category: string;
  image?: string | null;
  content?: string | null;
  slug: string;
  createdAt: string;
  author?: string | null;
};

function categoryName(value: string) {
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function dateLabel(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function excerpt(post: Post, max = 150) {
  const value = (post.subHeading || post.content || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  return value.length > max ? `${value.slice(0, max).trim()}…` : value;
}

function SectionTitle({ title, subtitle, href = "/news", compact = false }: { title: string; subtitle?: string; href?: string; compact?: boolean }) {
  return (
    <div className={`mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 ${compact ? "pb-3" : "pb-4"}`}>
      <div>
        <h2 className={`${compact ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"} font-extrabold tracking-tight text-[#14243A]`}>{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-500 md:text-base">{subtitle}</p>}
        <span className="mt-3 block h-[4px] w-20 bg-[#087BC1]" />
      </div>
      <Link href={href} className="inline-flex items-center gap-3 bg-[#07558B] px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-[#087BC1]">
        View All <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function ImageFrame({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#E5F3FC] ${className}`}>
      {post.image ? (
        <img src={getImageUrl(post.image)} alt={post.heading} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E5F3FC] to-[#D5E8F5] text-3xl font-black text-[#087BC1]">TG</div>
      )}
    </div>
  );
}

function ArticleCard({ post, horizontal = false }: { post: Post; horizontal?: boolean }) {
  return (
    <article className={`group min-w-0 ${horizontal ? "grid grid-cols-[112px_minmax(0,1fr)] gap-4" : ""}`}>
      <Link href={`/news/${post.slug}`} className="block overflow-hidden">
        <ImageFrame post={post} className={horizontal ? "aspect-square" : "aspect-[16/10]"} />
      </Link>
      <div className={horizontal ? "min-w-0 py-1" : "pt-4"}>
        <Link href={`/news?category=${encodeURIComponent(post.category)}`} className="text-[11px] font-extrabold uppercase tracking-wider text-[#087BC1] hover:text-[#07558B]">{categoryName(post.category)}</Link>
        <Link href={`/news/${post.slug}`} className="block">
          <h3 className="mt-2 line-clamp-3 text-base font-extrabold leading-snug text-[#14243A] transition-colors group-hover:text-[#087BC1] md:text-lg">{post.heading}</h3>
        </Link>
        {!horizontal && <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{excerpt(post, 120)}</p>}
        <p className="mt-3 text-xs font-medium text-slate-400">{post.author ? `By ${post.author}  ·  ` : ""}{dateLabel(post.createdAt)}</p>
      </div>
    </article>
  );
}

function ResourceSidebar() {
  const resources = [
    { title: "Explore Our Resources", description: "Guides, reports, whitepapers and business resources.", image: "/AI-driven_efficiency_and_security_with_Intel_Core_Ultra_processors/Images/hero.png" },
    { title: "Business & Technology Guides", description: "Explore practical insights for technology leaders.", image: "/Automated%20Finance/Images/asset-preview.png" },
  ];
  return (
    <aside className="min-w-0 border-l border-slate-200 pl-0 lg:pl-8">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div><h2 className="text-2xl font-extrabold text-[#14243A]">Resources</h2><p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Executive Intelligence</p></div>
        <Link href="/resources" className="bg-[#07558B] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#087BC1]">VIEW ALL</Link>
      </div>
      <div className="space-y-6">
        {resources.map((resource) => (
          <Link href="/resources" key={resource.title} className="group block">
            <div className="aspect-[16/8] overflow-hidden border border-slate-200 bg-[#E5F3FC]">
              <img src={resource.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <h3 className="mt-3 text-base font-extrabold leading-snug text-[#14243A] group-hover:text-[#087BC1]">{resource.title}</h3>
            <p className="mt-1 text-sm leading-5 text-slate-500">{resource.description}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default function EditorialHomepage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/posts", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load news articles");
        return response.json();
      })
      .then((data: Post[]) => { if (active) setPosts(Array.isArray(data) ? data : []); })
      .catch((error) => console.error("Homepage articles:", error))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const groups = useMemo(() => {
    const findGroup = (terms: string[]) => posts.filter((post) => terms.some((term) => `${post.category} ${post.heading}`.toLowerCase().includes(term)));
    const press = findGroup(["press-release", "press release"]);
    const interviews = findGroup(["interview"]);
    const blog = findGroup(["blog"]);
    const insight = findGroup(["insight", "analysis", "trend", "technology"]);
    return {
      latest: posts.slice(0, 6),
      articles: posts.slice(3, 6).length ? posts.slice(3, 6) : posts.slice(0, 3),
      daily: insight.length ? insight.slice(0, 4) : posts.slice(0, 4),
      blogs: blog.slice(0, 3),
      press: press.slice(0, 3),
      interviews: interviews.slice(0, 3),
    };
  }, [posts]);

  const featured = posts[0];

  return (
    <main className="min-h-screen bg-[#F7F9FB] text-[#14243A]">
      <div className="mx-auto max-w-[1740px] px-5 py-8 md:px-8 md:py-12">
        {loading ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.95fr)]"><div className="h-[460px] animate-pulse bg-slate-200"/><div className="h-[460px] animate-pulse bg-slate-200"/></div>
        ) : featured ? (
          <section className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.95fr)]">
            <div className="min-w-0">
              <article className="group grid min-w-0 overflow-hidden border border-slate-200 bg-white shadow-sm md:grid-cols-2">
                <Link href={`/news/${featured.slug}`} className="block min-h-[270px] md:min-h-[430px]"><ImageFrame post={featured} className="h-full min-h-[270px] md:min-h-[430px]" /></Link>
                <div className="flex min-w-0 flex-col justify-center p-6 md:p-9 lg:p-11">
                  <Link href={`/news?category=${encodeURIComponent(featured.category)}`} className="mb-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#087BC1]"><span className="grid h-9 w-9 place-items-center bg-[#E5F3FC]">▤</span>{categoryName(featured.category)}</Link>
                  <Link href={`/news/${featured.slug}`}><h1 className="text-3xl font-black leading-[1.12] tracking-tight text-[#14243A] transition-colors group-hover:text-[#087BC1] md:text-4xl">{featured.heading}</h1></Link>
                  <p className="mt-5 line-clamp-3 text-base leading-7 text-slate-600">{excerpt(featured, 190)}</p>
                  <p className="mt-8 text-sm text-slate-500">By {featured.author || "Admin"} <span className="mx-2 text-slate-300">|</span> {dateLabel(featured.createdAt)}</p>
                  <Link href={`/news/${featured.slug}`} className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#07558B] hover:text-[#087BC1]">Read Full Story <span>→</span></Link>
                </div>
              </article>
              <div className="mt-16">
                <SectionTitle title="More Latest News" subtitle="The latest updates from across technology and business" />
                <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">{groups.latest.slice(0, 3).map((post) => <ArticleCard key={post.id} post={post} />)}</div>
              </div>
            </div>
            <ResourceSidebar />
          </section>
        ) : (
          <div className="border border-slate-200 bg-white px-6 py-16 text-center"><h1 className="text-2xl font-bold">Welcome to TheTechGossip</h1><p className="mt-2 text-slate-500">The latest stories will appear here when published.</p></div>
        )}

        {!loading && posts.length > 0 && <>
          <section className="mt-20">
            <SectionTitle title="Articles" subtitle="Explainers, trends, stats & takeaways" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(250px,0.95fr)]">
              <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{groups.articles.map((post) => <ArticleCard key={`article-${post.id}`} post={post} />)}</div>
              <aside className="border-l border-slate-200 pl-0 lg:pl-7"><h3 className="border-b border-slate-200 pb-4 text-2xl font-extrabold">More Articles</h3><div className="mt-5 space-y-5">{(posts.slice(6, 10).length ? posts.slice(6, 10) : posts.slice(0, 3)).map((post) => <ArticleCard key={`more-${post.id}`} post={post} horizontal />)}</div></aside>
            </div>
          </section>

          <section className="mt-20">
            <SectionTitle title="Latest Tech Insights & Trends" subtitle="Deep dives, tutorials & expert opinions" />
            <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.8fr)]">
              <div className="min-w-0 border-r border-slate-200 pr-0 lg:pr-8"><h3 className="mb-5 border-b border-slate-200 pb-4 text-2xl font-extrabold">Daily Insights</h3><div className="space-y-5">{groups.daily.map((post) => <ArticleCard key={`daily-${post.id}`} post={post} horizontal />)}</div></div>
              {groups.blogs.length > 0 && <div className="min-w-0"><div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"><div><span className="bg-[#07558B] px-4 py-3 text-xl font-extrabold text-white">Latest Blogs</span><span className="ml-4 text-sm text-slate-500">Exploring tech, trends, and stories</span></div><Link href="/news" className="text-xs font-extrabold text-[#07558B]">VIEW ALL →</Link></div><div className="grid gap-6 xl:grid-cols-2">{groups.blogs.map((post) => <ArticleCard key={`blog-${post.id}`} post={post} horizontal />)}</div></div>}
            </div>
          </section>

          {groups.press.length > 0 && <section className="mt-20">
            <SectionTitle title="Press Releases" subtitle="Official statements & corporate news" href="/news?category=press-release" />
            <div className="divide-y divide-slate-200">{groups.press.map((post) => <article key={`press-${post.id}`} className="grid gap-6 py-7 md:grid-cols-[300px_minmax(0,1fr)]"><Link href={`/news/${post.slug}`} className="block"><ImageFrame post={post} className="aspect-[16/9] border border-slate-200" /></Link><div className="py-1"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{dateLabel(post.createdAt)} <span className="mx-2">•</span> By <span className="text-[#087BC1]">{post.author || "Admin"}</span></p><Link href={`/news/${post.slug}`}><h3 className="mt-3 text-2xl font-extrabold leading-tight text-[#087BC1] hover:text-[#07558B]">{post.heading}</h3></Link><p className="mt-3 text-base leading-7 text-slate-600">{excerpt(post, 220)}</p><Link href={`/news/${post.slug}`} className="mt-6 inline-flex text-sm font-extrabold uppercase tracking-wide text-[#07558B]">Read Full Release <span className="ml-3">→</span></Link></div></article>)}</div>
          </section>}

          {groups.interviews.length > 0 && <section className="mt-20 mb-10">
            <SectionTitle title="Interviews" subtitle="Voices & views from industry leaders" href="/category/customer-experience" />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{groups.interviews.map((post) => <ArticleCard key={`interview-${post.id}`} post={post} horizontal />)}</div>
          </section>}
        </>}
      </div>
    </main>
  );
}
