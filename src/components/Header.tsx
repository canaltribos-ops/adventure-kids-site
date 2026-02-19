import { useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-adventure-yellow">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663349711039/WvmtAsMlAdiDDpyh.jpg"
              alt="Adventure Kids Logo"
              className="h-16 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-display text-adventure-blue">Adventure Kids</h1>
              <p className="text-xs text-adventure-coral">Casa de Festas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-adventure-dark hover:text-adventure-blue transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('casas')}
              className="text-adventure-dark hover:text-adventure-blue transition-colors font-medium"
            >
              Nossas Casas
            </button>
            <button
              onClick={() => scrollToSection('galeria')}
              className="text-adventure-dark hover:text-adventure-blue transition-colors font-medium"
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-adventure-dark hover:text-adventure-blue transition-colors font-medium"
            >
              Contato
            </button>
          </nav>

          {/* Contact Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+5521276814874"
              className="flex items-center gap-2 px-4 py-2 bg-adventure-blue text-white rounded-lg hover:bg-blue-900 transition-colors font-medium text-sm"
            >
              <Phone size={18} />
              <span className="hidden lg:inline">Ligar</span>
            </a>
            <a
              href="https://wa.me/5521276814874"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-adventure-coral text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
            >
              <MessageCircle size={18} />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-adventure-gray rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-adventure-gray pt-4 space-y-3">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left px-4 py-2 text-adventure-dark hover:bg-adventure-gray rounded-lg transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('casas')}
              className="block w-full text-left px-4 py-2 text-adventure-dark hover:bg-adventure-gray rounded-lg transition-colors font-medium"
            >
              Nossas Casas
            </button>
            <button
              onClick={() => scrollToSection('galeria')}
              className="block w-full text-left px-4 py-2 text-adventure-dark hover:bg-adventure-gray rounded-lg transition-colors font-medium"
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="block w-full text-left px-4 py-2 text-adventure-dark hover:bg-adventure-gray rounded-lg transition-colors font-medium"
            >
              Contato
            </button>
            <div className="flex gap-2 pt-2">
              <a
                href="tel:+5521276814874"
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-adventure-blue text-white rounded-lg hover:bg-blue-900 transition-colors font-medium text-sm"
              >
                <Phone size={16} />
                Ligar
              </a>
              <a
                href="https://wa.me/5521276814874"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-adventure-coral text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
