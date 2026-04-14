import type { Metadata } from 'next';
import {Navbar} from "../components/navbar";
import {AboutHero} from "../components/abouthero";

export const metadata: Metadata = {
  title: "About Us | Nobuko Japan - Japanese Used Car Exporter",
  description: "Learn about Nobuko Japan, a leading Japanese used car supplier specializing in high-quality JDM imports, auction cars, and premium vehicles. Trusted exporter to UK, Cyprus, Ireland, and Pakistan.",
  keywords: ["About Nobuko Japan", "Japanese used car exporter", "JDM cars", "Auction cars Japan", "Used cars import", "Nobuko Japan story"],
  
  authors: [{ name: "Nobuko Japan" }],
  
  openGraph: {
    title: "About Nobuko Japan | Premium Japanese Used Cars",
    description: "Discover our story, expertise, and commitment to providing high-quality Japanese used cars and auction vehicles to customers worldwide.",
    url: "https://nobukojapan.com/about",
    siteName: "Nobuko Japan",
    images: [
      {
        url: "https://nobukojapan.com/og-about.jpg", // Recommended: Create a specific OG image for About page
        width: 1200,
        height: 630,
        alt: "About Nobuko Japan - Japanese Used Cars Exporter",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Nobuko Japan",
    description: "Learn more about Nobuko Japan - Your trusted partner for premium Japanese used and auction cars.",
    images: ["https://nobukojapan.com/og-about.jpg"],
  },

  alternates: {
    canonical: "https://nobukojapan.com/about",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function About() {
  return (
    <>
      <Navbar />
      <AboutHero />

    </>
  );
}