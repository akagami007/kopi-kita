"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Rizky",
    review: "Kopi terbaik yang pernah saya coba di Jakarta. Suasananya sangat elegan dan cocok untuk meeting santai dengan klien.",
    rating: 5
  },
  {
    name: "Sarah Wijaya",
    review: "Matcha Latte-nya luar biasa! Interior vintage-nya bikin betah berlama-lama. Pelayanan juga sangat ramah dan cepat.",
    rating: 5
  },
  {
    name: "Budi Santoso",
    review: "Tempat favorit untuk me-time di akhir pekan. Mont Blanc dessert adalah menu wajib yang harus dipesan.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[var(--color-coffee-800)] text-[var(--color-coffee-100)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-[var(--color-gold-400)] uppercase mb-3">Testimoni</h2>
          <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] font-bold text-white">
            Apa Kata Mereka
          </h3>
          <div className="w-24 h-1 bg-[var(--color-gold-400)] mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[var(--color-coffee-900)] p-8 border border-[var(--color-coffee-600)] rounded-sm relative"
            >
              <div className="flex text-[var(--color-gold-400)] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < testi.rating ? "currentColor" : "none"} className="mr-1" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">
                "{testi.review}"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-[var(--color-coffee-600)] rounded-full flex items-center justify-center text-white font-bold font-[family-name:var(--font-playfair)] mr-4">
                  {testi.name.charAt(0)}
                </div>
                <h4 className="font-bold tracking-wide">{testi.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
