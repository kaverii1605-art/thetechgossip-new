
"use client";

import { useEffect, useState } from "react";

import HeroMain from "./HeroMain";
import HeroSideCard from "./HeroSideCard";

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

export default function Hero() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Failed to load posts");
        }

        const data: Post[] = await response.json();

        setPosts(data);
      } catch (error) {
        console.error("Hero news loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  // Loading skeleton
  if (loading) {
    return (
      <section className="w-full bg-[#F7F8FA] py-8">
        <div className="mx-auto max-w-[1400px] px-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="h-[560px] animate-pulse rounded-2xl bg-gray-200 lg:col-span-7" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="h-[267px] animate-pulse rounded-2xl bg-gray-200" />
              <div className="h-[267px] animate-pulse rounded-2xl bg-gray-200" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // No news available
  if (posts.length === 0) {
    return (
      <section className="w-full bg-[#F7F8FA] py-8">
        <div className="mx-auto max-w-[1400px] px-5">
          <p className="text-gray-500">No news available.</p>
        </div>
      </section>
    );
  }

  // Latest three published posts
  const mainPost = posts[0];
  const sidePost1 = posts[1];
  const sidePost2 = posts[2];

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-5">

       

        {/* Featured News Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">

          {/* Main Featured Story */}
          <div className="min-w-0 lg:col-span-7">
            <HeroMain
              image={mainPost.image}
              title={mainPost.heading}
              category={mainPost.category}
              date={mainPost.createdAt}
              slug={mainPost.slug}
            />
          </div>

          {/* Supporting Stories */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2">

            {sidePost1 && (
              <div className="min-h-[230px] lg:min-h-0">
                <HeroSideCard
                  image={sidePost1.image}
                  title={sidePost1.heading}
                  category={sidePost1.category}
                  slug={sidePost1.slug}
                  date={sidePost1.createdAt}
                />
              </div>
            )}

            {sidePost2 && (
              <div className="min-h-[230px] lg:min-h-0">
                <HeroSideCard
                  image={sidePost2.image}
                  title={sidePost2.heading}
                  category={sidePost2.category}
                  slug={sidePost2.slug}
                  date={sidePost2.createdAt}
                />
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
