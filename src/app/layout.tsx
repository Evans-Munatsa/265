import type { Metadata } from "next";
import { JetBrains_Mono, Lexend_Deca, Space_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import { GridOverlay } from "@/components/GridOverlay";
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

// Technical labels (section numbers, specs, timestamps): JetBrains Mono, open licence.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "265Studios designs, builds and looks after custom websites, web platforms, mobile apps and AI tools for organisations of every size. Based in Cape Town, working worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description,
  openGraph: { title: `${site.name}: ${site.tagline}`, description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lexend.variable} ${logoFont.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div aria-hidden className="scroll-progress" />
        {children}
        <GridOverlay />
      </body>
    </html>
  );
}
