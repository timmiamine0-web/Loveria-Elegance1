import { motion } from 'framer-motion';
import { Coffee, UtensilsCrossed, Armchair, Clock, MapPin, Star } from 'lucide-react';

const FEATURES = [
  {
    icon: Coffee,
    title: "Premium Ingredients",
    desc: "Only the finest Arabica beans and locally sourced produce make it to your table."
  },
  {
    icon: UtensilsCrossed,
    title: "Expert Chefs",
    desc: "Our culinary team trained in Morocco and Europe brings exquisite flavors to life."
  },
  {
    icon: Armchair,
    title: "Cozy Ambiance",
    desc: "A warm, modern space designed for comfort, intimate conversations, and elegance."
  },
  {
    icon: Clock,
    title: "Fast Service",
    desc: "Efficient, attentive service ensuring your experience is flawless without compromising quality."
  },
  {
    icon: MapPin,
    title: "Prime Location",
    desc: "Easily accessible in the heart of the city with convenient parking available."
  },
  {
    icon: Star,
    title: "5-Star Experience",
    desc: "Consistently rated 5 stars by our beloved guests for our attention to every detail."
  }
];

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">The Loveria Standard</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Why Choose Us</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-card p-8 border border-border/50 hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(201,168,76,0.05)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:bg-gold/10 transition-colors duration-500" />
                
                <div className="w-14 h-14 bg-background border border-gold/30 rounded-full flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-300">
                  <Icon className="text-gold" size={24} />
                </div>
                
                <h3 className="font-serif text-xl text-foreground mb-3">{feat.title}</h3>
                <p className="font-sans text-muted-foreground font-light leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
