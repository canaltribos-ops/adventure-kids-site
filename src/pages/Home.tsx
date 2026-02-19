import Header from '@/components/Header';
import Hero from '@/components/Hero';
import LogoShowcase from '@/components/LogoShowcase';
import Casas from '@/components/Casas';
import GaleriaInstagram from '@/components/GaleriaInstagram';
import Contato from '@/components/Contato';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <LogoShowcase />
        <Casas />
        <GaleriaInstagram />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
