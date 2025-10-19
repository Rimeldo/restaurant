import { Wine, UtensilsCrossed, Clock, MapPin, Phone, Award, ChefHat } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Reservation />
      <Contact />
    </div>
  );
}

export default App;
