import { motion } from 'framer-motion';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Développeur Fullstack JS (Symfony/NodeJs/ReactJs)",
      company: "NATIX",
      period: "Janvier 2025 - Présent",
      description: "Maintenance de plusieurs sites",
      technologies: ["ReactJs", "NodeJs", "PostgreSQL"],
      type: "current"
    },
    {
      title: "Développeur Fullstack (Symfony/ReactJs/NodeJs/SmartContract)",
      company: "NATIX",
      period: "Septembre 2024 - Décembre 2024 (4 mois)",
      description: "Projet de Marketing de réseau",
      details: [
        "Création site avec paiement en Web3 (Tron, Solana)",
        "Gestion Back Office"
      ],
      technologies: ["Symfony", "ReactJs", "NodeJs", "Smart Contracts", "Tron", "Solana"],
      type: "recent"
    },
    {
      title: "Développeur Fullstack JS (NodeJs/ReactJs)",
      company: "NATIX",
      period: "Juin 2024 - Août 2024 (3 mois)",
      description: "Projet de Gestion de Notification",
      technologies: ["ReactJs", "NodeJs", "Kafka Apache", "PostgreSQL"],
      type: "recent"
    },
    {
      title: "Développeur Symfony/ReactJs",
      company: "NATIX",
      period: "Nov 2022 - Mai 2024 (1 an 7 mois)",
      description: "Développement de deux projets majeurs",
      details: [
        "Projet Cashback (Juin 2023 - Mai 2024)",
        "Projet Crédit Bancaire (Nov 2022 - Juin 2023)"
      ],
      technologies: ["Symfony", "ReactJs", "JavaScript JSX", "MySQL"],
      type: "major"
    },
    {
      title: "Développeur Smart Contracts & DApp (ReactJs/Solidity)",
      company: "NATIX",
      period: "Juillet 2022 - Octobre 2022 (4 mois)",
      description: "Conception d'une cryptomonnaie et d'une DApp",
      technologies: ["Solidity", "ReactJs", "Smart Contracts", "Blockchain"],
      type: "blockchain"
    },
    {
      title: "Développeur Laravel",
      company: "Twen-IT",
      period: "Mars 2022 - Juillet 2022 (7 mois)",
      description: "Site de gestion de location véhicule",
      technologies: ["Laravel", "PHP", "MySQL"],
      type: "standard"
    },
    {
      title: "Développeur ReactJs/Laravel",
      company: "Freelance",
      period: "Janvier 2022 - Mai 2022 (5 mois)",
      description: "Gestion de Cadastre France",
      technologies: ["ReactJs", "Laravel", "PHP"],
      type: "freelance"
    },
    {
      title: "Développeur Symfony/ReactJs/ReactNative",
      company: "Freelance",
      period: "Août 2021 - Mars 2022 (8 mois)",
      description: "Gestion de Transport",
      technologies: ["Symfony", "ReactJs", "React Native", "Ionic", "MySQL"],
      type: "freelance"
    },
    {
      title: "Développeur Ruby On Rails/ReactJs",
      company: "Sayna",
      period: "Novembre 2020 - Août 2021 (11 mois)",
      description: "Gestion de location de véhicules",
      technologies: ["Ruby on Rails", "ReactJs", "PostgreSQL"],
      type: "standard"
    }
  ];

  const getTypeColor = (type) => {
    const colors = {
      current: "bg-green-100 text-green-800 border-green-200",
      recent: "bg-blue-100 text-blue-800 border-blue-200",
      major: "bg-purple-100 text-purple-800 border-purple-200",
      blockchain: "bg-yellow-100 text-yellow-800 border-yellow-200",
      freelance: "bg-orange-100 text-orange-800 border-orange-200",
      standard: "bg-gray-100 text-gray-800 border-gray-200"
    };
    return colors[type] || colors.standard;
  };

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Expérience Professionnelle</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plus de 4 années d'expérience dans le développement d'applications web et mobile
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {experience.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-2">
                        <div className="flex items-center gap-1">
                          <Building size={16} />
                          <span className="font-medium">{experience.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{experience.period}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(experience.type)}`}>
                      {experience.type === 'current' && 'Actuel'}
                      {experience.type === 'recent' && 'Récent'}
                      {experience.type === 'major' && 'Projet Majeur'}
                      {experience.type === 'blockchain' && 'Blockchain'}
                      {experience.type === 'freelance' && 'Freelance'}
                      {experience.type === 'standard' && 'Standard'}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4">{experience.description}</p>

                  {experience.details && (
                    <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
                      {experience.details.map((detail, detailIndex) => (
                        <li key={detailIndex}>{detail}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-200 hover:from-blue-100 hover:to-purple-100 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Projets Spéciaux</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Développeur Codeigniter/Machine Learning</h4>
                <p className="text-blue-100 text-sm">
                  Projet de thèse Master 2021 - Gestion de scolarité avec IA pour prédiction des notes
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Stagiaire Développeur PHP</h4>
                <p className="text-blue-100 text-sm">
                  Ministère des Mines (2017) - Conception et gestion de garage avec Symfony
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
