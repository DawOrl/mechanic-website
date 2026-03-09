// src/components/layout/Navbar.tsx
import Link from 'next/link';
import { Phone, Wrench } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo / Nazwa */}
          <Link href="/" className="flex items-center gap-2">
            <Wrench className="h-8 w-8 text-brand-primary" />
            <span className="font-bold text-2xl text-brand-dark tracking-tight">
              Zbychu<span className="text-brand-primary">Garage</span>
            </span>
          </Link>

          {/* Linki nawigacyjne (ukryte na małych ekranach dla uproszczenia) */}
          <div className="hidden md:flex space-x-8">
            <Link href="#uslugi" className="text-gray-600 hover:text-brand-primary font-medium transition">Usługi</Link>
            <Link href="#o-nas" className="text-gray-600 hover:text-brand-primary font-medium transition">O nas</Link>
            <Link href="#opinie" className="text-gray-600 hover:text-brand-primary font-medium transition">Opinie</Link>
          </div>

          {/* Przycisk CTA (Call to Action) */}
          <a 
            href="tel:+48123456789" 
            className="flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/30"
          >
            <Phone className="h-5 w-5" />
            <span className="hidden sm:inline">500 123 456</span>
          </a>

        </div>
      </div>
    </nav>
  );
}