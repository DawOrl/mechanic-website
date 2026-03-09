// src/components/sections/Hero.tsx
import { Phone, ShieldCheck, Star } from 'lucide-react';
import Link from 'next/link';
// Importujemy nasz nowy komponent z iskrami
import Particles from '@/components/reactbits/Particles';

export default function Hero() {
  return (
    <section className="relative bg-brand-dark text-white pt-24 pb-32 overflow-hidden">
      
      {/* Tło Animowane (Iskry/Particles) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-dark z-10 opacity-60"></div>
        <div className="absolute inset-0 w-full h-full z-0">
          <Particles
            particleColors={['#f97316', '#ffffff']} // Pomarańczowy i biały (iskry)
            particleCount={150} // Zmniejszamy trochę ilość, żeby nie przytłoczyć
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true} // Będą reagować na myszkę klienta!
            alphaParticles={true}
            disableRotation={false}
          />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Social Proof */}
        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full backdrop-blur-md mb-8 border border-white/10">
          <div className="flex text-brand-primary">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-200">
            Polecany przez 100+ klientów
          </span>
        </div>

        {/* Główny nagłówek */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
          Twój zaufany mechanik <br className="hidden sm:block" />
          <span className="text-brand-primary">w Twojej okolicy</span>
        </h1>

        {/* Podtytuł */}
        <p className="max-w-2xl text-lg sm:text-xl text-gray-300 mb-10 leading-relaxed drop-shadow-md">
          Szybka diagnoza, uczciwe ceny i gwarancja na każdą naprawę. 
          Nie ryzykuj na drodze – powierz swoje auto profesjonalistom.
        </p>

        {/* Przyciski Call to Action */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a 
            href="tel:+48500123456" 
            className="flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition duration-300 shadow-lg shadow-orange-500/30"
          >
            <Phone className="h-5 w-5" />
            Zadzwoń: 500 123 456
          </a>
          <Link 
            href="#uslugi" 
            className="flex items-center justify-center bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition duration-300 backdrop-blur-sm border border-white/10"
          >
            Sprawdź nasze usługi
          </Link>
        </div>

        {/* Gwarancja */}
        <div className="mt-12 flex items-center gap-2 text-gray-400 bg-brand-dark/50 px-4 py-2 rounded-lg backdrop-blur-sm">
          <ShieldCheck className="h-5 w-5 text-brand-primary" />
          <span className="text-sm">Udzielamy gwarancji na części i robociznę</span>
        </div>

      </div>
    </section>
  );
}