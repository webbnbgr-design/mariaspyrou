import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="section-padding bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-stone-200 rounded-sm overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop" 
                alt="Professional Workspace" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-400/10 -z-10 rounded-sm"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-t-2 border-gold-400"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-4 block">Η ΦΙΛΟΣΟΦΙΑ ΜΑΣ</span>
            <h2 className="font-serif text-3xl md:text-5xl text-stone-900 mb-8 leading-tight">
              Πάνω από 10 έτη δυναμικής παρουσίας στο Αστικό Δίκαιο.
            </h2>
            <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
              <p>
                "Με περισσότερα από 10 έτη δυναμικής παρουσίας και εξειδίκευση (ΜΔΕ) στο Αστικό Δίκαιο, 
                το γραφείο μας προσφέρει υψηλού επιπέδου νομική συμβουλευτική και δικαστική εκπροσώπηση."
              </p>
              <p>
                Στόχος μας είναι να μετατρέπουμε τις νομικές προκλήσεις σε ασφαλείς λύσεις, 
                χτίζοντας σχέσεις απόλυτης εμπιστοσύνης με κάθε εντολέα. Η προσωπική επαφή και η 
                λεπτομερής ανάλυση κάθε υπόθεσης αποτελούν τον πυρήνα της λειτουργίας μας.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-stone-200 pt-10">
              <div>
                <div className="text-3xl font-serif text-gold-600 mb-1">10+</div>
                <div className="text-xs uppercase tracking-wider text-stone-500 font-bold">Χρόνια Εμπειρίας</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-gold-600 mb-1">500+</div>
                <div className="text-xs uppercase tracking-wider text-stone-500 font-bold">Επιτυχείς Υποθέσεις</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
