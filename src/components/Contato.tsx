import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react';

export default function Contato() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-adventure-blue text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-display">
            Entre em <span className="text-adventure-yellow">Contato</span>
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Estamos ansiosos pela sua visita! Fale conosco e agende uma visita ou solicite seu orçamento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="text-adventure-yellow" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Localização</h3>
                <p className="opacity-80">Av. Dr. Luiz Guimarães, 669 - Centro</p>
                <p className="opacity-80">Nova Iguaçu - RJ, 26215-531</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-adventure-yellow" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Telefone</h3>
                <a href="tel:+5521276814874" className="opacity-80 hover:opacity-100 transition-opacity">
                  (21) 2768-1874
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-adventure-yellow" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Email</h3>
                <a href="mailto:adventurekidsfestas@hotmail.com" className="opacity-80 hover:opacity-100 transition-opacity">
                  adventurekidsfestas@hotmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="text-adventure-yellow" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Horário</h3>
                <p className="opacity-80">Aberto todos os dias</p>
                <p className="opacity-80">Consulte disponibilidade</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm border border-white border-opacity-20">
              <h3 className="text-2xl font-display mb-4">Solicite um Orçamento</h3>
              <p className="opacity-80 mb-6">
                Envie uma mensagem pelo WhatsApp e nossa equipe responderá em breve com todas as informações que você precisa.
              </p>
              <a
                href="https://wa.me/5521276814874"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-adventure-yellow text-adventure-blue rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <MessageCircle size={20} />
                Enviar Mensagem
              </a>
            </div>

            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm border border-white border-opacity-20">
              <h3 className="text-2xl font-display mb-4">Siga Nossas Redes</h3>
              <p className="opacity-80 mb-6">
                Acompanhe nossas postagens e veja as festas mais incríveis!
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/AdventureKidsCasaDeFestas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition-all duration-300"
                  title="Facebook"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://www.instagram.com/adventurekidsfestas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-adventure-yellow bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition-all duration-300"
                  title="Instagram"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mapa estático */}
        <div className="bg-white bg-opacity-10 rounded-2xl overflow-hidden backdrop-blur-sm border border-white border-opacity-20">
          <img
            src="https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/-43.44131,-22.75,14,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycW1yd3pqOHZ4YjYifQ.rJcFIG214AriISLbB6B6MA"
            alt="Localização Adventure Kids - Av. Dr. Luiz Guimarães, 669, Nova Iguaçu"
            className="w-full h-96 object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
