import { useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import MenuSection from '@/components/MenuSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import ReviewsSection from '@/components/ReviewsSection';
import InstagramSection from '@/components/InstagramSection';
import FindUsSection from '@/components/FindUsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <GallerySection />
            <MenuSection />
            <WhyChooseSection />
            <ReviewsSection />
            <InstagramSection />
            <FindUsSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
