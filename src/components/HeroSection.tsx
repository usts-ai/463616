import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-blue-300/20 to-purple-300/20"
            style={{
              width: `${Math.random() * 40 + 10}rem`,
              height: `${Math.random() * 40 + 10}rem`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 0.4,
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
            }}
            transition={{
              scale: { duration: 0.8, delay: i * 0.2 },
              opacity: { duration: 1, delay: i * 0.2 },
              x: { 
                repeat: Infinity, 
                repeatType: 'reverse', 
                duration: 20 + i * 3 
              },
              y: { 
                repeat: Infinity, 
                repeatType: 'reverse', 
                duration: 25 + i * 3 
              }
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-32 z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="block">Connectez votre marque aux</span>
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                meilleurs influenceurs
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-700 mb-8 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              PARTNEXX est la plateforme qui révolutionne les collaborations entre influenceurs et entreprises grâce à notre technologie de matching intelligent.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <motion.button 
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg shadow-xl hover:shadow-2xl transition-all text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Démarrer gratuitement
              </motion.button>
              
              <motion.button 
                className="px-8 py-3 border-2 border-blue-500 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-all flex items-center justify-center text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Voir la démo
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-10 flex items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="flex -space-x-2 mr-4">
                {[...Array(4)].map((_, i) => (
                  <motion.img 
                    key={i}
                    src={`https://images.unsplash.com/photo-${1490650034439 + i * 100000}-0eb13a922549?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80`}
                    alt={`Utilisateur ${i + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                  />
                ))}
              </div>
              <div className="text-gray-600 text-sm">
                <strong className="font-semibold">+3,500</strong> collaborations réussies
              </div>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1616469829596-0fe13817ed0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Collaboration d'influenceurs"
                className="rounded-2xl shadow-2xl w-full object-cover"
                style={{ maxHeight: '600px' }}
              />
              
              {/* Floating feature cards */}
              <motion.div 
                className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-xl p-4 max-w-xs"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium">Matching intelligent</h3>
                    <p className="text-sm text-gray-500">IA avancée</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-5 -right-5 bg-white rounded-xl shadow-xl p-4"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium">Paiements sécurisés</h3>
                    <p className="text-sm text-gray-500">Protection garantie</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Stats floating card */}
            <motion.div 
              className="hidden md:block absolute right-10 bottom-10 bg-white rounded-xl shadow-xl p-5 z-20 w-64"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold mb-2">Croissance des revenus</h3>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">+124% en moyenne</span>
                <span className="text-green-600 font-bold">↑ 12%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                ></motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
