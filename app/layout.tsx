import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://globalnest.com"),
  title: {
    default: "GlobalNest — Trust Infrastructure for Global Property Ownership",
    template: "%s | GlobalNest",
  },
  description:
    "GlobalNest helps anyone confidently discover, verify, buy, and own property anywhere in the world. Start with GlobalNest Verify.",
  openGraph: {
    title: "GlobalNest — Trust Infrastructure for Global Property Ownership",
    description:
      "Discover, verify, buy, and own property anywhere in the world — with confidence.",
    url: "https://globalnest.com",
    siteName: "GlobalNest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlobalNest — Trust Infrastructure for Global Property Ownership",
    description:
      "Discover, verify, buy, and own property anywhere in the world — with confidence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
