import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Galeria() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const imagens = [
    {
      url: 'https://images.unsplash.com/photo-1599027528406-245d50f886da?w=1200&h=800&fit=crop',
      titulo: 'Crianças Brincando'
    },
    {
      url: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&h=800&fit=crop',
      titulo: 'Casa 1 - Sala VIP'
    },
    {
      url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=800&fit=crop',
      titulo: 'Casa 2 - Área de Diversão'
    },
    {
      url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=800&fit=crop',
      titulo: 'Momentos Felizes'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % imagens.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + imagens.length) % imagens.length);
  };

  return (
    <section id="galeria" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-display text-adventure-blue">
            Galeria de <span className="text-adventure-coral">Momentos</span>
          </h2>
          <p className="text-lg text-adventure-dark opacity-80 max-w-2xl mx-auto">
            Veja os momentos mágicos que criamos em cada festa. Cada foto conta uma história de alegria e diversão!
          </p>
        </div>

        <div className="relative bg-adventure-gray rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-96 md:h-96">
            <img
              src={imagens[currentIndex].url}
              alt={imagens[currentIndex].titulo}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-adventure-blue via-transparent to-transparent opacity-40"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl md:text-3xl font-display text-white">{imagens[currentIndex].titulo}</h3>
              <p className="text-white text-sm mt-2">Foto {currentIndex + 1} de {imagens.length}</p>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-opacity-100 text-adventure-blue p-3 rounded-full transition-all duration-300 shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-opacity-100 text-adventure-blue p-3 rounded-full transition-all duration-300 shadow-lg"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {imagens.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-adventure-blue w-8'
                  : 'bg-adventure-gray hover:bg-adventure-yellow'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
