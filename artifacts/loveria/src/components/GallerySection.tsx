import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const IMAGES = [
  '/assets/images/interior1.jpg',
  '/assets/images/food1.jpg',
  '/assets/images/gallery1.jpg',
  '/assets/images/food2.jpg',
  '/assets/images/interior2.jpg',
  '/assets/images/gallery2.jpg',
  '/assets/images/interior3.jpg',
  '/assets/images/gallery3.jpg',
  '/assets/images/team.jpg',
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % IMAGES.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + IMAGES.length) % IMAGES.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Visual Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Our Gallery</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.map((src, index) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-sm cursor-pointer group break-inside-avoid"
              onClick={() => openLightbox(index)}
            >
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-500 z-10 pointer-events-none" />
              <img
                src={src}
                alt={`Loveria Gallery ${index + 1}`}
                loading="lazy"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105 border border-transparent group-hover:border-gold/50"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-gold transition-colors z-50"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            <button
              className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-gold transition-colors z-50 bg-black/50 rounded-full"
              onClick={prevImage}
            >
              <ChevronLeft size={36} />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[90vh] px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={IMAGES[selectedImage]}
                alt={`Loveria Fullscreen ${selectedImage + 1}`}
                className="max-w-full max-h-[85vh] object-contain rounded-sm border border-gold/20 shadow-2xl shadow-gold/10"
              />
            </motion.div>

            <button
              className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-gold transition-colors z-50 bg-black/50 rounded-full"
              onClick={nextImage}
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
