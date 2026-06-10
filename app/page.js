import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedMenu from "@/components/FeaturedMenu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import ContactLocation from "@/components/ContactLocation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <FeaturedMenu />
      <Gallery />
      <Testimonials />
      <ContactLocation />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
