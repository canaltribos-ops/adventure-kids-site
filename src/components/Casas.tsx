import { Users, Wind, Cake, Smile } from 'lucide-react';

interface CasaProps {
  numero: number;
  capacidade: string;
  imagem: string;
  features: string[];
}

function CasaCard({ numero, capacidade, imagem, features }: CasaProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
      <div className="relative h-64 overflow-hidden">
        <img
          src={imagem}
          alt={`Casa ${numero}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-adventure-blue to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-3xl font-display text-white">CASA {numero}</h3>
        </div>
        <div className="absolute top-4 right-4 bg-adventure-yellow text-adventure-blue px-4 py-2 rounded-full font-bold text-sm">
          CASA {numero}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-adventure-coral font-semibold">
          <Users size={20} />
          <span>{capacidade}</span>
        </div>

        <div className="space-y-3">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-adventure-yellow rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-adventure-dark text-sm">{feature}</span>
            </div>
          ))}
        </div>

        <button className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-adventure-blue to-blue-900 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
          Agendar Visita
        </button>
      </div>
    </div>
  );
}

export default function Casas() {
  const casas = [
    {
      numero: 1,
      capacidade: '80 a 250 convidados',
      imagem: 'https://www.instagram.com/p/DL7cDr_xeil/?img_index=1',
      features: [
        'Ambiente climatizado',
        'Decoração temática',
        'Banheiros (feminino e masculino)',
        'Fraldário',
        'Lanchonete',
        'Sala VIP para aniversariante',
        'Brinquedos para todas as idades',
        'Trenzinho exclusivo',
        'Estacionamento próprio'
      ]
    },
    {
      numero: 2,
      capacidade: '70 a 250 convidados',
      imagem: 'https://www.instagram.com/p/DRIJhAygfY3/',
      features: [
        'Ambiente climatizado',
        'Decoração temática diferenciada',
        'Banheiros (feminino e masculino)',
        'Fraldário',
        'Lanchonete',
        'Sala VIP para aniversariante',
        'Brinquedos para todas as idades',
        'Trenzinho exclusivo',
        'Estacionamento próprio'
      ]
    },
    {
      numero: 3,
      capacidade: '50 a 120 convidados',
      imagem: 'https://www.facebook.com/photo.php?fbid=936185128551776&set=pb.100064808913650.-2207520000&type=3',
      features: [
        'Ambiente climatizado',
        'Decoração temática',
        'Banheiros (feminino e masculino)',
        'Fraldário',
        'Lanchonete',
        'Sala VIP para aniversariante',
        'Brinquedos para todas as idades',
        'Estacionamento próprio',
        'Perfeita para grupos menores'
      ]
    }
  ];

  return (
    <section id="casas" className="py-20 md:py-32 bg-adventure-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-display text-adventure-blue">
            Conheça Nossas <span className="text-adventure-coral">Três Casas</span>
          </h2>
          <p className="text-lg text-adventure-dark opacity-80 max-w-2xl mx-auto">
            Três espaços independentes, sofisticados e totalmente equipados, tudo em um só endereço, bem no coração de Nova Iguaçu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {casas.map((casa) => (
            <CasaCard
              key={casa.numero}
              numero={casa.numero}
              capacidade={casa.capacidade}
              imagem={casa.imagem}
              features={casa.features}
            />
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <Wind className="w-8 h-8 text-adventure-blue mx-auto mb-3" />
            <h3 className="font-semibold text-adventure-blue mb-1">Climatizado</h3>
            <p className="text-sm text-adventure-dark opacity-70">Conforto em todas as estações</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <Cake className="w-8 h-8 text-adventure-coral mx-auto mb-3" />
            <h3 className="font-semibold text-adventure-blue mb-1">Lanchonete</h3>
            <p className="text-sm text-adventure-dark opacity-70">Opções deliciosas</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <Smile className="w-8 h-8 text-adventure-yellow mx-auto mb-3" />
            <h3 className="font-semibold text-adventure-blue mb-1">Diversão</h3>
            <p className="text-sm text-adventure-dark opacity-70">Brinquedos para todas as idades</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-adventure-blue mb-1">Espaço VIP</h3>
            <p className="text-sm text-adventure-dark opacity-70">Para o aniversariante</p>
          </div>
        </div>
      </div>
    </section>
  );
}
