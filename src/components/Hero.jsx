import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import profilePhoto from '../assets/photo/zo.jpg';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient avec thème Darcula */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"></div>
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23CC7832' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          {/* Photo Profile */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex justify-center lg:justify-end order-1 lg:order-1"
          >
            <div className="relative">
              <motion.div
                className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[var(--accent-primary)] shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={profilePhoto}
                  alt="Anny Zo Rabemiarintsoa"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Cercle lumineux autour de la photo */}
              <div className="absolute inset-0 rounded-full border-2 border-[var(--accent-primary)]/30 animate-pulse"></div>
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[var(--accent-primary)]/20 to-transparent blur-lg"></div>
            </div>
          </motion.div>

          {/* Contenu texte */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-2"
          >
            <motion.div variants={itemVariants} className="space-y-3 md:space-y-4">
              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white neon-glow leading-tight"
                variants={itemVariants}
              >
                Anny Zo{' '}
                <span className="gradient-text block lg:inline">
                  Rabemiarintsoa
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto lg:mx-0 accent-text px-2 lg:px-0"
                variants={itemVariants}
              >
                <span className="code-syntax px-2 py-1 rounded text-sm sm:text-base">Développeur Fullstack JS</span> | Symfony, React, Node.js, Blockchain
              </motion.p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center lg:justify-start gap-3 md:gap-4 text-gray-300 px-2 lg:px-0"
            >
              <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg text-sm md:text-base w-full sm:w-auto xl:w-auto justify-center lg:justify-start">
                <MapPin size={16} className="accent-text flex-shrink-0" />
                <span className="truncate">Antovontany, Madagascar</span>
              </div>
              <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg text-sm md:text-base w-full sm:w-auto xl:w-auto justify-center lg:justify-start">
                <Mail size={16} className="accent-text flex-shrink-0" />
                <a href="mailto:rannyzo94@gmail.com" className="hover:text-blue-400 transition-colors truncate">
                  rannyzo94@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg text-sm md:text-base w-full sm:w-auto xl:w-auto justify-center lg:justify-start">
                <Phone size={16} className="accent-text flex-shrink-0" />
                <span>+261 34 85 13 535</span>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 md:gap-4 px-4 lg:px-0"
            >
              <a
                href="#contact"
                className="modern-button px-6 md:px-8 py-3 rounded-full font-semibold flex items-center gap-2 text-sm md:text-base w-full sm:w-auto justify-center"
              >
                <Mail size={18} className="md:w-5 md:h-5" />
                Me Contacter
              </a>
              
              <a
                href="https://linkedin.com/in/anny-zo-rabemiarintsoa"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-400 text-gray-300 hover:text-white hover:border-white px-6 md:px-8 py-3 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 flex items-center gap-2 glass-effect text-sm md:text-base w-full sm:w-auto justify-center"
              >
                <Linkedin size={18} className="md:w-5 md:h-5" />
                LinkedIn
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="pt-8 md:pt-12 flex justify-center lg:justify-start"
            >
              <motion.a
                href="#about"
                className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={20} className="md:w-6 md:h-6" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
