import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-20 pb-20 md:pt-32 md:pb-32">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-adventure-yellow opacity-10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-adventure-coral opacity-10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        {/* Logo em Destaque */}
        <div className="flex justify-center mb-12 animate-fade-in">
          <img
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663349711039/WvmtAsMlAdiDDpyh.jpg"
            alt="Adventure Kids Logo"
            className="h-40 w-auto object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-adventure-yellow bg-opacity-20 rounded-full">
                <Sparkles size={18} className="text-adventure-yellow" />
                <span className="text-sm font-semibold text-adventure-blue">Desde 2004</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display text-adventure-blue leading-tight">
                Transformando Sonhos em <span className="text-adventure-coral">Realidade</span>
              </h1>
              <p className="text-xl text-adventure-dark opacity-80 leading-relaxed">
                Bem-vindo ao Adventure Kids! Três espaços incríveis para celebrar os momentos mais especiais da sua família com segurança, diversão e muita magia.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('casas')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-adventure-blue to-blue-900 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Conheça Nossas Casas
                <ArrowRight size={20} />
              </button>
              <a
                href="https://wa.me/5521276814874"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 bg-adventure-coral text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Solicitar Orçamento
                <ArrowRight size={20} />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-adventure-gray">
              <div>
                <div className="text-3xl font-display text-adventure-blue">20+</div>
                <p className="text-sm text-adventure-dark opacity-70">Anos de Experiência</p>
              </div>
              <div>
                <div className="text-3xl font-display text-adventure-coral">3</div>
                <p className="text-sm text-adventure-dark opacity-70">Casas Incríveis</p>
              </div>
              <div>
                <div className="text-3xl font-display text-adventure-yellow">∞</div>
                <p className="text-sm text-adventure-dark opacity-70">Momentos Felizes</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-adventure-yellow to-adventure-coral opacity-20 rounded-3xl blur-2xl"></div>
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/2dBnHHNoI3C4GtpJnXTYw2/sandbox/Feaff94RG6FLaAtUdaXt6v-img-1_1771502250000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMmRCbkhITm9JM0M0R3RwSm5YVFl3Mi9zYW5kYm94L0ZlYWZmOTRSRzZGTGFBdFVkYVh0NnYtaW1nLTFfMTc3MTUwMjI1MDAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=IaNZDkqGGkUy6nYEVAF4OO6GcNJwMG6THJ9~YWcZr3-OgZGKI13qQw~ZPZo2JNfMuHtcYPc8BbBb3s9tQkr1~V6zhrQVMz4zlwFH9cYSZZXUCxfs~pqswpBgcwiC92f57o2z-oNiqZptitvM4aQ3w58Qd0pHVwWY7r43WYW8agvJmtqgZzSDWXhX387m0-DTFMgP9XW64P0xHwPndXBPyBG7~Df8P2oWOnIkNv9MELuw-~04awFC8w1VWCGlGOI6GsGkb5~rKth2CnVo~JYqL43Si0SLYkg-XgI7t4G5UoqArjjbqgEEWP0-GoZpn4n9HHmfdPPCip16VN7GK8SKFw__"
              alt="Adventure Kids - Crianças brincando"
              className="relative z-10 rounded-3xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
