"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X, ChevronDown } from "lucide-react";

const menuGroups = [
  { title: "TheTechGossip Radar", links: [{ label: "Commerce & Sales", href: "/category/commerce-sales" }, { label: "Content & Experience", href: "/category/content-experience" }, { label: "SEO", href: "/category/seo" }, { label: "Data Management", href: "/category/data-management" }] },
  { title: "TheTechGossip Insights", links: [{ label: "Advertising & Promotion", href: "/category/marketing" }, { label: "Customer Experience", href: "/category/customer-experience" }, { label: "Social & Relationships", href: "/category/social-realtionship" }, { label: "Banking & Finance", href: "/category/banking" }] },
  { title: "AI Compass", links: [{ label: "AI", href: "/category/ai" }, { label: "Machine Learning", href: "/category/machine-learning" }, { label: "Technology", href: "/category/technology" }, { label: "Automation", href: "/category/automation" }] },
];

const links = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Articles", href: "/news" },
  { label: "Blogs", href: "/news?category=blogs" },
  { label: "Resources", href: "/resources" },
  { label: "Interviews", href: "/category/customer-experience" },
  { label: "Press Release", href: "/news?category=press-release" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-[88px] max-w-[1780px] items-center gap-5 px-4 md:px-7">
        <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="shrink-0 p-1 text-[#14243A] transition hover:text-[#087BC1]"><Menu size={32} strokeWidth={1.8} /></button>
        <Link href="/" className="shrink-0" aria-label="TheTechGossip home"><Image src="/images/thetechgossip-logo.png" alt="TheTechGossip" width={420} height={110} priority className="h-auto w-[190px] md:w-[270px]" /></Link>
        <nav className="ml-auto hidden min-w-0 items-center justify-end gap-4 xl:flex 2xl:gap-6">
          {links.map((item) => <Link key={item.label} href={item.href} className={`whitespace-nowrap text-[15px] font-bold transition-colors hover:text-[#087BC1] ${pathname === item.href ? "text-[#087BC1]" : "text-[#354052]"}`}>{item.label}</Link>)}
        </nav>
        <Link href="/news" aria-label="Search articles" className="ml-auto shrink-0 p-2 text-[#354052] transition hover:text-[#087BC1] xl:ml-5"><Search size={27} strokeWidth={1.8} /></Link>
      </div>

      {drawerOpen && <div className="fixed inset-0 z-[80] bg-[#14243A]/45" onClick={() => setDrawerOpen(false)}>
        <aside className="h-full w-[min(420px,88vw)] overflow-y-auto bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
          <div className="mb-8 flex items-center justify-between"><Image src="/images/thetechgossip-logo.png" alt="TheTechGossip" width={260} height={70} className="h-auto w-[210px]"/><button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="p-2 text-[#14243A]"><X size={26}/></button></div>
          <div className="space-y-1 border-b border-slate-200 pb-5">{links.map((item) => <Link key={item.label} href={item.href} onClick={() => setDrawerOpen(false)} className="block rounded-md px-3 py-3 font-semibold text-[#354052] hover:bg-[#E5F3FC] hover:text-[#07558B]">{item.label}</Link>)}</div>
          <div className="mt-6 space-y-3">{menuGroups.map((group) => <div key={group.title} className="border-b border-slate-200 pb-3"><button onClick={() => setExpanded(expanded === group.title ? null : group.title)} className="flex w-full items-center justify-between px-3 py-3 text-left font-extrabold text-[#14243A]">{group.title}<ChevronDown className={`transition-transform ${expanded === group.title ? "rotate-180" : ""}`} size={18}/></button>{expanded === group.title && <div className="space-y-1 pl-3">{group.links.map((item) => <Link key={item.href} href={item.href} onClick={() => setDrawerOpen(false)} className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-[#E5F3FC] hover:text-[#087BC1]">{item.label}</Link>)}</div>}</div>)}</div>
        </aside>
      </div>}
    </header>
  );
}
