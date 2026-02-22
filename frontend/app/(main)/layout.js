import "../globals.css";
import Navbar from "@/components/Sections/Navbar/Navbar";
import Footer from "@/components/Sections/footer/Footer";
import Providers from "../provider";
import { Toaster } from "react-hot-toast";

export const metadata = {
  authors: [{ name: "Top AI Tools Hub Team" }],
  publisher: "Top AI Tools Hub",
  keywords: [
    "AI tools",
    "best AI apps",
    "artificial intelligence software",
    "AI directory",
    "machine learning tools",
    "productivity AI",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // 4. X-Robots-Tag (Handled via headers in next.config.js usually,
  // but standard robots metadata covers most needs)

  // 5. Canonical (Base URL)
  alternates: {
    canonical: "https://www.topaitoolshub.com/",
  },

  metadataBase: new URL("https://www.topaitoolshub.com/"),
  title: {
    default: "Top AI Tools Hub - Discover the Best AI Tools",
    template: "%s | Top AI Tools Hub",
  },
  description:
    "Find and explore the best AI tools for your needs. Comprehensive directory of artificial intelligence software and applications.",
  openGraph: {
    title: "Top AI Tools Hub",
    description:
      "Find and explore the best AI tools for your needs. Comprehensive directory of artificial intelligence software and applications.",
    url: "https://www.topaitoolshub.com/",
    siteName: "Top AI Tools Hub",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Top AI Tools Hub Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Top AI Tools Hub",
    description: "The ultimate directory for the best AI tools.",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({ children }) {
  return (
    <div className="bg-[#0A0E1A]">
      <Providers>
        <Navbar />
        {children}
        <Toaster position="top-right" reverseOrder={false} />
        <Footer />
      </Providers>
    </div>
  );
}
