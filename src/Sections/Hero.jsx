import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Download, Sparkles } from "lucide-react";
import img from "./assets/saif.JPG";
import { image } from "framer-motion/client";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center px-6 pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm mb-7">
            <Sparkles size={16} />
            Available for New Opportunities
          </div>

          <p className="text-slate-400 text-lg mb-3">Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Saif
            <span className="text-purple-500"> Katawazai.</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Aspiring{" "}
            <span className="text-purple-500">Full Stack Developer</span>
          </h2>

          <p className="text-slate-400 text-lg leading-8 max-w-xl mb-9">
            I am a database student passionate about web development and
            building useful management systems. I enjoy creating modern websites
            and practical software solutions using modern technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 transition-all font-semibold shadow-lg shadow-purple-600/20"
            >
              View My Projects
              <ArrowRight size={19} />
            </a>

            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-3 px-7 py-4 rounded-xl border border-slate-700 hover:border-purple-500 hover:text-purple-400 transition-all font-semibold"
            >
              Download CV
              <Download size={19} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-4 text-slate-500">
            <span className="w-12 h-px bg-purple-500"></span>
            <span className="text-sm tracking-widest uppercase">
              Let's Build Something Great
            </span>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-purple-600/20 blur-3xl"></div>

            <div className="relative w-72 h-80 md:w-96 md:h-[460px] rounded-3xl overflow-hidden border-2 border-purple-500/40 shadow-2xl shadow-purple-500/20">
              <img
                src="/images/saif.JPG"
                alt="Saif Katawazai - Full Stack Developer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log("Profile image not found:", e.target.src);
                }}
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 shadow-xl">
              <p className="text-purple-400 font-bold text-xl">Full Stack</p>
              <p className="text-slate-400 text-sm">Development Journey</p>
            </div>

            <div className="absolute -top-5 -right-5 w-20 h-20 rounded-2xl border border-purple-500/30 bg-slate-900 flex items-center justify-center">
              <span className="text-purple-400 text-3xl font-bold">S.</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <a
        href="#about"
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 hover:text-purple-400 transition"
      >
        <ArrowDown size={25} />
      </a>
    </section>
  );
}
