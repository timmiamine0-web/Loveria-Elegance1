import { motion } from 'framer-motion';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';

export default function HeroSection() {
  const handleScrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 2.2, // After loading screen
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src="/assets/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl"
      >
        <motion.div
          variants={{
            hidden: { width: 0, opacity: 0 },
            visible: { width: 80, opacity: 1, transition: { duration: 1, ease: "easeInOut" } }
          }}
          className="h-[2px] bg-gold mb-8"
        />
        
        <motion.h1
          variants={itemVariants}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.3em] text-gold uppercase mb-4 pl-[0.3em]"
        >
          Loveria
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-sans text-sm md:text-lg lg:text-xl font-light tracking-[0.4em] uppercase text-white/80 mb-8 pl-[0.4em]"
        >
          Café & Restaurant
        </motion.p>

        <motion.div variants={itemVariants} className="mb-8 flex items-center justify-center gap-4 text-gold/60">
          <span className="w-12 h-px bg-gold/40"></span>
          <span className="text-xl">♦</span>
          <span className="w-12 h-px bg-gold/40"></span>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="font-serif italic text-xl md:text-2xl text-foreground/90 mb-12 max-w-2xl"
        >
          Premium Coffee • Delicious Food • Cozy Atmosphere
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={handleScrollToMenu}
            className="w-full sm:w-auto px-8 py-4 border-2 border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 uppercase tracking-widest font-sans text-sm"
          >
            View Menu
          </button>
          <a
            href="tel:0672733043"
            className="w-full sm:w-auto px-8 py-4 bg-gold text-black border-2 border-gold hover:bg-gold-light hover:border-gold-light transition-all duration-300 uppercase tracking-widest font-sans text-sm flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            Reserve Now
          </a>
          <a
            href="https://wa.me/212672733043"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-[#0a0a0a]/50 backdrop-blur-sm border-2 border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 uppercase tracking-widest font-sans text-sm flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold/60" size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
