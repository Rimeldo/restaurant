import { Calendar, Users, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Bonjour, je souhaite réserver une table au nom de ${formData.name} pour ${formData.guests} personne(s) le ${formData.date} à ${formData.time}.`;

    const whatsappUrl = `https://wa.me/33612345678?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="reservation" className="py-24 bg-stone-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="w-16 h-px bg-amber-600 mx-auto mb-6"></div>
            <h2 className="font-serif text-5xl mb-4">Réservation</h2>
            <div className="w-16 h-px bg-amber-600 mx-auto mt-6"></div>
          </div>
          <p className="text-stone-300 mt-6 text-lg font-light">
            Réservez votre table en quelques clics via WhatsApp
          </p>
        </div>

        <div className="bg-stone-800 p-8 md:p-12 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm uppercase tracking-wider text-stone-300 mb-3">
                Nom complet
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stone-900 border border-stone-700 text-white focus:outline-none focus:border-amber-600 transition-colors"
                placeholder="Votre nom"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-stone-300 mb-3">
                  <Calendar className="inline w-4 h-4 mr-2" />
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-stone-900 border border-stone-700 text-white focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm uppercase tracking-wider text-stone-300 mb-3">
                  <Clock className="inline w-4 h-4 mr-2" />
                  Heure
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-stone-900 border border-stone-700 text-white focus:outline-none focus:border-amber-600 transition-colors"
                >
                  <option value="">Sélectionner</option>
                  <option value="12:00">12:00</option>
                  <option value="12:30">12:30</option>
                  <option value="13:00">13:00</option>
                  <option value="13:30">13:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                  <option value="21:30">21:30</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm uppercase tracking-wider text-stone-300 mb-3">
                <Users className="inline w-4 h-4 mr-2" />
                Nombre de personnes
              </label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stone-900 border border-stone-700 text-white focus:outline-none focus:border-amber-600 transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'personne' : 'personnes'}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:shadow-2xl flex items-center justify-center space-x-3"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Réserver via WhatsApp</span>
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-stone-700 text-center">
            <p className="text-stone-400 text-sm font-light">
              En cliquant sur réserver, vous serez redirigé vers WhatsApp pour confirmer votre réservation.
            </p>
          </div>
        </div>

        <div className="mt-12 bg-amber-600/10 border border-amber-600/30 p-6 text-center">
          <p className="text-amber-200 font-light">
            <strong className="font-serif">Horaires d'ouverture :</strong> Mardi - Samedi : 12h00 - 14h30 & 19h00 - 22h30
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
