import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto z-10 -rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
              <div className="absolute inset-0 border-2 border-gold translate-x-4 translate-y-4 z-0"></div>
              <img 
                src="/assets/images/team.jpg" 
                alt="The Loveria Team" 
                className="w-full h-full object-cover shadow-2xl shadow-black relative z-10"
              />
            </div>
            
            {/* Decorative background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-block">
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 px-4 py-1.5 rounded-full">
                Our Story
              </span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
              More Than a Café — <br/>
              <span className="text-gold italic">A Destination</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground font-sans text-lg font-light leading-relaxed">
              <p>
                Nestled in the heart of Morocco, Loveria is a sanctuary for those who appreciate the finer things in life. What began as a dream to merge European café culture with Moroccan hospitality has blossomed into our city's most beloved gathering place.
              </p>
              <p>
                From the moment you step through our doors, you are enveloped in an atmosphere of warm elegance. Whether you're savoring our expertly pulled espresso, enjoying our gourmet culinary creations, or simply losing yourself in the cozy ambiance — every detail here has been curated for your delight.
              </p>
            </div>

            <div className="h-px w-24 bg-gold/50 my-4" />

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold mb-1">1</span>
                <span className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Year Open</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold mb-1">100+</span>
                <span className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Menu Items</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-gold mb-1">5★</span>
                <span className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Rating</span>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
