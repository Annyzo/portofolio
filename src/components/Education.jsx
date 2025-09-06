import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      title: "Master en Mathématiques Appliquées",
      subtitle: "Spécialité Calcul Numérique",
      school: "Université d'Antananarivo",
      year: "2021",
      type: "master",
      icon: <GraduationCap size={24} />,
      description: "Formation approfondie en mathématiques appliquées avec spécialisation en calcul numérique"
    },
    {
      title: "Licence en Informatique",
      subtitle: "Option Réseau Système",
      school: "CNTEMAD d'Antananarivo",
      year: "2017",
      type: "license",
      icon: <BookOpen size={24} />,
      description: "Formation complète en informatique avec focus sur les réseaux et systèmes"
    },
    {
      title: "DTS Informatique",
      subtitle: "Option Informatique Gestionnaire",
      school: "CNTEMAD d'Antananarivo",
      year: "2015",
      type: "dts",
      icon: <Award size={24} />,
      description: "Diplôme de technicien supérieur en informatique de gestion"
    },
    {
      title: "Baccalauréat Série C",
      subtitle: "Sciences Mathématiques",
      school: "LRN Ambatondrazaka",
      year: "2012",
      type: "bac",
      icon: <Award size={24} />,
      description: "Baccalauréat scientifique avec spécialisation mathématiques"
    }
  ];

  const certifications = [
    {
      title: "Développeur Web",
      organization: "Sayna",
      period: "Juin - Août 2020 (3 mois)",
      type: "certification",
      description: "Formation intensive en développement web moderne"
    },
    {
      title: "Programmation Avancée",
      organization: "E-Media",
      period: "Juin 2017",
      technologies: ["PHP Symfony 2", "Java", "C++", "HTML", "JavaScript", "CSS"],
      type: "training",
      description: "Formation spécialisée en langages de programmation"
    }
  ];

  const getTypeColor = (type) => {
    const colors = {
      master: "from-purple-500 to-indigo-500",
      license: "from-blue-500 to-cyan-500", 
      dts: "from-green-500 to-emerald-500",
      bac: "from-orange-500 to-red-500",
      certification: "from-pink-500 to-rose-500",
      training: "from-yellow-500 to-orange-500"
    };
    return colors[type] || colors.license;
  };

  const getTypeBadge = (type) => {
    const badges = {
      master: "Master",
      license: "Licence",
      dts: "DTS", 
      bac: "Bac",
      certification: "Certification",
      training: "Formation"
    };
    return badges[type] || "Formation";
  };

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Formation</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un parcours académique solide complété par des formations spécialisées
          </p>
        </motion.div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Cursus Académique</h3>
          <div className="space-y-8">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getTypeColor(item.type)} flex items-center justify-center text-white shadow-lg`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-lg text-gray-600 mb-2">{item.subtitle}</p>
                        <div className="flex items-center text-gray-500 mb-2">
                          <BookOpen size={16} className="mr-2" />
                          <span className="font-medium">{item.school}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium text-white bg-gradient-to-r ${getTypeColor(item.type)} mb-2`}>
                          {getTypeBadge(item.type)}
                        </span>
                        <div className="flex items-center text-gray-500">
                          <Calendar size={16} className="mr-1" />
                          <span>{item.year}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Certifications & Formations</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${getTypeColor(cert.type)} flex items-center justify-center text-white mr-4`}>
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{cert.title}</h4>
                    <p className="text-gray-600">{cert.organization}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center text-gray-500 mb-2">
                    <Calendar size={16} className="mr-2" />
                    <span>{cert.period}</span>
                  </div>
                  <p className="text-gray-700">{cert.description}</p>
                </div>

                {cert.technologies && (
                  <div className="flex flex-wrap gap-2">
                    {cert.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-white text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Excellence Académique</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold mb-2">Master</div>
                <div className="text-blue-100">Mathématiques Appliquées</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold mb-2">10+</div>
                <div className="text-blue-100">Années d'études supérieures</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold mb-2">Multiple</div>
                <div className="text-blue-100">Certifications professionnelles</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
