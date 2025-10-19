import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="w-16 h-px bg-amber-600 mx-auto mb-6"></div>
            <h2 className="font-serif text-5xl text-stone-900 mb-4">Contact</h2>
            <div className="w-16 h-px bg-amber-600 mx-auto mt-6"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-white p-8 shadow-xl h-full">
              <h3 className="font-serif text-2xl text-stone-900 mb-8">Nous Contacter</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">Adresse</h4>
                    <p className="text-stone-600 font-light">
                      45 Avenue des Champs-Élysées<br />
                      75008 Paris, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">Téléphone</h4>
                    <p className="text-stone-600 font-light">+33 1 42 65 78 90</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">Email</h4>
                    <p className="text-stone-600 font-light">contact@ledelice.fr</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">Horaires</h4>
                    <p className="text-stone-600 font-light">
                      Mardi - Samedi<br />
                      Déjeuner : 12h00 - 14h30<br />
                      Dîner : 19h00 - 22h30<br />
                      <span className="text-amber-700 mt-2 inline-block">Fermé dimanche et lundi</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] md:h-auto">
            <div className="relative w-full h-full bg-stone-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2919364795647!2d2.3082033!3d48.8698677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec70fb1d8f%3A0x40b82c3688c9460!2sChamps-%C3%89lys%C3%A9es%2C%2075008%20Paris!5e0!3m2!1sen!2sfr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="shadow-xl"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="font-serif text-2xl text-stone-900 mb-4">Le Délice</p>
            <p className="text-stone-600 font-light mb-8">
              Une expérience gastronomique d'exception
            </p>
            <p className="text-stone-500 text-sm">
              © 2024 Le Délice. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
