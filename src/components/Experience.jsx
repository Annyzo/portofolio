import { motion } from 'framer-motion';
import { Calendar, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Développeur Fullstack JS (Symfony/NodeJs/ReactJs)",
      company: "NATIX",
      period: "Janvier 2025 - Présent",
      description: "Maintenance de plusieurs sites web avec des technologies modernes",
      technologies: ["ReactJs", "NodeJs", "Symfony", "PostgreSQL"],
      type: "current"
    },
    {
      title: "Développeur Fullstack (Symfony/ReactJs/NodeJs/SmartContract)",
      company: "NATIX",
      period: "Septembre 2024 - Décembre 2024 (4 mois)",
      description: "Développement d'une plateforme de Marketing de réseau avec intégration blockchain",
      details: [
        "Création d'un site avec paiement en Web3 (Tron, Solana)",
        "Développement et gestion du Back Office"
      ],
      technologies: ["Symfony", "ReactJs", "NodeJs", "Smart Contracts", "Tron", "Solana"],
      type: "recent"
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 gradient-text">Expériences</h2>
          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto px-2">
            Mon parcours professionnel en développement fullstack
          </p>
        </motion.div>

        <div className="space-y-6 md:space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="modern-card p-4 md:p-6 lg:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-6">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 md:mb-4">
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold gradient-text leading-tight">
                      {exp.title}
                    </h3>
                    <span className="px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium bg-green-500/20 text-green-400 border border-green-500/30 self-start whitespace-nowrap">
                      {exp.type === 'current' ? 'En cours' : 'Récent'}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-3 md:mb-4 text-gray-400">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 md:w-5 md:h-5 text-[var(--primary-color)] flex-shrink-0" />
                      <span className="text-sm md:text-base font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 md:w-5 md:h-5 text-[var(--primary-color)] flex-shrink-0" />
                      <span className="text-sm md:text-base">{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-sm md:text-base lg:text-lg text-gray-300 mb-3 md:mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.details && (
                    <ul className="list-disc list-inside text-sm md:text-base text-gray-300 mb-4 space-y-1 ml-2">
                      {exp.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="skill-tag text-xs md:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
