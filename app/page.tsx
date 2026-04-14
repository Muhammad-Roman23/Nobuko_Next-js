import type { Metadata } from 'next';
import {Navbar} from "./components/navbar";
import{RecommendedCars} from "./components/RecommendedCars";
import {FeaturedCarsSlider} from "./components/FeaturedCarsSlider";
import {SearchByMaker} from "./components/SearchByMaker";
import {Advantages} from "./components/Advantages";
import {Testimonials} from "./components/Testimonials";
import {AuctionCars} from "./components/AuctionCars";
import {Footer} from "./components/Footer";
import { Herosection } from './components/herosection';


export const metadata: Metadata = {
  title: "Nobuko Japan | High Quality Japanese Used Cars & Auction Cars",
  description: "Import high-quality Japanese used cars, auction cars, and JDM vehicles from Nobuko Japan. Specializing in MPV, Sedan, SUV, and German cars for UK, Cyprus, Ireland & Pakistan.",
  keywords: ["Japanese used cars", "JDM import", "Auction cars Japan", "Toyota", "Nissan", "Honda", "Used cars for export", "Nobuko Japan"],
  authors: [{ name: "Nobuko Japan" }],
  openGraph: {
    title: "Nobuko Japan - Premium Japanese Used & Auction Cars",
    description: "Leading Japanese used car exporter. Best deals on Toyota, Nissan, Honda, Audi, BMW and more. Shipping to UK, Cyprus, Ireland & Pakistan.",
    url: "https://nobukojapan.com",
    siteName: "Nobuko Japan",
    images: [
      {
        url: "https://nobukojapan.com/og-image.jpg", // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "Nobuko Japan - Japanese Used Cars",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobuko Japan | Japanese Used Cars Exporter",
    description: "High quality Japanese used cars and auction cars for export.",
    images: ["https://nobukojapan.com/og-image.jpg"],
  },
  alternates: {
    canonical: "https://nobukojapan.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <Herosection />
      <RecommendedCars />
      <FeaturedCarsSlider />
      <SearchByMaker />
      <Advantages />
      <Testimonials />
      <AuctionCars />
      <Footer />
    </>
  );
}