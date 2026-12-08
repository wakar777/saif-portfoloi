import { motion } from "framer-motion";
import { Star, Quote, MessageSquare } from "lucide-react";

const testimonials = [
  {
    name: "Project Collaboration",
    role: "Development Experience",
    message:
      "Working on practical management systems has helped me improve my programming, database design, and problem-solving skills.",
    initials: "PC",
  },
  {
    name: "Learning Journey",
    role: "Personal Development",
    message:
      "Every project gives me a new opportunity to learn modern technologies and build better software solutions.",
    initials: "LJ",
  },
  {
    name: "Future Goals",
    role: "Full Stack Development",
    message:
      "My goal is to create useful, professional, and user-friendly applications that solve real-world problems.",
    initials: "FG",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 uppercase tracking-widest font-semibold mb-3">
            Feedback & Thoughts
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My <span className="text-purple-500">Testimonials</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-7">
            A look at my development journey, learning experiences, and
            professional goals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500/60 hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-between items-center mb-7">
                <div className="w-14 h-14 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 font-bold text-lg">
                  {item.initials}
                </div>

                <Quote size={35} className="text-purple-500/40" />
              </div>

              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-slate-300 leading-8 mb-8">"{item.message}"</p>

              <div className="border-t border-slate-800 pt-5">
                <h3 className="font-bold text-lg">{item.name}</h3>

                <p className="text-purple-400 text-sm mt-1">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 px-6 py-4 rounded-2xl">
            <MessageSquare size={23} className="text-purple-400" />

            <p className="text-slate-300 text-sm">
              Every experience is an opportunity to grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
