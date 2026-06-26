import About from "@/components/About";
import Adventure from "@/components/Adventure";
import BookingCTA from "@/components/BookingCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Navbar from "@/components/Navbar";
import PartyHall from "@/components/PartyHall";
import PoolSection from "@/components/PoolSection";
import Rooms from "@/components/Rooms";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Rooms />
        <PoolSection />
        <PartyHall />
        <Adventure />
        <Gallery />
        <BookingCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
