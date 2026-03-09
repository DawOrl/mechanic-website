// src/components/layout/Footer.tsx
import { MapPin, Phone, Clock, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* O nas */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="h-6 w-6 text-brand-primary" />
              <span className="font-bold text-xl text-white">Auto<span className="text-brand-primary">Serwis</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Twój zaufany mechanik. Zapewniamy profesjonalną diagnostykę i szybką naprawę, abyś mógł bezpiecznie wrócić na drogę.
            </p>
          </div>

          {/* Szybkie linki */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Na skróty</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#uslugi" className="hover:text-brand-primary transition">Nasze usługi</a></li>
              <li><a href="#cennik" className="hover:text-brand-primary transition">Przykładowy cennik</a></li>
              <li><a href="#kontakt" className="hover:text-brand-primary transition">Umów wizytę</a></li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-brand-primary" />
                <span>ul. Mechaniczna 12, 00-000 Warszawa</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-primary" />
                <span>+48 500 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-brand-primary" />
                <span>Pon - Pt: 8:00 - 18:00</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} AutoSerwis. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
}