import type { Metadata } from "next";
import { Montserrat, Notable } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Toaster from "@/components/ui/Toaster";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

const notable = Notable({
  variable: "--font-notable",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: true,
});

const shareImage = {
  url: "/harrier-transport-share.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Harrier Transport logo",
};

export const metadata: Metadata = {
  title: "Harrier Transport — Crafting the Future of Canadian Transport",
  description:
    "Harrier Transport is a Canadian freight and logistics company delivering reliable, coast-to-coast transport solutions with operational excellence.",
  applicationName: "Harrier Transport",
  metadataBase: new URL("https://harriertransport.ca"),
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Harrier Transport — Crafting the Future of Canadian Transport",
    description:
      "Canadian freight and logistics delivering reliable, coast-to-coast transport solutions.",
    type: "website",
    locale: "en_CA",
    siteName: "Harrier Transport",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harrier Transport — Crafting the Future of Canadian Transport",
    description:
      "Canadian freight and logistics delivering reliable, coast-to-coast transport solutions.",
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${notable.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <SmoothScroll>
          <Navbar />
          {children}
          <Toaster />
        </SmoothScroll>
      </body>
    </html>
  );
}
