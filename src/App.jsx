import { useState } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import FloatingGallery from './sections/FloatingGallery';
import About from './sections/About';
import FeaturedWorks from './sections/FeaturedWorks';
import HorizontalGallery from './sections/HorizontalGallery';
import Services from './sections/Services';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openContact = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setContactOpen(true);
  };

  return (
    <SmoothScroll>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />

      <div className="min-h-screen bg-[#09090b] text-[#f4efe6]">
        <Navbar onOpenContact={() => openContact()} />

        <main>
          <Hero ready={preloaderDone} />
          <FloatingGallery onSelectImage={setSelectedImage} />
          <About onOpenContact={() => openContact()} />
          <FeaturedWorks onSelectImage={setSelectedImage} />
          <HorizontalGallery onSelectImage={setSelectedImage} />
          <Services onSelectService={(serviceTitle) => openContact(serviceTitle)} />
          <Contact onOpenContact={() => openContact()} />
        </main>

        <Footer />
      </div>

      <LightboxModal item={selectedImage} onClose={() => setSelectedImage(null)} />
      <ContactModal
        isOpen={contactOpen}
        initialService={selectedService}
        onClose={() => setContactOpen(false)}
      />
    </SmoothScroll>
  );
}
