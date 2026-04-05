import { motion } from "motion/react";
import { Phone, MapPin, Languages, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6">Επικοινωνία</h2>
            <p className="text-stone-600 mb-12 text-lg">
              Είμαστε στη διάθεσή σας για οποιαδήποτε νομική συμβουλή ή εκπροσώπηση. 
              Επικοινωνήστε μαζί μας για να προγραμματίσουμε μια συνάντηση.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center shrink-0 border border-stone-100">
                  <MapPin className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-1">Διεύθυνση</h4>
                  <p className="text-stone-600 text-sm">Αγίου Χαραλάμπους 43-45 (Πλ. Γκύζη), Αθήνα, Τ.Κ. 114 74</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center shrink-0 border border-stone-100">
                  <Phone className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-1">Τηλέφωνο</h4>
                  <p className="text-stone-600 text-sm">21 2101 5657</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center shrink-0 border border-stone-100">
                  <Languages className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-1">Γλώσσες Επικοινωνίας</h4>
                  <p className="text-stone-600 text-sm">Ελληνικά, English, Italiano</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center shrink-0 border border-stone-100">
                  <Clock className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-medium text-stone-900 mb-1">Ωράριο</h4>
                  <p className="text-stone-600 text-sm">Δευτέρα - Παρασκευή: 09:00 - 20:00 (Κατόπιν Ραντεβού)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto bg-stone-100 rounded-sm overflow-hidden border border-stone-200 relative">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <MapPin className="w-12 h-12 text-stone-300 mb-4" />
              <p className="text-stone-500 font-medium mb-2">Χάρτης Τοποθεσίας</p>
              <p className="text-stone-400 text-sm mb-6">Αγίου Χαραλάμπους 43-45, Αθήνα</p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Αγίου+Χαραλάμπους+43-45+Αθήνα" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white border border-stone-300 px-6 py-2 rounded-sm text-sm font-medium hover:bg-stone-50 transition-colors shadow-sm"
              >
                Άνοιγμα στους Χάρτες Google
              </a>
            </div>
            {/* In a real app, you'd embed a Google Map iframe here */}
          </div>
        </div>
      </div>
    </section>
  );
}
