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

export const metadata: Metadata = {
  title: "Harrier Transport — Crafting the Future of Canadian Transport",
  description:
    "Harrier Transport is a Canadian freight and logistics company delivering reliable, coast-to-coast transport solutions with operational excellence.",
  applicationName: "Harrier Transport",
  metadataBase: new URL("https://harriertransport.ca"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "Harrier Transport — Crafting the Future of Canadian Transport",
    description:
      "Canadian freight and logistics delivering reliable, coast-to-coast transport solutions.",
    type: "website",
    locale: "en_CA",
    siteName: "Harrier Transport",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Harrier Transport",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harrier Transport — Crafting the Future of Canadian Transport",
    description:
      "Canadian freight and logistics delivering reliable, coast-to-coast transport solutions.",
    images: ["/og-image.png"],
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
