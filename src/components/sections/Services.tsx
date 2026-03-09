// src/components/sections/Services.tsx
import { Activity, Wrench, Wind, CircleDashed, Droplets, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Tablica z usługami - dzięki temu łatwo dodasz nowe pozycje w przyszłości
const services = [
  {
    id: "diagnostyka",
    title: "Diagnostyka komputerowa",
    description: "Szybkie i precyzyjne odczytywanie błędów silnika za pomocą najnowocześniejszych testerów diagnostycznych.",
    icon: <Activity className="h-7 w-7 text-white" />
  },
  {
    id: "mechanika",
    title: "Mechanika pojazdowa",
    description: "Kompleksowe naprawy zawieszenia, układów hamulcowych, napędowych oraz kierowniczych.",
    icon: <Wrench className="h-7 w-7 text-white" />
  },
  {
    id: "klimatyzacja",
    title: "Serwis klimatyzacji",
    description: "Odgrzybianie, nabijanie czynnika (starego i nowego typu), sprawdzanie szczelności i naprawa kompresorów.",
    icon: <Wind className="h-7 w-7 text-white" />
  },
  {
    id: "wulkanizacja",
    title: "Wulkanizacja i opony",
    description: "Wymiana opon, wyważanie kół, naprawa ogumienia oraz przechowalnia opon na kolejny sezon.",
    icon: <CircleDashed className="h-7 w-7 text-white" />
  },
  {
    id: "olej",
    title: "Wymiana oleju i filtrów",
    description: "Regularna wymiana płynów eksploatacyjnych to podstawa. Dobieramy oleje najlepszych producentów.",
    icon: <Droplets className="h-7 w-7 text-white" />
  },
  {
    id: "elektryka",
    title: "Elektromechanika",
    description: "Naprawa rozruszników, alternatorów, układów zapłonowych oraz usuwanie trudnych usterek elektrycznych.",
    icon: <Zap className="h-7 w-7 text-white" />
  }
];

export default function Services() {
  return (
    // Czyste, białe tło dla kontrastu z poprzednią sekcją
    <section id="uslugi" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Nagłówek sekcji */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl mb-4">
              W czym możemy Ci <span className="text-brand-primary">pomóc?</span>
            </h2>
            <p className="text-lg text-gray-600">
              Oferujemy pełen zakres usług mechanicznych. Niezależnie od tego, czy potrzebujesz szybkiego przeglądu, czy skomplikowanej naprawy silnika – jesteśmy do Twojej dyspozycji.
            </p>
          </div>
          <Link 
            href="tel:+48500123456" 
            className="hidden md:inline-flex items-center gap-2 font-bold text-brand-primary hover:text-orange-600 transition group"
          >
            Zadzwoń i umów wizytę 
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Siatka Usług (3 kolumny na dużych ekranach, 2 na średnich, 1 na telefonach) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:bg-brand-dark transition-colors duration-300"
            >
              <div className="bg-brand-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md shadow-orange-500/20">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Przycisk CTA widoczny tylko na telefonach (bo na desktopie jest u góry) */}
        <div className="mt-10 text-center md:hidden">
          <Link 
            href="tel:+48500123456" 
            className="inline-flex items-center gap-2 font-bold text-brand-primary hover:text-orange-600 transition"
          >
            Zadzwoń i umów wizytę <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

      </div>
    </section>
  );
}