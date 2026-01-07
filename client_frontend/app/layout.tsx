import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopHeader from "@/components/TopHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emily's Banquet Hall - Cheap Wedding Venues | Events & Party Los Angeles, CA",
  description:
    "Emily's Banquet Hall cheap wedding venue, corporate event space. We offer birthday, children's, celebrity small party planning near Los Angeles, CA. Indoor wedding venues and reception options available.",

  keywords: [
    "Emily's Banquet Hall Los Angeles",
    "cheap wedding venues Los Angeles",
    "banquet halls Los Angeles",
    "party hall Los Angeles",
    "wedding venues Los Angeles",
    "corporate event space Los Angeles",
    "birthday party venues Los Angeles",
    "indoor wedding venues near me",
    "armenian banquet halls Los Angeles",
    "venues near me in Los Angeles",
    "hall rentals near me",
    "event planner Los Angeles",
    "celebrity wedding planner Los Angeles",
    "children's party planner Los Angeles",
    "sweet 16 birthday Los Angeles",
  ],

  authors: [{ name: "Emily's Banquet Hall", url: "http://www.emilysbanquetla.com/" }],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "http://www.emilysbanquetla.com/",
  },

  other: {
    rating: "safe for kids",
    "revisit-after": "daily",
    distribution: "global",
    "allow-search": "yes",
    language: "en-US",
    "google-site-verification": "njWvhQGCMuLiS9fTgIyibGJeajyCKexxC5gP_HAsMCU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TopHeader />
        <Header />
        {children}
        <Footer />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=UA-161942437-2"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'UA-161942437-2');
            `,
          }}
        />
      </body>
    </html>
  );
}
