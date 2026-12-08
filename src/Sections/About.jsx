import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Code2,
  Database,
  Target,
  Lightbulb,
} from "lucide-react";

export default function About() {
  const features = [
    {
      icon: GraduationCap,
      title: "Database Student",
      description:
        "I am studying database concepts, SQL, database design and management systems.",
    },
    {
      icon: Code2,
      title: "Web Development",
      description:
        "I enjoy building modern and responsive websites using HTML, CSS, JavaScript and React.",
    },
    {
      icon: Database,
      title: "Database Systems",
      description: "I create practical management systems using PHP and MySQL.",
    },
    {
      icon: Target,
      title: "My Goal",
      description:
        "My goal is to become a professional Full Stack Developer and build useful software.",
    },
  ];

  return (
    <section id="about" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-purple-400 font-semibold tracking-widest uppercase text-sm">
            Discover My Story
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            About <span className="text-purple-500">Me</span>
          </h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

          <p className="text-slate-400 max-w-2xl mx-auto mt-6 leading-8">
            Get to know more about my background, interests, skills and my
            journey into the world of technology.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-purple-400 mb-5">
              <User size={22} />
              <span className="font-semibold">Who Am I?</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-7">
              Passionate About
              <span className="text-purple-500"> Technology</span>
              <br />
              and Development
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              Hello! I am Saif Katawazai, a database student with a strong
              interest in web development and software engineering.
            </p>

            <p className="text-slate-400 leading-8 mb-5">
              I am learning Full Stack Development and working on practical
              projects using HTML, CSS, JavaScript, React, PHP and MySQL.
            </p>

            <p className="text-slate-400 leading-8 mb-8">
              I enjoy solving problems, learning new technologies and creating
              management systems that make everyday tasks easier.
            </p>

            <div className="flex items-center gap-4 p-5 rounded-2xl border border-purple-500/20 bg-purple-500/5">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center">
                <Lightbulb className="text-purple-400" size={25} />
              </div>

              <div>
                <h4 className="font-bold text-white">Always Learning</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Improving my skills through practical projects.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group p-7 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-purple-600/10 flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-all">
                    <Icon
                      size={28}
                      className="text-purple-400 group-hover:text-white transition-all"
                    />
                  </div>

                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>

                  <p className="text-slate-400 text-sm leading-7">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
