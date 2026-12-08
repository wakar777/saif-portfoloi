import { motion } from "framer-motion";
import {
  ExternalLink,
  Pill,
  Utensils,
  Sprout,
  BookOpen,
  Scissors,
  PartyPopper,
  Database,
  Globe,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Pharmacy Management System",
    category: "Management System",
    description:
      "A pharmacy management system for managing medicines, customers, sales, inventory, and reports.",
    icon: Pill,
    technologies: ["PHP", "MySQL", "JavaScript", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "02",
    title: "Restaurant Management System",
    category: "Management System",
    description:
      "A restaurant system designed to manage menus, orders, customers, and daily operations.",
    icon: Utensils,
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "03",
    title: "Agriculture Management System",
    category: "Management System",
    description:
      "A system for organizing agricultural information, farm activities, and records.",
    icon: Sprout,
    technologies: ["PHP", "MySQL", "JavaScript"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "04",
    title: "Library Management System",
    category: "Management System",
    description:
      "A library application for managing books, students, borrowing, and returning records.",
    icon: BookOpen,
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "05",
    title: "Tailoring Management System",
    category: "Management System",
    description:
      "A tailoring system for managing customer measurements, orders, payments, and delivery dates.",
    icon: Scissors,
    technologies: ["PHP", "MySQL", "JavaScript"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "06",
    title: "Wedding Supplies Management",
    category: "Management System",
    description:
      "A management system for organizing wedding products, customer orders, and inventory.",
    icon: PartyPopper,
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "07",
    title: "Database Management Projects",
    category: "Database",
    description:
      "Database design projects involving tables, relationships, SQL queries, and data management.",
    icon: Database,
    technologies: ["MySQL", "SQL", "ERD"],
    liveUrl: "",
    githubUrl: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-semibold tracking-widest uppercase mb-3">
            My Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Featured <span className="text-purple-500">Projects</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-7">
            Here are some of my development and database projects. Each project
            represents my learning and practical experience.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-slate-900 border border-slate-800 rounded-3xl p-7 hover:border-purple-500/60 hover:-translate-y-2 transition-all duration-300"
              >
                {/* Number and Icon */}
                <div className="flex justify-between items-center mb-7">
                  <span className="text-slate-600 text-sm font-bold">
                    PROJECT / {project.number}
                  </span>

                  <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-600 transition">
                    <Icon
                      size={27}
                      className="text-purple-400 group-hover:text-white"
                    />
                  </div>
                </div>

                {/* Project Information */}
                <p className="text-purple-400 text-sm font-medium mb-3">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold mb-4 group-hover:text-purple-400 transition">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-7 min-h-24">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-6 mb-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-800 text-slate-300 px-3 py-2 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3 border-t border-slate-800 pt-5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex justify-center items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition"
                    >
                      Live Demo
                      <ExternalLink size={17} />
                    </a>
                  ) : (
                    <span className="flex-1 text-center bg-slate-800 text-slate-500 py-3 rounded-xl text-sm">
                      Demo Coming Soon
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
                      aria-label={`View ${project.title} source code`}
                    >
                      <span className="text-white text-sm font-bold">
                        GitHub
                      </span>
                    </a>
                  ) : (
                    <span
                      className="p-3 rounded-xl bg-slate-800 text-slate-600"
                      title="GitHub link coming soon"
                    >
                      <span className="text-sm font-bold">GitHub</span>
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-slate-400">Interested in working together?</p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-4 text-purple-400 hover:text-purple-300 font-semibold transition"
          >
            Contact Me
            <Globe size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
