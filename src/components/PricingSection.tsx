import React from 'react';
import { motion } from 'framer-motion';

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: "Démarrage",
      price: "0",
      description: "Parfait pour découvrir la plateforme",
      features: [
        "1 profil utilisateur",
        "5 recherches de matching par mois",
        "Accès aux statistiques basiques",
        "Support par email",
        "1 projet de collaboration simultané"
      ],
      highlighted: false,
      color: "blue"
    },
    {
      name: "Professionnel",
      price: "49",
      description: "Pour les influenceurs et marques en croissance",
      features: [
        "3 profils utilisateurs",
        "50 recherches de matching par mois",
        "Analytics avancés",
        "Support prioritaire",
        "10 projets de collaboration simultanés",
        "Contrats personnalisables"
      ],
      highlighted: true,
      color: "purple"
    },
    {
      name: "Entreprise",
      price: "199",
      description: "Pour les équipes et agences",
      features: [
        "Profils utilisateurs illimités",
        "Recherches de matching illimitées",
        "Analytics avancés et exports",
        "Support dédié 24/7",
        "Projets illimités",
        "API privée",
        "Fonctionnalités personnalisables"
      ],
      highlighted: false,
      color: "indigo"
    }
  ];

  return (
    <section className="py-24 bg-white" id="tarifs">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Des tarifs adaptés à
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"> vos besoins</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Choisissez l'offre qui correspond à votre activité et évoluez en toute simplicité
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row justify-center gap-8 mt-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`w-full lg:w-1/3 max-w-md mx-auto rounded-2xl overflow-hidden ${
                plan.highlighted 
                  ? 'border-2 border-purple-500 shadow-xl relative scale-105' 
                  : 'border border-gray-200 shadow-lg'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                y: -10, 
                transition: { duration: 0.3 } 
              }}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-1 text-sm font-medium">
                  Recommandé
                </div>
              )}
              <div className={`p-8 ${plan.highlighted ? 'pt-12' : 'pt-8'}`}>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold">{plan.price}€</span>
                  <span className="text-gray-500 ml-1">/mois</span>
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <motion.button 
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl'
                      : `bg-${plan.color}-50 text-${plan.color}-700 hover:bg-${plan.color}-100 border border-${plan.color}-200`
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {plan.highlighted ? 'Commencer maintenant' : 'Choisir ce plan'}
                </motion.button>
              </div>
              <div className="bg-gray-50 p-8 border-t border-gray-200">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className={`w-5 h-5 mr-2 text-${plan.color}-500 mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-gray-600 mb-6">
            Des besoins spécifiques ? Contactez notre équipe pour une offre sur mesure adaptée à vos exigences particulières.
          </p>
          <button className="px-8 py-3 border-2 border-blue-500 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors">
            Contactez-nous
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
