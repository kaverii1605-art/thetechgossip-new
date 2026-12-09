import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-[#DCEAF3] bg-[#F0F6FA]">
      <div className="mx-auto grid max-w-[1740px] gap-10 px-5 py-14 md:grid-cols-[1.15fr_1fr_0.9fr] md:px-8 md:py-16">
        <div className="min-w-0">
          <Link href="/"><Image src="/images/thetechgossip-logo.png" alt="TheTechGossip" width={420} height={110} className="h-auto w-[260px]" /></Link>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600">A digital publication covering the latest developments at the intersection of marketing, technology and business. Explore industry news, expert insights, interviews and more.</p>
          <div className="mt-7 flex gap-3">
            {[{ label: "LinkedIn", href: "https://www.linkedin.com/company/koinet-media/", Icon: FaLinkedinIn }, { label: "Facebook", href: "https://www.facebook.com/koiNetMediaITES", Icon: FaFacebookF }, { label: "Instagram", href: "https://www.instagram.com/koinetmedia/", Icon: FaInstagram }, { label: "X", href: "https://x.com/MediaKoinet", Icon: FaTwitter }].map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-[#087BC1] text-white shadow-sm transition hover:-translate-y-1 hover:bg-[#07558B]"><Icon /></a>)}
          </div>
        </div>
        <div className="border-l-0 border-slate-300 md:border-l md:pl-10">
          <h2 className="text-2xl font-extrabold text-[#14243A]">Our Other Publications</h2>
          <p className="mt-3 max-w-sm leading-7 text-slate-600">Explore our network of industry-focused publications and platforms.</p>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 text-sm font-semibold text-slate-700">
            <a href="https://b2btechbyte.com" target="_blank" rel="noreferrer" className="hover:text-[#087BC1]">B2B Tech Byte</a>
            <a href="https://thetechgossip.com" target="_blank" rel="noreferrer" className="hover:text-[#087BC1]">TheTechGossip</a>
          </div>
        </div>
        <div className="border-l-0 border-slate-300 md:border-l md:pl-10">
          <h2 className="text-3xl font-extrabold text-[#14243A]">Company</h2><span className="mt-4 block h-1 w-24 bg-[#087BC1]"/>
          <div className="mt-7 flex flex-col gap-5 text-base font-semibold text-slate-600"><Link href="/contact" className="hover:text-[#087BC1]">Contact Us</Link><Link href="/resources" className="hover:text-[#087BC1]">Resources</Link><Link href="/contact" className="hover:text-[#087BC1]">Advertise With Us</Link></div>
        </div>
      </div>
      <div className="border-t border-[#C9DDEB]">
        <div className="mx-auto flex max-w-[1740px] flex-col justify-between gap-4 px-5 py-5 text-xs font-medium text-slate-500 md:flex-row md:items-center md:px-8">
          <div className="flex flex-wrap gap-x-6 gap-y-2"><Link href="/contact" className="hover:text-[#087BC1]">Terms of Use</Link><Link href="/contact" className="hover:text-[#087BC1]">Privacy Policy</Link><Link href="/contact" className="hover:text-[#087BC1]">Copyright Policy</Link><Link href="/contact" className="hover:text-[#087BC1]">Cookie Policy</Link><Link href="/contact" className="hover:text-[#087BC1]">Unsubscribe</Link></div>
          <p>© {new Date().getFullYear()} TheTechGossip. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
