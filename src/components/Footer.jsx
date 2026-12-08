import { ArrowUp, Mail, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold">
              SAIF<span className="text-purple-500">.</span>
            </h2>
            <p className="text-slate-400 mt-2">Aspiring Full Stack Developer</p>
          </div>

          {/* Links */}
          <div className="flex gap-4">
            <a
              href="mailto:your-email@gmail.com"
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-purple-600 transition"
            >
              <Mail size={20} />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-purple-600 transition"
            >
              <Code2 size={20} />
            </a>
          </div>

          {/* Back to Top */}
          <a
            href="#home"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
          >
            Back to Top
            <ArrowUp size={18} />
          </a>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Saif Katawazai. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
