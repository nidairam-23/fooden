// The home page is the list of sections, top to bottom.
// Reorder, remove or add sections by editing this list.
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Highlights from "../components/Highlights.jsx";
import Menu from "../components/Menu.jsx";
import Signature from "../components/Signature.jsx";
import Gallery from "../components/Gallery.jsx";
import WhyUs from "../components/WhyUs.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Reservation from "../components/Reservation.jsx";
import Contact from "../components/Contact.jsx";
import MapSection from "../components/MapSection.jsx";
import Footer from "../components/Footer.jsx";
import ScrollTop from "../components/ScrollTop.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Menu />
        <Signature />
        <Gallery />
        <WhyUs />
        <Testimonials />
        <Reservation />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
