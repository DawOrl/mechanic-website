// src/components/sections/Contact.tsx
import { MapPin, Phone, Clock, Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Nagłówek sekcji */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl mb-4">
            Gdzie nas <span className="text-brand-primary">znajdziesz?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Masz problem z autem? Zadzwoń, napisz lub po prostu przyjedź do naszego warsztatu. Czekamy na Ciebie.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Lewa kolumna: Dane kontaktowe i formularz */}
          <div className="space-y-10">
            
            {/* Karty z danymi (Grid 2x2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm text-brand-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-brand-dark mb-1">Zadzwoń</h4>
                <a href="tel:+48500123456" className="text-brand-primary font-bold hover:text-orange-600 transition">
                  +48 500 123 456
                </a>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm text-brand-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-brand-dark mb-1">Godziny otwarcia</h4>
                <p className="text-gray-600">Pon - Pt: 8:00 - 18:00<br/>Sobota: 9:00 - 14:00</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 sm:col-span-2">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm text-brand-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-brand-dark mb-1">Adres warsztatu</h4>
                <p className="text-gray-600">ul. Mechaniczna 12, 00-000 Warszawa</p>
              </div>
            </div>

            {/* Prosty formularz kontaktowy */}
            <div className="bg-brand-dark p-8 rounded-3xl text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Szybka wiadomość</h3>
              <form className="space-y-4">
                <div>
                  <input type="text" placeholder="Twoje imię" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary transition" />
                </div>
                <div>
                  <input type="tel" placeholder="Twój numer telefonu" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary transition" />
                </div>
                <div>
                  <textarea rows={3} placeholder="Krótki opis problemu (np. stuka w zawieszeniu)" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary transition resize-none"></textarea>
                </div>
                <button type="button" className="w-full bg-brand-primary text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition flex items-center justify-center gap-2">
                  <Send className="h-5 w-5" />
                  Wyślij wiadomość
                </button>
              </form>
            </div>

          </div>

          {/* Prawa kolumna: Mapa */}
          <div className="h-full min-h-[400px] lg:min-h-[600px] rounded-3xl overflow-hidden shadow-lg border-4 border-gray-50 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d156388.35438505508!2d20.925973349999996!3d52.2330653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a88ead3fc!2sWarszawa!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}