import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-30"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6">
        <div className="mb-8 inline-block">
          <div className="w-24 h-px bg-amber-500 mx-auto mb-8"></div>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl mb-6 tracking-tight">Le Délice</h1>

        <p className="text-xl md:text-2xl mb-4 font-light tracking-widest uppercase text-amber-200">
          Cuisine Française Raffinée
        </p>

        <p className="text-base md:text-lg max-w-2xl mx-auto mb-12 text-stone-300 font-light leading-relaxed">
          Une expérience gastronomique inoubliable au cœur de la tradition française
        </p>

        <button
          onClick={scrollToNext}
          className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:shadow-2xl hover:scale-105"
        >
          Découvrir
        </button>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce cursor-pointer"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
