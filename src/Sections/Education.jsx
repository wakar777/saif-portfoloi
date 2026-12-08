import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Award,
  Database,
} from "lucide-react";

const education = [
  {
    title: "Database Studies",
    institution: "Academic Education",
    date: "Currently Studying",
    description:
      "Studying database concepts, database design, SQL, relationships, and database management systems.",
    icon: Database,
    skills: ["MySQL", "SQL", "ERD", "Database Design"],
  },
  {
    title: "Full Stack Development",
    institution: "Self Learning & Practical Projects",
    date: "2025 - Present",
    description:
      "Learning frontend and backend development through practical projects and continuous practice.",
    icon: BookOpen,
    skills: ["HTML", "CSS", "JavaScript", "React", "PHP"],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 uppercase tracking-widest font-semibold mb-3">
            My Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My <span className="text-purple-500">Education</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-7">
            My academic background and continuous learning journey in database
            systems and web development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-purple-500/60 hover:-translate-y-2 transition duration-300"
              >
                <div className="flex justify-between items-center mb-7">
                  <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                    <Icon size={30} className="text-purple-400" />
                  </div>

                  <Award size={25} className="text-purple-400" />
                </div>

                <div className="flex items-center gap-2 text-purple-400 text-sm mb-4">
                  <Calendar size={16} />
                  {item.date}
                </div>

                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

                <p className="text-purple-400 font-medium mb-4">
                  {item.institution}
                </p>

                <p className="text-slate-400 leading-7 mb-7">
                  {item.description}
                </p>

                <div className="border-t border-slate-800 pt-6">
                  <p className="text-white font-semibold mb-4">
                    What I'm Learning
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 px-6 py-4 rounded-2xl">
            <GraduationCap className="text-purple-400" size={27} />

            <p className="text-slate-300 text-sm">
              Learning today, building a better tomorrow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
