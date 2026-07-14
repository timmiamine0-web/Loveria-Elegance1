import { motion } from 'framer-motion';
import { Phone, MessageCircle, Facebook, Instagram, Clock } from 'lucide-react';

const CONTACT_LINKS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "06 72 73 30 43",
    href: "tel:0672733043"
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/212672733043"
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "Follow us",
    href: "https://www.facebook.com/profile.php?id=61578436962576"
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@loveria_cafe_restaurant",
    href: "https://www.instagram.com/loveria_cafe_restaurant"
  }
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background relative border-t border-border/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Connect</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Get in Touch</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {CONTACT_LINKS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-8 bg-card border border-border hover:border-gold/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(201,168,76,0.1)] rounded-sm"
              >
                <div className="w-12 h-12 bg-background border border-gold/30 rounded-full flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-300">
                  <Icon className="text-gold group-hover:text-black transition-colors" size={20} />
                </div>
                <h3 className="font-sans font-medium text-foreground tracking-wider uppercase text-sm mb-2">{item.label}</h3>
                <p className="font-serif text-muted-foreground group-hover:text-gold transition-colors">{item.value}</p>
              </motion.a>
            );
          })}
        </div>

        {/* Hours */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-card border border-border p-8 text-center max-w-2xl mx-auto rounded-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gold/30" />
          <Clock className="mx-auto text-gold mb-4" size={32} />
          <h3 className="font-serif text-2xl text-foreground mb-2">Opening Hours</h3>
          <p className="font-sans text-muted-foreground tracking-widest uppercase text-sm">
            Monday &ndash; Sunday<br/>
            <span className="text-gold mt-2 block text-lg font-serif normal-case">8:00 AM &ndash; 11:00 PM</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
