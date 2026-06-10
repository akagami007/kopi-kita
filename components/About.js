"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px]"
          >
            <div className="absolute inset-0 bg-[var(--color-gold-500)] -left-4 -bottom-4 z-0 hidden md:block"></div>
            <img
              src="/images/about_image.png"
              alt="Barista at KOPI KITA"
              className="relative z-10 w-full h-full object-cover shadow-xl"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-[var(--color-gold-500)] uppercase mb-3">Tentang Kami</h2>
            <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-playfair)] text-[var(--color-coffee-900)] mb-6 font-bold">
              Kopi Klasik dengan Sentuhan Modern
            </h3>
            <p className="text-[var(--color-coffee-600)] mb-6 leading-relaxed">
              KOPI KITA bukan sekadar tempat minum kopi. Kami adalah rumah bagi para pecinta rasa otentik yang mencari ketenangan di tengah hiruk pikuk kota Jakarta. Dengan biji kopi pilihan terbaik yang dipanggang dengan penuh dedikasi, kami menghadirkan secangkir cerita untuk Anda.
            </p>
            <p className="text-[var(--color-coffee-600)] mb-8 leading-relaxed">
              Desain interior kami memadukan gaya vintage klasik dengan keanggunan modern, menciptakan suasana yang hangat, elegan, dan sempurna untuk momen bersantai Anda, pertemuan bisnis, atau sekadar menikmati waktu sendiri.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-[var(--color-coffee-800)] mb-2">100%</h4>
                <p className="text-sm text-[var(--color-coffee-400)] uppercase tracking-wide">Biji Kopi Arabika</p>
              </div>
              <div>
                <h4 className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-[var(--color-coffee-800)] mb-2">Artisan</h4>
                <p className="text-sm text-[var(--color-coffee-400)] uppercase tracking-wide">Proses Pembuatan</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
