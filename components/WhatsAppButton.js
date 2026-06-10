"use client";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "6283456765343";
  const message = "Halo KOPI KITA, saya ingin bertanya tentang menu dan reservasi tempat.";
  
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1ebd5b] hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="absolute right-16 bg-white text-gray-800 text-sm font-semibold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg pointer-events-none whitespace-nowrap">
        Hubungi Kami
      </span>
    </a>
  );
}
