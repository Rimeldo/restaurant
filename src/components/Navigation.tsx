import { useState, useEffect } from 'react';
import { UtensilsCrossed } from 'lucide-react';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <UtensilsCrossed className={`w-8 h-8 ${scrolled ? 'text-amber-700' : 'text-white'} transition-colors`} />
            <span className={`text-2xl font-serif ${scrolled ? 'text-stone-900' : 'text-white'} transition-colors`}>Le Délice</span>
          </div>

          <div className="hidden md:flex space-x-8">
            {['À Propos', 'Menu', 'Galerie', 'Réservation', 'Contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => scrollToSection(['about', 'menu', 'gallery', 'reservation', 'contact'][index])}
                className={`text-sm uppercase tracking-wider transition-colors hover:text-amber-600 ${scrolled ? 'text-stone-700' : 'text-white'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
