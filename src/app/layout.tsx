import type { Metadata } from "next";
import { Lexend_Deca, Space_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

// Site typeface: Lexend Deca (the same family used on the Muve Futures site). Free, open licence.
const lexend = Lexend_Deca({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Logo only: Space Grotesk, matching the approved 265Studios logo files.
const logoFont = Space_Grotesk({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const description =
  "265Studios is a Cape Town product studio building custom apps, websites and AI-powered software for ambitious businesses. Launching 1 January 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}: ${site.tagline}`,
  description,
  openGraph: {
    title: `${site.name}: Coming soon`,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${site.name}: Coming soon`, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lexend.variable} ${logoFont.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
