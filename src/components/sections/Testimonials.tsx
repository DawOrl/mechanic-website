// src/components/sections/Testimonials.tsx
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Michał Kowalski",
    car: "Audi A4 B8",
    content: "Świetny warsztat! Diagnoza postawiona w 15 minut, naprawa zrobiona tego samego dnia. W końcu mechanik, który nie naciąga na niepotrzebne koszty. Zdecydowanie polecam.",
    rating: 5
  },
  {
    id: 2,
    name: "Anna Nowak",
    car: "Toyota Yaris",
    content: "Przyjechałam z awarią klimatyzacji tuż przed wakacjami. Panowie uwinęli się błyskawicznie, wytłumaczyli co było nie tak i pokazali stare części. Bardzo profesjonalne podejście.",
    rating: 5
  },
  {
    id: 3,
    name: "Tomasz Wiśniewski",
    car: "Ford Focus",
    content: "Korzystam z ich usług od 3 lat (głównie wymiany oleju i klocków, raz grubsza sprawa z rozrządem). Zawsze terminowo, uczciwie i w dobrych cenach. Nie szukam już nikogo innego.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="opinie" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Nagłówek sekcji */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl mb-4">
            Co mówią o nas <span className="text-brand-primary">klienci?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Naszą najlepszą wizytówką są zadowoleni kierowcy. Zobacz opinie osób, które powierzyły nam swoje samochody.
          </p>
        </div>

        {/* Siatka z opiniami */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative mt-6"
            >
              {/* Ikona cudzysłowu wyciągnięta na górę karty */}
              <div className="absolute -top-6 left-8 bg-brand-primary w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Quote className="h-5 w-5 text-white fill-current" />
              </div>

              {/* Gwiazdki ocen */}
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Treść opinii */}
              <p className="text-gray-600 italic mb-6 leading-relaxed">
                &quot;{review.content}&quot;
              </p>

              {/* Autor opinii */}
              <div className="mt-auto border-t border-gray-100 pt-4">
                <h4 className="font-bold text-brand-dark">{review.name}</h4>
                <p className="text-sm text-gray-500">{review.car}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dodatkowy przycisk zachęcający do zostawienia opinii lub pokazujący np. widget Google */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full border border-gray-200 shadow-sm text-sm font-medium text-gray-700">
            <span className="flex text-yellow-400">
              <Star className="h-4 w-4 fill-current" />
            </span>
            Średnia ocen 4.9/5 na podstawie 150+ opinii w Google
          </div>
        </div>

      </div>
    </section>
  );
}