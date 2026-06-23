import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkipBanner from "@/components/SkipBanner";
import Care from "@/components/Care";
import Monitoring from "@/components/Monitoring";
import Doctor from "@/components/Doctor";
import Inside from "@/components/Inside";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import BookForm from "@/components/BookForm";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative pb-16 sm:pb-0">
        <Hero />
        <SkipBanner />
        <Care />
        <Monitoring />
        <Doctor />
        <Inside />
        <Reviews />
        <Visit />
        <BookForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
