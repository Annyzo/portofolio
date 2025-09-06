import { motion } from 'framer-motion';
import { User, Target, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { number: "4+", label: "Années d'expérience", icon: <Award size={24} /> },
    { number: "15+", label: "Projets réalisés", icon: <Target size={24} /> },
    { number: "100%", label: "Satisfaction client", icon: <User size={24} /> },
  ];

  const qualities = [
    "À l'écoute",
    "Autonome", 
    "Curieux"
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 gradient-text">À Propos de Moi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Développeur Fullstack passionné avec une expertise approfondie en{' '}
            <span className="code-syntax px-2 py-1 rounded mx-1">JavaScript</span>,{' '}
            <span className="code-syntax px-2 py-1 rounded mx-1">Symfony</span>,{' '}
            <span className="code-syntax px-2 py-1 rounded mx-1">React</span>,{' '}
            <span className="code-syntax px-2 py-1 rounded mx-1">Node.js</span> et{' '}
            <span className="code-syntax px-2 py-1 rounded mx-1">Blockchain</span>.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div className="prose prose-lg text-gray-700">
                <p>
                  Fort de plus de 4 années d'expérience dans le développement web et mobile, 
                  je me spécialise dans la création d'applications fullstack robustes et modernes. 
                  Ma passion pour l'innovation m'a conduit à explorer les technologies blockchain 
                  et les smart contracts.
                </p>
                <p>
                  Diplômé d'un Master en Mathématiques Appliquées et d'une Licence en Informatique, 
                  j'apporte une approche analytique et rigoureuse à chaque projet. Mon expérience 
                  couvre un large éventail de domaines, de la gestion bancaire aux cryptomonnaies, 
                  en passant par la logistique et l'e-commerce.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Qualités Professionnelles</h3>
                <div className="flex flex-wrap gap-3">
                  {qualities.map((quality, index) => (
                    <motion.span
                      key={quality}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium"
                    >
                      {quality}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 p-6 modern-card rounded-xl hover:shadow-xl transition-shadow animate-fadeInUp"
              >
                <div className="accent-text">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 gradient-text">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-effect text-white p-8 rounded-2xl animate-pulse-glow">
            <h3 className="text-2xl font-bold mb-4 gradient-text">Langues</h3>
            <div className="flex justify-center space-x-8">
              <div>
                <div className="text-lg font-semibold">Français</div>
                <div className="text-blue-200">Courant</div>
              </div>
              <div>
                <div className="text-lg font-semibold">Anglais</div>
                <div className="text-blue-200">Intermédiaire</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
