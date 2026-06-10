import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactLocation() {
  return (
    <section id="contact" className="py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[var(--color-gold-500)] uppercase mb-3">Lokasi & Kontak</h2>
            <h3 className="text-3xl md:text-5xl font-[family-name:var(--font-playfair)] text-[var(--color-coffee-900)] font-bold mb-8">
              Kunjungi Kami
            </h3>
            
            <div className="space-y-6 text-[var(--color-coffee-800)]">
              <div className="flex items-start">
                <MapPin className="text-[var(--color-gold-500)] mt-1 mr-4" size={24} />
                <div>
                  <h4 className="font-bold font-[family-name:var(--font-playfair)] text-xl mb-1">Alamat</h4>
                  <p className="text-[var(--color-coffee-600)]">Jakarta, Indonesia</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="text-[var(--color-gold-500)] mt-1 mr-4" size={24} />
                <div>
                  <h4 className="font-bold font-[family-name:var(--font-playfair)] text-xl mb-1">Jam Operasional</h4>
                  <p className="text-[var(--color-coffee-600)]">Setiap Hari: 08:00 - 22:00</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="text-[var(--color-gold-500)] mt-1 mr-4" size={24} />
                <div>
                  <h4 className="font-bold font-[family-name:var(--font-playfair)] text-xl mb-1">Telepon / WhatsApp</h4>
                  <p className="text-[var(--color-coffee-600)]">083456765343</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="text-[var(--color-gold-500)] mt-1 mr-4" size={24} />
                <div>
                  <h4 className="font-bold font-[family-name:var(--font-playfair)] text-xl mb-1">Email</h4>
                  <p className="text-[var(--color-coffee-600)]">hello@kopikita.com</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map Embed */}
          <div className="h-96 lg:h-auto min-h-[400px] border-4 border-[var(--color-coffee-100)] p-2 bg-white shadow-xl">
            {/* Jakarta embed map placeholder */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24032152668!2d106.7632612!3d-6.2297465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
