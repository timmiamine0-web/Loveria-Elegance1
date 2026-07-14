import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useState, useRef } from 'react';

export default function FindUsSection() {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="find-us" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Visit Us</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Find Loveria</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Video Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <div className="relative aspect-video w-full border-2 border-gold/50 rounded-sm overflow-hidden group">
              <video
                ref={videoRef}
                src="/assets/videos/location.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <button
                  onClick={togglePlay}
                  className="w-16 h-16 bg-gold/90 text-black rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform shadow-lg"
                >
                  {isPlaying ? (
                    <span className="flex gap-1">
                      <span className="w-1.5 h-5 bg-black rounded-sm" />
                      <span className="w-1.5 h-5 bg-black rounded-sm" />
                    </span>
                  ) : (
                    <Play className="ml-1" size={24} fill="currentColor" />
                  )}
                </button>
              </div>
            </div>
            <div className="mt-6 text-center">
              <p className="font-serif text-2xl text-gold italic">Experience Loveria</p>
              <p className="font-sans text-muted-foreground mt-2">A glimpse into our luxurious atmosphere</p>
            </div>
          </motion.div>

          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <div className="w-full h-[300px] lg:h-[400px] border-2 border-gold/50 rounded-sm overflow-hidden mb-8">
              <iframe
                src="https://maps.google.com/maps?q=Loveria+Cafe+Restaurant+Maroc&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Loveria Location"
              />
            </div>
            
            <div className="bg-background border border-border p-8 rounded-sm">
              <h3 className="font-serif text-2xl text-foreground mb-4">Location Details</h3>
              <div className="space-y-4 font-sans text-muted-foreground">
                <p className="flex items-start gap-3">
                  <span className="text-gold mt-1">📍</span>
                  <span>Loveria Café & Restaurant<br/>Morocco</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-gold">📞</span>
                  <a href="tel:0672733043" className="hover:text-gold transition-colors">06 72 73 30 43</a>
                </p>
                <div className="pt-4 border-t border-border">
                  <a
                    href="https://maps.app.goo.gl/tjSA7hLhnC7B9yos8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-gold hover:text-gold-light tracking-wider uppercase text-sm border-b border-gold pb-1 transition-colors"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
