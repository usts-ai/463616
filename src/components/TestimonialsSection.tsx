import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      quote: "PARTNEXX a complètement transformé notre approche marketing. Nous avons trouvé des influenceurs parfaitement alignés avec nos valeurs et notre audience, et notre ROI a augmenté de 236% sur la dernière campagne.",
      author: "Sophie Martin",
      position: "Directrice Marketing, Beauté Éco",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
      logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      quote: "En tant qu'influenceur, PARTNEXX me permet de travailler avec des marques qui partagent réellement mes valeurs. La plateforme gère tous les aspects administratifs et je peux me concentrer sur la création de contenu authentique.",
      author: "Thomas Durand",
      position: "Influenceur Lifestyle, 450K abonnés",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
      logo: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      quote: "La technologie de matching de PARTNEXX est incroyablement précise. Nous avons pu découvrir des micro-influenceurs qui connaissent parfaitement notre niche, avec des taux d'engagement bien supérieurs à nos attentes.",
      author: "Claire Dubois",
      position: "CEO, TechStart Solutions",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
      logo: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    }
  ];

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ils ont 
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"> transformé </span> 
            leurs collaborations
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Découvrez comment PARTNEXX aide les marques et les influenceurs à atteindre de nouveaux sommets
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Background decoration */}
          <motion.div 
            className="absolute -top-10 -left-10 w-40 h-40 bg-purple-200 rounded-full opacity-30 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute -bottom-10 -right-10 w-60 h-60 bg-blue-200 rounded-full opacity-40 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />

          {/* Testimonial card */}
          <motion.div 
            className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden"
            key={currentTestimonial}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600" />
            
            <svg className="w-16 h-16 text-indigo-100 absolute top-8 left-8" viewBox="0 0 100 100" fill="currentColor">
              <path d="M30.7 42c0 6.1 12.6 7 12.6 22 0 11-7.9 19.2-18.9 19.2C12.7 83.1 5 72.6 5 61.5c0-19.2 18-44.6 29.2-44.6 2.8 0 7.9 2 7.9 5.4S30.7 31.6 30.7 42zM82.4 42c0 6.1 12.6 7 12.6 22 0 11-7.9 19.2-18.9 19.2-11.8 0-19.5-10.5-19.5-21.6 0-19.2 18-44.6 29.2-44.6 2.8 0 7.9 2 7.9 5.4S82.4 31.6 82.4 42z" />
            </svg>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center mb-8">
                <img 
                  src={testimonials[currentTestimonial].logo}
                  alt="Logo entreprise"
                  className="w-16 h-16 rounded-full object-cover border-4 border-gray-100 shadow-md"
                />
                <div className="mt-4 md:mt-0 md:ml-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="text-xl md:text-2xl font-medium mb-8 leading-relaxed text-gray-800">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              <div className="flex items-center">
                <img 
                  src={testimonials[currentTestimonial].avatar} 
                  alt={testimonials[currentTestimonial].author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
                />
                <div className="ml-4">
                  <p className="font-bold">{testimonials[currentTestimonial].author}</p>
                  <p className="text-gray-600">{testimonials[currentTestimonial].position}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation buttons */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentTestimonial ? "bg-blue-600 w-8" : "bg-gray-300"
                }`}
                aria-label={`Témoignage ${idx + 1}`}
              />
            ))}
          </div>

          {/* Arrow navigation */}
          <div className="flex justify-between absolute top-1/2 left-0 right-0 transform -translate-y-1/2 px-4 z-20">
            <motion.button
              onClick={handlePrev}
              className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Témoignage précédent"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            <motion.button
              onClick={handleNext}
              className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Témoignage suivant"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "10K+", label: "Utilisateurs actifs", color: "from-blue-400 to-blue-600" },
            { number: "1.5M", label: "Collaborations réalisées", color: "from-purple-400 to-purple-600" },
            { number: "95%", label: "Taux de satisfaction", color: "from-indigo-400 to-indigo-600" },
            { number: "2.4x", label: "ROI moyen", color: "from-blue-400 to-purple-600" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className={`w-16 h-2 bg-gradient-to-r ${stat.color} rounded-full mx-auto mb-4`} />
              <h3 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.number}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
