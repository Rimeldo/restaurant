import { Award, ChefHat, Wine, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: ChefHat,
      title: 'Chef Étoilé',
      description: 'Notre chef, formé dans les plus grandes maisons parisiennes'
    },
    {
      icon: Wine,
      title: 'Cave Exceptionnelle',
      description: 'Une sélection de plus de 300 références de vins français'
    },
    {
      icon: Award,
      title: 'Récompenses',
      description: 'Reconnu par les guides gastronomiques prestigieux'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Un engagement quotidien pour l\'excellence culinaire'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="w-16 h-px bg-amber-600 mx-auto mb-6"></div>
            <h2 className="font-serif text-5xl text-stone-900 mb-4">Notre Histoire</h2>
            <div className="w-16 h-px bg-amber-600 mx-auto mt-6"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-lg text-stone-700 leading-relaxed mb-6 font-light">
              Depuis 1985, <span className="font-serif italic text-amber-700">Le Délice</span> incarne l'excellence
              de la gastronomie française. Notre établissement célèbre les saveurs authentiques et les techniques
              culinaires ancestrales, tout en embrassant une créativité contemporaine.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed mb-6 font-light">
              Chaque plat est une œuvre d'art, préparé avec des ingrédients soigneusement sélectionnés auprès
              de producteurs locaux et de terroirs d'exception. Notre philosophie : sublimer le produit dans
              le respect de la tradition.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed font-light">
              Dans un cadre élégant et intimiste, nous vous invitons à vivre une expérience gastronomique
              qui éveillera tous vos sens.
            </p>
          </div>

          <div className="relative h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-stone-200 transform rotate-3"></div>
            <img
              src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Restaurant interior"
              className="absolute inset-0 w-full h-full object-cover shadow-2xl"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-50 rounded-full mb-6 group-hover:bg-amber-100 transition-colors">
                <feature.icon className="w-10 h-10 text-amber-700" />
              </div>
              <h3 className="font-serif text-xl text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 font-light leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
