import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const headerVariants = {
    initial: { backgroundColor: 'rgba(255, 255, 255, 0)', boxShadow: 'none' },
    scrolled: { 
      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }
  };

  const navLinks = [
    { title: 'Accueil', href: '#' },
    { title: 'Influenceurs', href: '#influenceurs' },
    { title: 'Entreprises', href: '#entreprises' },
    { title: 'Comment ça marche', href: '#fonctionnement' },
    { title: 'Tarifs', href: '#tarifs' },
    { title: 'Blog', href: '#blog' }
  ];

  const menuItemVariants = {
    closed: { opacity: 0, y: -10 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.05 * i }
    })
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300`}
      initial="initial"
      animate={scrolled ? "scrolled" : "initial"}
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="#" className="flex items-center">
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              PARTNEXX
            </span>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-3">
          {navLinks.map((link, index) => (
            <motion.a 
              key={index}
              href={link.href}
              className="px-3 py-2 text-gray-700 hover:text-blue-600 rounded-md relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">{link.title}</span>
              <motion.span 
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
          <motion.button
            className="ml-4 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Connexion
          </motion.button>
          <motion.button
            className="ml-2 px-5 py-2 border-2 border-purple-500 text-purple-600 font-medium rounded-md hover:bg-purple-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Inscription
          </motion.button>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:text-blue-600 focus:outline-none"
            whileTap={{ scale: 0.9 }}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <motion.div 
        className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial="closed"
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: 'auto', display: 'block' },
          closed: { 
            opacity: 0, 
            height: 0, 
            transitionEnd: { display: 'none' } 
          }
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-4 py-3 space-y-1 bg-white shadow-lg rounded-b-lg">
          {navLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md"
              variants={menuItemVariants}
              custom={index}
              whileTap={{ scale: 0.95 }}
            >
              {link.title}
            </motion.a>
          ))}
          <div className="pt-2 space-y-2">
            <motion.button
              className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-md shadow-lg"
              variants={menuItemVariants}
              custom={navLinks.length}
              whileTap={{ scale: 0.95 }}
            >
              Connexion
            </motion.button>
            <motion.button
              className="w-full px-4 py-2 border-2 border-purple-500 text-purple-600 font-medium rounded-md"
              variants={menuItemVariants}
              custom={navLinks.length + 1}
              whileTap={{ scale: 0.95 }}
            >
              Inscription
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
