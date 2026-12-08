import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code,
  Database,
  GraduationCap,
  Calendar,
  MapPin,
} from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer (Learning)",
    company: "Personal Development",
    date: "2025 - Present",
    location: "Afghanistan",
    description:
      "Learning and building practical web applications using frontend and backend technologies. Working on real-world management system projects.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "PHP"],
    icon: Code,
  },
  {
    role: "Database Developer",
    company: "Academic & Personal Projects",
    date: "2025 - Present",
    location: "Afghanistan",
    description:
      "Designing and developing database systems for different businesses. Practicing database design, SQL queries, relationships, and data management.",
    technologies: ["MySQL", "SQL", "PHP", "Database Design"],
    icon: Database,
  },
  {
    role: "Management System Projects",
    company: "Independent Projects",
    date: "2025 - Present",
    location: "Afghanistan",
    description:
      "Developing practical management systems, including pharmacy, restaurant, agriculture, library, tailoring, and wedding supplies projects.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    icon: BriefcaseBusiness,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 uppercase tracking-widest font-semibold mb-3">
            My Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My <span className="text-purple-500">Experience</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-7">
            My learning journey, practical experience, and development projects
            that are helping me grow as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-purple-500/40 md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row gap-7 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Icon */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-purple-600 border-4 border-slate-950 flex items-center justify-center z-10"></div>

                  {/* Experience Card */}
                  <div className="ml-16 md:ml-0 md:w-[calc(50%-35px)] bg-slate-900 border border-slate-800 rounded-3xl p-7 hover:border-purple-500/60 transition duration-300">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-purple-400 mb-4">
                      <Calendar size={15} />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-2">{item.role}</h3>

                    <h4 className="text-purple-400 font-medium mb-3">
                      {item.company}
                    </h4>

                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-5">
                      <MapPin size={15} />
                      {item.location}
                    </div>

                    <p className="text-slate-400 leading-7 text-sm mb-6">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Empty Timeline Side */}
                  <div className="hidden md:block md:w-[calc(50%-35px)]"></div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 px-6 py-4 rounded-2xl">
            <GraduationCap className="text-purple-400" size={25} />

            <p className="text-slate-300 text-sm">
              Always learning, building, and improving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
