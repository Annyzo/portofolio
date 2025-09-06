import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="space-y-4">
            <motion.h1 
              className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white neon-glow"
              variants={itemVariants}
            >
              Anny Zo{' '}
              <span className="gradient-text">
                Rabemiarintsoa
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto accent-text"
              variants={itemVariants}
            >
              <span className="code-syntax px-2 py-1 rounded">Développeur Fullstack JS</span> | Symfony, React, Node.js, Blockchain
            </motion.p>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300"
          >
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg">
              <MapPin size={18} className="accent-text" />
              <span>Antovontany, Madagascar</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg">
              <Mail size={18} className="accent-text" />
              <a href="mailto:rannyzo94@gmail.com" className="hover:text-blue-400 transition-colors">
                rannyzo94@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2 glass-effect px-3 py-2 rounded-lg">
              <Phone size={18} className="accent-text" />
              <span>+261 34 85 13 535</span>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="modern-button px-8 py-3 rounded-full font-semibold flex items-center gap-2"
            >
              <Mail size={20} />
              Me Contacter
            </a>
            
            <a
              href="https://linkedin.com/in/anny-zo-rabemiarintsoa"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-400 text-gray-300 hover:text-white hover:border-white px-8 py-3 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 flex items-center gap-2 glass-effect"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="pt-12"
          >
            <motion.a
              href="#about"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
