import { motion } from 'framer-motion';
import { Code, Database, Palette, GitBranch } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Langages & Frameworks",
      icon: <Code size={24} />,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "JavaScript", level: 95 },
        { name: "ReactJs", level: 95 },
        { name: "Node.js", level: 90 },
        { name: "Symfony", level: 90 },
        { name: "PHP", level: 85 },
        { name: "Python", level: 80 },
        { name: "React Native", level: 85 },
        { name: "Laravel", level: 85 },
        { name: "Ruby on Rails", level: 75 },
        { name: "Django", level: 70 },
        { name: "Ionic React", level: 80 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      title: "Bases de données",
      icon: <Database size={24} />,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MySQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "SQL", level: 95 }
      ]
    },
    {
      title: "Blockchain & Smart Contracts",
      icon: <GitBranch size={24} />,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Solidity", level: 85 },
        { name: "Web3 Integration", level: 80 },
        { name: "Tron Network", level: 75 },
        { name: "Solana", level: 70 },
        { name: "Smart Contracts", level: 85 }
      ]
    },
    {
      title: "Outils & Environnements",
      icon: <Palette size={24} />,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git/GitHub", level: 95 },
        { name: "Docker", level: 80 },
        { name: "Linux", level: 85 },
        { name: "Windows", level: 90 },
        { name: "Bootstrap", level: 90 },
        { name: "Material UI", level: 85 },
        { name: "Kafka Apache", level: 75 }
      ]
    }
  ];

  const additionalSkills = [
    "Machine Learning",
    "C/C++", 
    "Java",
    "Ruby",
    "CodeIgniter",
    "PowerAMC",
    "OCR Processing"
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Compétences Techniques</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une expertise diversifiée couvrant le développement fullstack moderne et les technologies émergentes
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-white mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Compétences Additionnelles</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Technologies maîtrisées</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">4+</div>
              <div className="text-gray-600">Années d'expérience</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">20+</div>
              <div className="text-gray-600">Projets développés</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
