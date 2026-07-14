import { Instagram, Facebook, MessageCircle, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t-2 border-gold pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8 flex flex-col items-center">
        
        {/* Logo */}
        <a href="#hero" className="mb-8 hover:opacity-80 transition-opacity">
          <img src="/assets/images/logo.png" alt="Loveria" className="h-16 object-contain" />
        </a>

        {/* Hours */}
        <div className="text-center mb-8">
          <p className="font-sans text-muted-foreground tracking-widest text-sm uppercase">Open Daily</p>
          <p className="font-serif text-gold text-xl mt-1">8:00 AM – 11:00 PM</p>
        </div>

        {/* Socials */}
        <div className="flex gap-6 mb-12">
          <a
            href="https://www.instagram.com/loveria_cafe_restaurant"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)]"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61578436962576"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)]"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://wa.me/212672733043"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)]"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href="https://maps.app.goo.gl/tjSA7hLhnC7B9yos8"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)]"
            aria-label="Google Maps"
          >
            <MapPin size={18} />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full max-w-xl h-px bg-border/50 mb-8" />

        {/* Copyright */}
        <p className="font-sans text-xs text-muted-foreground/60 text-center tracking-wider">
          © {currentYear} Loveria Café & Restaurant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
