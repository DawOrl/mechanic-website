// src/components/sections/Features.tsx
import { Clock, CarFront, ShieldCheck, Banknote } from 'lucide-react';

const features = [
  {
    icon: <Clock className="h-8 w-8 text-brand-primary" />,
    title: "Szybka realizacja",
    description: "Szanujemy Twój czas. Większość standardowych napraw i przeglądów wykonujemy w ciągu 24 godzin."
  },
  {
    icon: <CarFront className="h-8 w-8 text-brand-primary" />,
    title: "Auto zastępcze",
    description: "Nie zostań bez środka transportu. Oferujemy komfortowe auta zastępcze na czas dłuższej naprawy."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-brand-primary" />,
    title: "Gwarancja jakości",
    description: "Używamy tylko sprawdzonych części. Na każdą naprawę otrzymujesz od nas pisemną gwarancję."
  },
  {
    icon: <Banknote className="h-8 w-8 text-brand-primary" />,
    title: "Przejrzysty cennik",
    description: "Brak ukrytych kosztów i niespodzianek. Zawsze informujemy o cenie przed przystąpieniem do pracy."
  }
];

export default function Features() {
  return (
    // Jasne tło (bg-gray-50) odetnie tę sekcję od ciemnego Hero i ciemnego Footera
    <section id="o-nas" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Nagłówek sekcji */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Dlaczego warto nam <span className="text-brand-primary">zaufać?</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Stawiamy na jakość, uczciwość i Twoje bezpieczeństwo na drodze. Zobacz, co nas wyróżnia na tle konkurencji.
          </p>
        </div>

        {/* Siatka kafelków (Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="bg-orange-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}