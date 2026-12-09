import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/footer";

export const metadata = {
  title: "TheTechGossip | Technology, Marketing & Business News",
  description: "The latest technology, marketing, AI and business news, insights and interviews.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#14243A] antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
