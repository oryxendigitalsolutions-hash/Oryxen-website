import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Alex_Brush, Caveat } from "next/font/google";
import { MotionProvider } from "@/design-system";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const alexBrush = Alex_Brush({
  weight: "400",
  variable: "--font-signature",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oryxen Studios — Turning Ideas Into Digital Reality",
  description:
    "Oryxen Studios creates websites, mobile applications, SaaS products, customized CRM dashboards, AI automation systems, and creative digital solutions for businesses.",
  keywords: [
    "web development",
    "app development",
    "SaaS",
    "CRM",
    "AI automation",
    "digital solutions",
    "Oryxen Studios",
  ],
  openGraph: {
    title: "Oryxen Studios — Turning Ideas Into Digital Reality",
    description:
      "Innovation. Technology. Growth. We build modern websites, apps, SaaS products, and AI-powered systems.",
    type: "website",
    siteName: "Oryxen Studios",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${alexBrush.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <MotionProvider>
          <SmoothScroll />
          <Cursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
