import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Cat from "@/components/Cat";
import Footer from "@/components/Footer";
import FloatingAdinkra from "@/components/FloatingAdinkra";
import ProgressBar from "@/components/ProgressBar";
import SplashScreen from "@/components/SplashScreen";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const description =
  "Writer, designer, builder. Welcome to my digital living room.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.heyarinze.com"),
  title: "Arinze Obiezue",
  description,
  openGraph: {
    title: "Arinze Obiezue",
    description,
    url: "/",
    siteName: "Arinze Obiezue",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arinze Obiezue",
    description,
    creator: "@heyarinze",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0eee6" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1b18" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexMono.variable} ${playfairDisplay.variable} ${caveat.variable} antialiased font-mono`}
      >
        <SplashScreen />
        <ProgressBar />
        <FloatingAdinkra />
        <Navigation />
        <main className="relative z-10 md:pl-12 xl:pl-0">{children}</main>
        <Footer />
        <Cat />
      </body>
    </html>
  );
}
