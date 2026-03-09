// src/components/sections/Process.tsx
import { PhoneCall, ClipboardCheck, Wrench, Car } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Umawiasz wizytę",
    description: "Dzwonisz do nas lub zostawiasz wiadomość. Ustalamy dogodny dla Ciebie termin wizyty w naszym warsztacie.",
    icon: <PhoneCall className="h-6 w-6 text-white" />
  },
  {
    id: 2,
    title: "Diagnoza i wycena",
    description: "Dokładnie sprawdzamy auto. Zanim cokolwiek naprawimy, dzwonimy do Ciebie z kosztorysem do akceptacji.",
    icon: <ClipboardCheck className="h-6 w-6 text-white" />
  },
  {
    id: 3,
    title: "Profesjonalna naprawa",
    description: "Nasi mechanicy biorą się do pracy. Używamy wysokiej jakości części i nowoczesnych narzędzi.",
    icon: <Wrench className="h-6 w-6 text-white" />
  },
  {
    id: 4,
    title: "Odbiór sprawnego auta",
    description: "Informujemy Cię, gdy samochód jest gotowy. Odbierasz w pełni sprawne auto z pisemną gwarancją.",
    icon: <Car className="h-6 w-6 text-white" />
  }
];

export default function Process() {
  return (
    <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
      
      {/* Subtelne tło w tle, żeby nie było zupełnie płasko */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-primary/20 via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Nagłówek */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl mb-4 text-white">
            Prosty proces, <span className="text-brand-primary">brak stresu</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Wiemy, że naprawa auta to nic przyjemnego. Dlatego nasz proces zaprojektowaliśmy tak, aby był dla Ciebie maksymalnie przejrzysty i komfortowy.
          </p>
        </div>

        {/* Kroki procesu */}
        <div className="relative">
          
          {/* Linia łącząca kroki (widoczna tylko na większych ekranach) */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-800" aria-hidden="true">
            <div className="absolute top-0 left-0 h-full bg-brand-primary w-full opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((step, index) => (
              <div key={step.id} className="relative pt-4 md:pt-0">
                
                {/* Ikona z numerem */}
                <div className="flex flex-col items-center md:items-start relative">
                  <div className="z-10 bg-brand-primary w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 mb-6 border-4 border-brand-dark relative">
                    {step.icon}
                    {/* Mały numerek w rogu ikony */}
                    <div className="absolute -top-3 -right-3 bg-white text-brand-dark font-bold w-8 h-8 rounded-full flex items-center justify-center border-4 border-brand-dark text-sm">
                      {step.id}
                    </div>
                  </div>
                  
                  {/* Teksty */}
                  <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold mb-2 text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}