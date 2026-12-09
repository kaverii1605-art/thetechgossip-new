
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin");
  }

  const [totalPosts, publishedPosts, draftPosts, recentPosts] =
    await Promise.all([
      prisma.post.count(),
      prisma.post.count({ where: { published: true } }),
      prisma.post.count({ where: { published: false } }),
      prisma.post.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          heading: true,
          category: true,
          published: true,
          createdAt: true,
        },
      }),
    ]);

  const navigation = [
    { href: "/admin/dashboard", icon: "▣", label: "Dashboard" },
    { href: "/admin/news", icon: "📰", label: "News" },
    { href: "/admin/add-news", icon: "＋", label: "Add News" },
    { href: "/admin/admins", icon: "👤", label: "Admins" },
    { href: "/admin/settings", icon: "⚙", label: "Settings" },
  ];

  const stats = [
    {
      label: "Total News",
      value: totalPosts,
      icon: "📰",
      iconStyle: "bg-[#e6f7f7] text-[#087BC1]",
    },
    {
      label: "Published",
      value: publishedPosts,
      icon: "✓",
      iconStyle: "bg-green-50 text-green-600",
    },
    {
      label: "Drafts",
      value: draftPosts,
      icon: "✎",
      iconStyle: "bg-yellow-50 text-yellow-600",
    },
    {
      label: "Website",
      value: "Online",
      icon: "●",
      iconStyle: "bg-green-50 text-green-600",
      online: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      {/* TOP BAR */}
      <header className="sticky top-0 z-30 min-h-[64px] bg-[#1f2933] text-white flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 shrink-0 rounded-full bg-[#087BC1] flex items-center justify-center font-bold">
            T
          </div>

          <span className="font-semibold text-base sm:text-lg truncate">
            TheTechGossip Admin
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden sm:block text-sm text-gray-300">
            Welcome, Admin
          </span>

          <form action="/api/admin/logout" method="POST">
            <button
              type="submit"
              className="text-sm text-gray-200 hover:text-white transition"
            >
              Logout
            </button>
          </form>
        </div>
      </header>

      <div className="md:flex min-h-[calc(100vh-64px)]">
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden md:block w-[220px] lg:w-[240px] shrink-0 bg-[#20282f] text-white">
          <div className="px-5 py-5 border-b border-gray-700">
            <div className="text-xs uppercase tracking-wider text-gray-400">
              Administration
            </div>
            <div className="mt-1 font-semibold">Dashboard</div>
          </div>

          <nav className="py-3">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-5 py-3 transition ${
                  index === 0
                    ? "bg-[#087BC1] text-white"
                    : "text-gray-300 hover:bg-[#2c3740] hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* MOBILE NAVIGATION */}
        <nav className="md:hidden bg-[#20282f] text-white px-3 py-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-md text-sm transition ${
                  index === 0
                    ? "bg-[#087BC1] text-white"
                    : "text-gray-300 hover:bg-[#2c3740]"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {/* PAGE TITLE */}
          <div className="mb-6 sm:mb-7">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#17212b]">
              Dashboard
            </h1>
            <p className="mt-1 text-sm sm:text-base text-gray-500">
              Manage your TheTechGossip website.
            </p>
          </div>

          {/* STAT CARDS */}
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-7">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p
                      className={`mt-2 font-bold ${
                        stat.online
                          ? "text-lg text-green-600"
                          : "text-3xl text-[#17212b]"
                      }`}
                    >
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-xl ${stat.iconStyle}`}
                  >
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* LOWER SECTION */}
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-5 sm:gap-6">
            {/* RECENT NEWS */}
            <section className="min-w-0 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#17212b]">
                    Recently Added News
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Your latest articles
                  </p>
                </div>

                <Link
                  href="/admin/news"
                  className="text-sm font-semibold text-[#087BC1] hover:text-[#0B1235]"
                >
                  View all →
                </Link>
              </div>

              <div>
                {recentPosts.length === 0 ? (
                  <div className="p-6 text-gray-500">
                    No news has been added yet.
                  </div>
                ) : (
                  recentPosts.map((post) => (
                    <div
                      key={post.id}
                      className="px-4 sm:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <h3 className="font-medium text-[#17212b] break-words">
                          {post.heading}
                        </h3>

                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-xs text-gray-500">
                          <span>{post.category}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>
                            {new Date(post.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`self-start sm:self-center shrink-0 px-2.5 py-1 rounded-full text-xs font-medium ${
                          post.published
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* QUICK ACTIONS */}
            <section className="min-w-0 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-[#17212b]">
                  Quick Actions
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Common admin tasks
                </p>
              </div>

              <div className="p-4 sm:p-6 space-y-3">
                <Link
                  href="/admin/add-news"
                  className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-lg bg-[#087BC1] text-white font-semibold hover:bg-[#07558B] transition"
                >
                  <span>+ Add New Article</span>
                  <span>→</span>
                </Link>

                <Link
                  href="/admin/news"
                  className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-lg border border-gray-200 text-[#17212b] font-medium hover:bg-gray-50 transition"
                >
                  <span>Manage News</span>
                  <span>→</span>
                </Link>

                <Link
                  href="/"
                  target="_blank"
                  className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-lg border border-gray-200 text-[#17212b] font-medium hover:bg-gray-50 transition"
                >
                  <span>View Website</span>
                  <span>↗</span>
                </Link>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
