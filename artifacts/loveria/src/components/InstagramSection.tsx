import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const INSTA_POSTS = [
  '/assets/images/gallery1.jpg',
  '/assets/images/food1.jpg',
  '/assets/images/interior2.jpg',
  '/assets/images/team.jpg',
  '/assets/images/food2.jpg',
  '/assets/images/gallery3.jpg',
];

export default function InstagramSection() {
  return (
    <section id="instagram" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Social Media</span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            Follow Us on Instagram
          </h2>
          <a 
            href="https://www.instagram.com/loveria_cafe_restaurant" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-gold transition-colors font-sans mt-2 inline-block"
          >
            @loveria_cafe_restaurant
          </a>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 max-w-5xl mx-auto">
          {INSTA_POSTS.map((src, idx) => (
            <motion.a
              key={idx}
              href="https://www.instagram.com/loveria_cafe_restaurant"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden group block"
            >
              <img
                src={src}
                alt={`Instagram Post ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                <Instagram className="text-white mb-2" size={32} />
                <span className="text-white font-sans text-sm tracking-widest uppercase">View Post</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/loveria_cafe_restaurant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 font-sans tracking-widest text-sm uppercase"
          >
            <Instagram size={18} />
            <span>Follow Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
