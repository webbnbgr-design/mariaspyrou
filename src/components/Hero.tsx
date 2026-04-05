import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-stone-100">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
          alt="Law Office" 
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-3 py-1 bg-gold-100 text-gold-800 text-xs font-bold tracking-widest uppercase mb-6 rounded-full">
            ESTABLISHED EXCELLENCE
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-stone-900 leading-[1.1] mb-6">
            Μαρία Σπύρου <br />
            <span className="text-gold-600 italic">Δικηγορικό Γραφείο</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-600 mb-10 leading-relaxed font-light">
            Εξειδικευμένες νομικές υπηρεσίες Αστικού Δικαίου με έμφαση στην ποιότητα, 
            τη διεθνή εμπειρία και την άμεση προσωπική επαφή.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="bg-stone-900 text-white px-8 py-4 rounded-sm font-medium flex items-center justify-center gap-2 group shadow-lg"
            >
              Προγραμματίστε ένα Ραντεβού
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <a 
              href="#practice"
              className="border border-stone-300 text-stone-700 px-8 py-4 rounded-sm font-medium flex items-center justify-center hover:bg-stone-50 transition-colors"
            >
              Οι Τομείς μας
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-gold-400 to-transparent hidden md:block"></div>
    </section>
  );
}
