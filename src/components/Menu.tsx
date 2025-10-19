import { useState } from 'react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('entrées');

  const menuItems = {
    entrées: [
      {
        name: 'Foie Gras de Canard Maison',
        description: 'Accompagné de chutney de figues et pain brioché toasté',
        price: '28€'
      },
      {
        name: 'Tartare de Saint-Jacques',
        description: 'Caviar osciètre, émulsion citronnée et pousses de shiso',
        price: '32€'
      },
      {
        name: 'Velouté de Homard',
        description: 'Crème légère, brunoise de légumes et tuile de parmesan',
        price: '24€'
      },
      {
        name: 'Escargots de Bourgogne',
        description: 'Beurre persillé à l\'ail, feuilletage croustillant',
        price: '22€'
      }
    ],
    plats: [
      {
        name: 'Turbot Sauvage Rôti',
        description: 'Purée de céleri-rave, jus de crustacés et légumes de saison',
        price: '48€'
      },
      {
        name: 'Magret de Canard du Périgord',
        description: 'Cuisson rosée, gratin dauphinois et sauce aux cèpes',
        price: '42€'
      },
      {
        name: 'Côte de Bœuf Charolais',
        description: 'Pour deux personnes, pommes Pont-Neuf et sauce béarnaise',
        price: '85€'
      },
      {
        name: 'Ris de Veau Doré',
        description: 'Morilles fraîches, asperges vertes et jus de veau corsé',
        price: '45€'
      },
      {
        name: 'Homard Bleu Breton',
        description: 'Cuisson vapeur, beurre blanc au champagne et légumes croquants',
        price: '58€'
      }
    ],
    desserts: [
      {
        name: 'Soufflé au Grand Marnier',
        description: 'Préparation à la minute, glace vanille Bourbon',
        price: '18€'
      },
      {
        name: 'Tarte Tatin Maison',
        description: 'Pommes caramélisées, glace caramel beurre salé',
        price: '16€'
      },
      {
        name: 'Millefeuille Vanille',
        description: 'Crème pâtissière légère, caramel au beurre salé',
        price: '15€'
      },
      {
        name: 'Assiette de Fromages Affinés',
        description: 'Sélection du maître fromager, confiture de saison',
        price: '19€'
      }
    ]
  };

  const categories = [
    { id: 'entrées', label: 'Entrées' },
    { id: 'plats', label: 'Plats' },
    { id: 'desserts', label: 'Desserts' }
  ];

  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="w-16 h-px bg-amber-600 mx-auto mb-6"></div>
            <h2 className="font-serif text-5xl text-stone-900 mb-4">Notre Carte</h2>
            <div className="w-16 h-px bg-amber-600 mx-auto mt-6"></div>
          </div>
          <p className="text-stone-600 mt-6 text-lg font-light">
            Une cuisine qui célèbre les saisons et les terroirs français
          </p>
        </div>

        <div className="flex justify-center space-x-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-8 py-3 text-sm uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-stone-700 hover:bg-stone-100'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="bg-white p-8 md:p-12 shadow-xl">
          <div className="space-y-8">
            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
              <div key={index} className="border-b border-stone-200 last:border-0 pb-8 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-2xl text-stone-900">{item.name}</h3>
                  <span className="font-serif text-2xl text-amber-700 ml-4">{item.price}</span>
                </div>
                <p className="text-stone-600 font-light leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-stone-500 text-sm font-light italic">
            Menu dégustation disponible sur demande • Accords mets et vins suggérés par notre sommelier
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
