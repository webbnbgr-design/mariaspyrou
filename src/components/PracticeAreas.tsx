import { motion } from "motion/react";
import { Scale, Home, Globe } from "lucide-react";

const areas = [
  {
    title: "Αστικό Δίκαιο (ΜΔΕ)",
    description: "Εξειδικευμένος χειρισμός σε οικογενειακές, κληρονομικές και μισθωτικές διαφορές, καθώς και ιατρικό δίκαιο.",
    icon: Scale,
  },
  {
    title: "Δίκαιο Ακινήτων",
    description: "Πλήρης νομική υποστήριξη σε αγοραπωλησίες, ελέγχους τίτλων και υποθέσεις Κτηματολογίου.",
    icon: Home,
  },
  {
    title: "International Clients & Italian Desk",
    description: "Ολοκληρωμένη νομική εκπροσώπηση για ξένους επενδυτές και ιταλόφωνους πελάτες (Studio Legale).",
    icon: Globe,
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">Τομείς Εξειδίκευσης</h2>
          <div className="w-20 h-1 bg-gold-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-stone-100 bg-stone-50 hover:bg-white hover:shadow-xl hover:border-gold-200 transition-all group rounded-sm"
            >
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-gold-50 transition-colors">
                <area.icon className="w-6 h-6 text-gold-600" />
              </div>
              <h3 className="font-serif text-xl text-stone-900 mb-4">{area.title}</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
