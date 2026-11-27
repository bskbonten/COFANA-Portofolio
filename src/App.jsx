import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Gallery from "./components/Gallery.jsx";
import CTA from "./components/CTA.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    // reducedMotion="user": hormati pengaturan "kurangi gerakan" di perangkat
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-cream focus:px-4 focus:py-2 focus:text-espresso"
      >
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <WhyChooseUs />
        <Gallery />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
