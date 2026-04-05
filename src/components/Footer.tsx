export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-serif text-xl font-bold tracking-tight text-white mb-1">
            ΜΑΡΙΑ ΣΠΥΡΟΥ
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-medium">
            Δικηγορικό Γραφείο Αθήνα
          </span>
        </div>
        
        <div className="text-sm text-center md:text-right">
          <p className="mb-2">© {new Date().getFullYear()} Μαρία Σπύρου. All Rights Reserved.</p>
          <p className="text-stone-500">Design & Development for Excellence</p>
        </div>
      </div>
    </footer>
  );
}
