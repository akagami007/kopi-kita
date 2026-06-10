"use client";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    "/images/gallery_1.png",
    "/images/hero_bg.png",
    "/images/gallery_2.png",
  ];

  return (
    <section id="gallery" className="py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-[var(--color-gold-500)] uppercase mb-3">Galeri Kami</h2>
            <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] text-[var(--color-coffee-900)] font-bold">
              Suasana & Kenangan
            </h3>
          </div>
          <p className="text-[var(--color-coffee-600)] mt-6 md:mt-0 max-w-sm text-right hidden md:block">
            Saksikan keindahan dari setiap sudut ruangan dan detail terkecil dalam pembuatan secangkir kopi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative overflow-hidden group ${index === 1 ? 'md:h-96 h-64' : 'h-64 md:mt-16'}`}
            >
              <img 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-xs">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
