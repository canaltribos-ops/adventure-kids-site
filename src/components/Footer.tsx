import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-adventure-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-lg mb-4">Adventure Kids</h3>
            <p className="text-gray-300 text-sm">
              Transformando sonhos em realidade desde 2004. Três espaços incríveis para celebrar os momentos mais especiais da sua família.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-adventure-yellow transition-colors">Início</a></li>
              <li><a href="#casas" className="hover:text-adventure-yellow transition-colors">Nossas Casas</a></li>
              <li><a href="#galeria" className="hover:text-adventure-yellow transition-colors">Galeria</a></li>
              <li><a href="#contato" className="hover:text-adventure-yellow transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/AdventureKidsCasaDeFestas"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition-all duration-300"
              >
                f
              </a>
              <a
                href="https://www.instagram.com/adventurekidsfestas/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition-all duration-300"
              >
                @
              </a>
              <a
                href="https://wa.me/5521276814874"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition-all duration-300"
              >
                W
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center gap-2">
            Feito com <Heart size={16} className="text-adventure-coral" /> para as crianças e famílias de Nova Iguaçu
          </p>
          <p className="mt-2">© 2004-{new Date().getFullYear()} Adventure Kids Casa de Festas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
