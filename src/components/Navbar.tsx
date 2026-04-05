import { motion } from "motion/react";
import { Scale, Home, Globe, Phone, Mail, MapPin, Languages, ChevronRight } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-xl font-bold tracking-tight text-stone-800">
            ΜΑΡΙΑ ΣΠΥΡΟΥ
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-medium">
            Δικηγορικό Γραφείο Αθήνα
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          <a href="#home" className="hover:text-gold-600 transition-colors">Αρχική</a>
          <a href="#practice" className="hover:text-gold-600 transition-colors">Υπηρεσίες</a>
          <a href="#about" className="hover:text-gold-600 transition-colors">Προφίλ</a>
          <a href="#contact" className="hover:text-gold-600 transition-colors">Επικοινωνία</a>
        </div>

        <a 
          href="#contact" 
          className="bg-stone-900 text-white px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-stone-800 transition-all shadow-sm"
        >
          Επικοινωνία
        </a>
      </div>
    </nav>
  );
}
