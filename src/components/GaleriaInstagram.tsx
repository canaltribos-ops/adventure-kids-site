import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function GaleriaInstagram() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  // 6 primeiras postagens do Instagram da Adventure Kids
  const posts = [
    {
      id: '1',
      caption: 'Diversão garantida! 🎉🎈 Venha celebrar com a gente!',
      mediaUrl: 'https://www.instagram.com/p/DUWa5pkkYD3/?img_index=5',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    },
    {
      id: '2',
      caption: 'Momentos inesquecíveis na Adventure Kids 💕',
      mediaUrl: 'https://www.instagram.com/p/DUT_TO7kTIT/?img_index=2',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    },
    {
      id: '3',
      caption: 'Crianças felizes, pais felizes! 😊🎊',
      mediaUrl: 'https://www.instagram.com/p/DUTMirWDVN9/?img_index=4',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    },
    {
      id: '4',
      caption: 'Festas que marcam para sempre! 🚀✨',
      mediaUrl: 'https://www.instagram.com/p/DKew-4FMG1e/?img_index=13',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    },
    {
      id: '5',
      caption: 'Brincadeiras, risadas e muita alegria! 🎈🎉',
      mediaUrl: 'https://www.instagram.com/p/DByybmVOHyN/?img_index=1',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    },
    {
      id: '6',
      caption: 'Sua festa merece ser especial! 💫🎂',
      mediaUrl: 'https://www.instagram.com/p/C-a4NiEuK1l/?img_index=5',
      permalink: 'https://instagram.com/adventurekidsfestas/'
    }
  ];

  const nextSlide = () => {
    setImageLoaded(false);
    setCurrentIndex((prev) => (prev + 1) % posts.length);
  };

  const prevSlide = () => {
    setImageLoaded(false);
    setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  const currentPost = useMemo(() => posts[currentIndex], [currentIndex]);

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

        <div className="relative bg-gray-200 rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative h-96 md:h-96 bg-gray-200">
            {currentPost?.mediaUrl ? (
              <>
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-200 z-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-adventure-blue"></div>
                  </div>
                )}
                <img
                  src={currentPost.mediaUrl}
                  alt={currentPost.caption || 'Foto da Adventure Kids'}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                />
              </>
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-adventure-dark opacity-50">Imagem não disponível</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-adventure-blue via-transparent to-transparent opacity-40"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl md:text-3xl font-display text-white line-clamp-2">
                {currentPost?.caption || 'Momento Especial'}
              </h3>
              <p className="text-white text-sm mt-2">
                Foto {currentIndex + 1} de {posts.length}
              </p>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-opacity-100 text-adventure-blue p-3 rounded-full transition-all duration-300 shadow-lg"
            aria-label="Foto anterior"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-80 hover:bg-opacity-100 text-adventure-blue p-3 rounded-full transition-all duration-300 shadow-lg"
            aria-label="Próxima foto"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          {posts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setImageLoaded(false);
                setCurrentIndex(idx);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-adventure-blue w-8'
                  : 'bg-gray-300 hover:bg-adventure-yellow'
              }`}
              aria-label={`Ir para foto ${idx + 1}`}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.instagram.com/adventurekidsfestas/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-adventure-coral to-adventure-yellow text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Siga no Instagram
            <span>@adventurekidsfestas</span>
          </a>
        </div>
      </div>
    </section>
  );
}
