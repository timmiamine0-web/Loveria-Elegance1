import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    text: "Un endroit absolument magnifique. L'ambiance est cozy, le café est le meilleur que j'ai goûté en ville. Je recommande vivement le petit déjeuner marocain revisité.",
    author: "Fatima Z.",
    rating: 5
  },
  {
    text: "The best coffee in town, hands down. The V60 pour-over was exceptional, and the interior design makes you want to stay for hours. Highly recommended!",
    author: "Omar B.",
    rating: 5
  },
  {
    text: "Loveria a redéfini ma notion de café. Le service est digne d'un hôtel 5 étoiles et le fondant au chocolat est une pure merveille. Mon nouveau QG.",
    author: "Yasmine K.",
    rating: 5
  },
  {
    text: "Amazing food, stunning décor, and incredibly attentive staff. Had dinner here and the Entrecôte was cooked to absolute perfection. Will be back soon.",
    author: "Karim M.",
    rating: 5
  },
  {
    text: "Je reviens chaque semaine pour essayer quelque chose de nouveau. Tout est frais, la présentation est luxueuse et l'équipe est toujours souriante.",
    author: "Nadia L.",
    rating: 5
  }
];

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  }, []);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  return (
    <section id="reviews" className="py-24 bg-[url('/assets/images/interior1.jpg')] bg-cover bg-center bg-no-repeat relative bg-fixed">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">What Our Guests Say</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative h-[300px] md:h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-card/40 backdrop-blur-md border border-gold/20 rounded-lg shadow-2xl"
              >
                <Quote className="text-gold/20 w-16 h-16 absolute top-6 left-6 -z-10" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" className="text-gold" />
                  ))}
                </div>

                <p className="font-serif italic text-lg md:text-2xl text-foreground text-center mb-8 leading-relaxed max-w-2xl">
                  "{REVIEWS[currentIndex].text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-[1px] bg-gold" />
                  <span className="font-sans font-semibold text-gold tracking-wide">
                    {REVIEWS[currentIndex].author}
                  </span>
                  <div className="w-10 h-[1px] bg-gold" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button onClick={prevReview} className="text-muted-foreground hover:text-gold transition-colors p-2">
              <span className="sr-only">Previous</span>
              &larr;
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'bg-gold w-6' : 'bg-gold/30'
                  }`}
                />
              ))}
            </div>
            <button onClick={nextReview} className="text-muted-foreground hover:text-gold transition-colors p-2">
              <span className="sr-only">Next</span>
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
