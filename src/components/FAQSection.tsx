import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick, index }) => {
  return (
    <motion.div
      className={`border-b border-gray-200 py-5 ${isOpen ? 'bg-blue-50 rounded-lg px-4 -mx-4' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <button
        className="flex justify-between items-center w-full text-left focus:outline-none"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <h3 className={`text-lg font-medium ${isOpen ? 'text-blue-600' : 'text-gray-900'}`}>
          {question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`w-6 h-6 flex items-center justify-center rounded-full ${isOpen ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const faqs = [
    {
      question: "Qu'est-ce que PARTNEXX et comment ça fonctionne ?",
      answer: "PARTNEXX est une plateforme SAAS qui met en relation les influenceurs et les entreprises grâce à un algorithme de matching intelligent. Les deux parties créent leur profil, définissent leurs préférences et notre technologie suggère les meilleurs partenariats potentiels selon plus de 50 critères d'analyse."
    },
    {
      question: "Comment suis-je rémunéré en tant qu'influenceur ?",
      answer: "Les influenceurs sont rémunérés directement via notre système de paiement sécurisé. Une fois la collaboration terminée et approuvée par l'entreprise, le paiement est débloqué automatiquement. Vous pouvez suivre vos revenus et historique de paiement dans votre tableau de bord."
    },
    {
      question: "Quels types d'entreprises utilisent PARTNEXX ?",
      answer: "Notre plateforme accueille des entreprises de toutes tailles - des startups aux multinationales - et de tous secteurs. Nous avons des partenaires dans la mode, la beauté, la technologie, la finance, l'alimentation, le voyage, le lifestyle et bien d'autres domaines."
    },
    {
      question: "Comment PARTNEXX assure-t-il la qualité des collaborations ?",
      answer: "Nous avons mis en place un système de notation bidirectionnelle où les influenceurs et les entreprises s'évaluent mutuellement après chaque collaboration. De plus, notre équipe vérifie manuellement les profils pour garantir leur authenticité et nous analysons les performances des campagnes pour optimiser les futurs matchings."
    },
    {
      question: "Quelle est la différence entre les différentes formules d'abonnement ?",
      answer: "Notre formule Démarrage gratuite vous permet de découvrir la plateforme avec des fonctionnalités limitées. Les formules Professionnel et Entreprise offrent davantage de fonctionnalités comme des recherches illimitées, des analyses avancées, un support prioritaire et des fonctionnalités personnalisables selon vos besoins spécifiques."
    },
    {
      question: "Comment sont protégées mes données sur PARTNEXX ?",
      answer: "La protection de vos données est notre priorité absolue. Nous utilisons un chiffrement de bout en bout, respectons scrupuleusement le RGPD, et n'utilisons vos informations que dans le cadre strict de nos services. Vous gardez le contrôle total sur vos données et pouvez les supprimer à tout moment."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Questions 
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"> fréquentes</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Tout ce que vous devez savoir sur PARTNEXX et notre façon de connecter marques et influenceurs
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
              index={index}
            />
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-gray-600 mb-4">Vous ne trouvez pas la réponse que vous cherchez ?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all">
            Contactez notre support
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
