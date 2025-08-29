import React from 'react';
import { motion } from 'framer-motion';

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Créez votre profil',
      description: 'Inscrivez-vous gratuitement et complétez votre profil avec vos informations clés, qu\'il s\'agisse de votre marque ou de votre activité d\'influenceur.',
      color: 'from-blue-400 to-blue-500'
    },
    {
      number: '02',
      title: 'Trouvez des partenaires',
      description: 'Utilisez notre technologie de matching pour découvrir les profils qui correspondent parfaitement à vos besoins et à vos valeurs.',
      color: 'from-purple-400 to-purple-500'
    },
    {
      number: '03',
      title: 'Collaborez efficacement',
      description: 'Gérez toutes les étapes de la collaboration dans un espace sécurisé, depuis le premier contact jusqu\'au paiement final.',
      color: 'from-indigo-400 to-indigo-500'
    },
    {
      number: '04',
      title: 'Analysez les résultats',
      description: 'Mesurez l\'impact de vos campagnes grâce à nos tableaux de bord analytiques détaillés et optimisez vos futures collaborations.',
      color: 'from-blue-500 to-purple-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white" id="fonctionnement">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Comment fonctionne 
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"> PARTNEXX</span> ?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Un processus simple et intuitif pour des collaborations réussies entre marques et influenceurs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500 transform -translate-y-1/2 z-0"></div>
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex flex-col items-center">
                <motion.div 
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg`}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  {step.number}
                </motion.div>
                
                <h3 className="text-xl font-bold mb-3 text-center">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-20 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-12">
              <div className="inline-block py-1 px-3 rounded-full bg-purple-100 text-purple-600 font-medium text-sm mb-4">
                Nouveau
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Application mobile disponible
              </h3>
              <p className="text-gray-600 mb-6">
                Gérez vos collaborations en déplacement grâce à notre application mobile. Disponible sur iOS et Android.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <button className="flex items-center justify-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5646 12.6954C17.5599 10.9348 18.4631 9.59248 20.2895 8.64219C19.3633 7.30456 17.9523 6.60072 16.1083 6.5271C14.3633 6.45563 12.4651 7.54454 11.7894 7.54454C11.0733 7.54454 9.40359 6.57757 8.05028 6.57757C5.81739 6.61119 3.42188 8.32632 3.42188 11.8221C3.42188 12.9191 3.61485 14.0506 4.00078 15.2164C4.52759 16.7602 6.44662 20.2323 8.42978 20.1729C9.50607 20.144 10.2697 19.3844 11.6841 19.3844C13.0583 19.3844 13.7697 20.1729 14.9639 20.1729C16.9728 20.1396 18.7157 16.9626 19.2126 15.4169C16.5638 14.0934 17.5646 12.7475 17.5646 12.6954ZM14.5033 4.32146C15.9659 2.61509 15.811 1.02609 15.7712 0.5C14.4971 0.568382 12.998 1.37767 12.1875 2.37799C11.3024 3.44712 10.8768 4.70682 10.9802 6.4938C12.3574 6.59739 13.5579 5.79922 14.5033 4.32146Z"/>
                  </svg>
                  App Store
                </button>
                <button className="flex items-center justify-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.63354 21.4436C3.44026 21.1986 3.28078 20.9265 3.15979 20.6362C3.0388 20.346 2.95799 20.0408 2.92017 19.7282C2.88235 19.4155 2.88794 19.0988 2.93678 18.7882L3.28077 16.9253L3.29874 16.8515C3.32689 16.7149 3.37353 16.5828 3.43724 16.4588C3.50095 16.3348 3.58099 16.2203 3.67496 16.1186C3.76894 16.017 3.87578 15.9293 3.99204 15.8582C4.10831 15.7871 4.2328 15.7335 4.36148 15.6988C4.49017 15.664 4.62202 15.6486 4.75348 15.6528C4.88493 15.6571 5.01538 15.681 5.14124 15.7236C5.26709 15.7661 5.38962 15.827 5.49788 15.9042C5.60614 15.9814 5.70311 16.0741 5.78516 16.1791L7.32174 18.2776L13.0806 9.16067L13.0894 9.14451C13.2322 8.92134 13.4354 8.74461 13.6759 8.63361C13.9165 8.52261 14.1852 8.48171 14.451 8.51559C14.7168 8.54947 14.9679 8.65664 15.1736 8.82539C15.3794 8.99413 15.5312 9.21697 15.6109 9.46742C15.6317 9.53213 15.6475 9.59845 15.6581 9.66569C15.6693 9.72929 15.673 9.79397 15.6692 9.85844L15.5861 12.8581L22.9447 2.74617C23.0182 2.63663 23.1088 2.54045 23.2126 2.46143C23.3163 2.38241 23.4316 2.32165 23.5541 2.28174C23.6766 2.24184 23.8047 2.22331 23.9333 2.22691C24.0618 2.2305 24.1886 2.25617 24.3089 2.30302C24.4291 2.34986 24.5411 2.41722 24.6405 2.50235C24.7399 2.58748 24.8254 2.68914 24.8934 2.80328C24.9614 2.91741 25.0109 3.04246 25.0397 3.17352C25.0686 3.30458 25.0762 3.43964 25.0624 3.57318L24.3821 10.5693C24.3594 10.8625 24.2446 11.1407 24.0539 11.3612C23.8632 11.5818 23.6068 11.7329 23.3273 11.7895C23.0478 11.8461 22.7599 11.8053 22.508 11.6733C22.2562 11.5413 22.0546 11.3254 21.934 11.06C21.8863 10.9557 21.8526 10.8447 21.8339 10.7306L21.4611 8.36335L16.3987 15.3635C16.3046 15.4979 16.1845 15.6102 16.0461 15.6929C15.9076 15.7756 15.7539 15.8268 15.595 15.8432C15.436 15.8596 15.275 15.8407 15.1242 15.7877C14.9734 15.7348 14.8367 15.6492 14.7239 15.5365C14.6884 15.5009 14.6553 15.4634 14.625 15.4238L14.5204 15.2785L13.7567 14.2358L9.42472 20.6405C9.32957 20.782 9.20498 20.9002 9.0597 20.9869C8.91442 21.0736 8.7519 21.1266 8.58334 21.1419L4.41926 21.5327C4.1474 21.5597 3.87496 21.5003 3.63354 21.3619V21.4436Z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1522125123931-9304d91a42ee?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Application mobile PARTNEXX" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
