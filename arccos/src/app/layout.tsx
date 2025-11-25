import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arccos Membership | Smarter Golf Starts Here",
  description:
    "Rebuilt from the Strava Subscribe experience, the new Arccos site showcases memberships, hardware, and analytics powered by 775M+ tracked shots.",
  metadataBase: new URL("https://activate.arccsogolf.com"),
  openGraph: {
    title: "Arccos Membership",
    description:
      "Compare plans, unlock strokes gained analytics, and add Smart Sensors or Link Pro hardware.",
    url: "https://activate.arccsogolf.com",
    siteName: "Arccos",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 675,
        alt: "Arccos Membership Hero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@arccosgolf",
    title: "Arccos Membership",
    description: "Play smarter with the Official Game Tracker of the PGA TOUR.",
    images: ["/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
