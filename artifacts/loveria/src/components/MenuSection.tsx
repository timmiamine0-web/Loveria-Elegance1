import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Sunrise, Sun, Moon, IceCream, CupSoda, Wine } from 'lucide-react';

const MENU_CATEGORIES = [
  { id: 'coffee', label: 'Coffee', icon: Coffee },
  { id: 'breakfast', label: 'Breakfast', icon: Sunrise },
  { id: 'lunch', label: 'Lunch', icon: Sun },
  { id: 'dinner', label: 'Dinner', icon: Moon },
  { id: 'dessert', label: 'Desserts', icon: IceCream },
  { id: 'juice', label: 'Fresh Juice', icon: CupSoda },
  { id: 'mocktails', label: 'Mocktails', icon: Wine },
];

const MENU_ITEMS: Record<string, { name: string; desc: string; price: string }[]> = {
  coffee: [
    { name: 'Café Crème', desc: 'Classic espresso with steamed milk and a light foam layer.', price: '25 DH' },
    { name: 'Nouss Nouss', desc: 'Traditional Moroccan half espresso, half milk.', price: '20 DH' },
    { name: 'Spanish Latte', desc: 'Espresso with condensed milk and subtle cinnamon notes.', price: '35 DH' },
    { name: 'V60 Pour Over', desc: 'Single-origin beans brewed to perfection.', price: '40 DH' },
  ],
  breakfast: [
    { name: 'Avocado Toast', desc: 'Sourdough, smashed avocado, poached eggs, chili flakes.', price: '65 DH' },
    { name: 'Moroccan Breakfast', desc: 'Msemen, baghrir, olive oil, honey, amlou, fresh cheese.', price: '55 DH' },
    { name: 'Eggs Benedict', desc: 'English muffin, smoked turkey, poached eggs, hollandaise.', price: '75 DH' },
    { name: 'Pancakes', desc: 'Fluffy pancakes with maple syrup and fresh berries.', price: '50 DH' },
  ],
  lunch: [
    { name: 'Salade Niçoise', desc: 'Fresh greens, tuna, olives, egg, anchovies, vinaigrette.', price: '80 DH' },
    { name: 'Club Sandwich', desc: 'Grilled chicken, turkey bacon, lettuce, tomato, fries.', price: '85 DH' },
    { name: 'Tagine du Jour', desc: 'Traditional Moroccan tagine prepared fresh daily.', price: '95 DH' },
    { name: 'Truffle Pasta', desc: 'Penne in a creamy mushroom and truffle oil sauce.', price: '110 DH' },
  ],
  dinner: [
    { name: 'Grilled Salmon', desc: 'Served with quinoa, roasted asparagus, and lemon butter.', price: '140 DH' },
    { name: 'Entrecôte', desc: 'Premium ribeye steak with peppercorn sauce and potato gratin.', price: '160 DH' },
    { name: 'Chicken Risotto', desc: 'Creamy Arborio rice, grilled chicken breast, parmesan.', price: '120 DH' },
    { name: 'Vegetarian Burger', desc: 'Beyond meat patty, caramelised onions, vegan mayo, sweet potato fries.', price: '95 DH' },
  ],
  dessert: [
    { name: 'Crème Brûlée', desc: 'Classic vanilla bean custard with caramelized sugar crust.', price: '45 DH' },
    { name: 'Fondant au Chocolat', desc: 'Warm chocolate lava cake with vanilla ice cream.', price: '55 DH' },
    { name: 'Cheesecake', desc: 'New York style with mixed berry compote.', price: '50 DH' },
    { name: 'Tiramisu', desc: 'Espresso-soaked ladyfingers, mascarpone cream, cocoa.', price: '50 DH' },
  ],
  juice: [
    { name: 'Jus d\'Orange Frais', desc: 'Freshly squeezed Moroccan oranges.', price: '25 DH' },
    { name: 'Detox Green', desc: 'Apple, celery, cucumber, spinach, ginger.', price: '35 DH' },
    { name: 'Sunset Beet', desc: 'Beetroot, carrot, apple, lemon.', price: '35 DH' },
    { name: 'Pineapple Mint', desc: 'Fresh pineapple blended with mint leaves.', price: '35 DH' },
  ],
  mocktails: [
    { name: 'Virgin Mojito', desc: 'Fresh mint, lime, cane sugar, sparkling water.', price: '40 DH' },
    { name: 'Passion Spritz', desc: 'Passion fruit puree, sparkling water, mint.', price: '45 DH' },
    { name: 'Pina Colada Zero', desc: 'Pineapple juice, coconut cream.', price: '45 DH' },
    { name: 'Berry Smash', desc: 'Mixed berries muddled with lime and ginger ale.', price: '45 DH' },
  ]
};

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0].id);

  return (
    <section id="menu" className="py-24 bg-card border-t border-border relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/5 via-card to-card pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Taste The Excellence</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Our Menu</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </motion.div>

        {/* Categories Tab Scroll */}
        <div className="flex overflow-x-auto hide-scrollbar mb-12 border-b border-border">
          <div className="flex space-x-2 md:space-x-8 mx-auto px-4 pb-4">
            {MENU_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 font-sans text-sm tracking-wider uppercase transition-colors whitespace-nowrap relative ${
                    isActive ? 'text-gold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon size={16} />
                  <span>{cat.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="menu-indicator"
                      className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto"
            >
              {MENU_ITEMS[activeTab].map((item, idx) => (
                <div key={idx} className="group flex flex-col p-6 border border-border bg-background/50 hover:bg-background/80 transition-colors relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <div className="flex justify-between items-baseline mb-2 gap-4">
                    <h3 className="font-serif text-xl text-foreground group-hover:text-gold transition-colors">{item.name}</h3>
                    <div className="flex-grow border-b border-dashed border-border/50 mx-2 relative top-[-6px]" />
                    <span className="font-serif text-lg text-gold whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="font-sans text-sm text-muted-foreground font-light">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <a
            href="assets/menu.pdf"
            className="inline-block px-8 py-4 border border-gold/50 text-gold hover:bg-gold hover:text-black transition-all duration-300 font-sans tracking-widest text-sm uppercase"
            onClick={(e) => { e.preventDefault(); alert("Full PDF menu coming soon!"); }}
          >
            Full Menu Available In-Store
          </a>
        </div>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
