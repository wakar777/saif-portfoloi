import { motion } from "framer-motion";
import { Code, Database, Globe, Wrench } from "lucide-react";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 70 },
    { name: "React", level: 65 },
    { name: "Tailwind CSS", level: 75 },
    { name: "PHP", level: 65 },
    { name: "MySQL", level: 80 },
  ];

  const categories = [
    {
      icon: <Code size={28} />,
      title: "Frontend Development",
      description: "HTML, CSS, JavaScript, React",
    },
    {
      icon: <Database size={28} />,
      title: "Database Development",
      description: "MySQL, Database Design",
    },
    {
      icon: <Globe size={28} />,
      title: "Backend Development",
      description: "PHP, Node.js (Learning)",
    },
    {
      icon: <Wrench size={28} />,
      title: "Tools & Technologies",
      description: "Git, GitHub, VS Code, Tailwind CSS",
    },
  ];

  return (
    <section id="skills" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-purple-400 tracking-widest font-semibold">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My <span className="text-purple-500">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Technologies and tools I am learning and working with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-14">
          {/* Progress Bars */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Technical Skills</h3>

            <div className="space-y-7">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-purple-400">{skill.level}%</span>
                  </div>

                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-linear-to-r from-purple-600 to-blue-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Categories */}
          <div>
            <h3 className="text-2xl font-bold mb-8">My Knowledge</h3>

            <div className="grid sm:grid-cols-2 gap-5">
              {categories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500 transition"
                >
                  <div className="text-purple-400 mb-5">{category.icon}</div>

                  <h4 className="font-bold text-lg mb-3">{category.title}</h4>

                  <p className="text-gray-400 text-sm leading-7">
                    {category.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
