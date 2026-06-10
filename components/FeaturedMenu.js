"use client";
import { motion } from "framer-motion";

const menuItems = [
  {
    name: "Classic Americano",
    description: "Espresso premium dengan tambahan air murni yang disajikan dingin atau panas.",
    price: "Rp 35.000",
    image: "/images/menu_americano.png"
  },
  {
    name: "Premium Matcha Latte",
    description: "Perpaduan matcha asli Jepang dengan susu segar pilihan dan latte art yang indah.",
    price: "Rp 45.000",
    image: "/images/menu_matcha_latte.png"
  },
  {
    name: "Signature Kopi Susu",
    description: "Kopi susu creamy dengan gula aren asli yang diracik khusus untuk rasa yang seimbang.",
    price: "Rp 40.000",
    image: "/images/menu_kopi_susu.png"
  },
  {
    name: "Mont Blanc Dessert",
    description: "Hidangan penutup mewah berbahan dasar chestnut krim yang melengkapi pengalaman ngopi Anda.",
    price: "Rp 65.000",
    image: "/images/menu_mont_blanc.png"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 bg-[var(--color-coffee-100)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-[var(--color-gold-500)] uppercase mb-3">Sajian Unggulan</h2>
          <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] text-[var(--color-coffee-900)] font-bold">
            Menu Pilihan Kami
          </h3>
          <div className="w-24 h-1 bg-[var(--color-gold-500)] mx-auto mt-6"></div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {menuItems.map((menu, index) => (
            <motion.div key={index} variants={item} className="bg-[var(--background)] shadow-lg group overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={menu.image} 
                  alt={menu.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>
              <div className="p-6 text-center border-t-4 border-[var(--color-gold-500)]">
                <h4 className="text-xl font-[family-name:var(--font-playfair)] font-bold text-[var(--color-coffee-900)] mb-2">
                  {menu.name}
                </h4>
                <p className="text-sm text-[var(--color-coffee-600)] mb-4 h-16">
                  {menu.description}
                </p>
                <p className="text-[var(--color-gold-500)] font-bold tracking-wide">
                  {menu.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-[var(--color-coffee-800)] text-[var(--color-coffee-800)] px-8 py-3 tracking-widest text-sm font-bold uppercase hover:bg-[var(--color-coffee-800)] hover:text-white transition-colors duration-300">
            Lihat Menu Lengkap
          </button>
        </div>
      </div>
    </section>
  );
}
