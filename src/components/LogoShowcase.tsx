export default function LogoShowcase() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-adventure-blue via-blue-800 to-adventure-blue">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Logo Grande */}
          <div className="flex-shrink-0 animate-fade-in">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663349711039/WvmtAsMlAdiDDpyh.jpg"
              alt="Adventure Kids Logo"
              className="h-48 w-auto object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-300"
            />
          </div>

          {/* Texto Descritivo */}
          <div className="text-white space-y-6 max-w-lg animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-display leading-tight">
              Adventure Kids
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Há mais de 20 anos, transformamos sonhos em realidade! Nosso mascote carismático e nossas três casas incríveis são sinônimo de diversão, segurança e qualidade.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-adventure-yellow rounded-full"></div>
                <span>Desde 2004</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-adventure-coral rounded-full"></div>
                <span>3 Casas Incríveis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
