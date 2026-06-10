import { Link } from "lucide-react";export default function Footer() {
  return (
    <footer className="bg-[var(--color-coffee-900)] text-[var(--color-coffee-200)] pt-16 pb-8 border-t border-[var(--color-coffee-800)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-white tracking-wider mb-6">KOPI KITA</h3>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Menghadirkan pengalaman ngopi premium dengan cita rasa otentik dan suasana vintage yang elegan di jantung Jakarta.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-white mb-6 tracking-wide">Tautan Cepat</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-[var(--color-gold-500)] transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-[var(--color-gold-500)] transition-colors">Tentang Kami</a></li>
              <li><a href="#menu" className="hover:text-[var(--color-gold-500)] transition-colors">Menu Unggulan</a></li>
              <li><a href="#gallery" className="hover:text-[var(--color-gold-500)] transition-colors">Galeri</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-white mb-6 tracking-wide">Sosial Media</h4>
            <div className="flex space-x-4">
              {/* Tambahkan link sosmed Anda pada atribut href di bawah ini */}
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-coffee-600)] flex items-center justify-center hover:bg-[var(--color-gold-500)] hover:border-[var(--color-gold-500)] hover:text-white transition-all font-bold text-xs">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-coffee-600)] flex items-center justify-center hover:bg-[var(--color-gold-500)] hover:border-[var(--color-gold-500)] hover:text-white transition-all font-bold text-xs">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-coffee-600)] flex items-center justify-center hover:bg-[var(--color-gold-500)] hover:border-[var(--color-gold-500)] hover:text-white transition-all font-bold text-xs">
                X
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-6 italic">
              *Ikuti kami untuk mendapatkan info promo dan menu terbaru.
            </p>
          </div>
        </div>
        
        <div className="border-t border-[var(--color-coffee-800)] pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} KOPI KITA. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
