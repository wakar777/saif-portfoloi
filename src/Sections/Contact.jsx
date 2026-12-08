import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "your-email@gmail.com",
    link: "mailto:your-email@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+93 700 000 000",
    link: "tel:+93700000000",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Afghanistan",
    link: "#",
  },
];

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    const mailtoLink =
      `mailto:your-email@gmail.com?subject=${encodeURIComponent(subject)}&body=` +
      encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      );

    window.location.href = mailtoLink;
  }

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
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
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Contact <span className="text-purple-500">Me</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-7">
            Have a project in mind or want to work together? Feel free to
            contact me. I'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Let's Talk About Your Project
            </h3>

            <p className="text-slate-400 leading-8 mb-10">
              I'm interested in web development, database systems, and creating
              useful software solutions. Let's build something great together.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.link}
                    className="flex items-center gap-5 bg-slate-950 border border-slate-800 p-5 rounded-2xl hover:border-purple-500/60 transition"
                  >
                    <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <Icon size={25} className="text-purple-400" />
                    </div>

                    <div>
                      <p className="text-slate-400 text-sm">{item.title}</p>

                      <h4 className="font-semibold mt-1">{item.value}</h4>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h4 className="font-semibold mb-5">Follow Me</h4>

              <div className="flex gap-4">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-purple-600 flex items-center justify-center transition"
                  aria-label="GitHub"
                >
                  <span>GitHub</span>
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-purple-600 flex items-center justify-center transition"
                  aria-label="LinkedIn"
                >
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://wa.me/93796531986"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-purple-600 flex items-center justify-center transition"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-950 border border-slate-800 rounded-3xl p-7 md:p-9"
          >
            <h3 className="text-2xl font-bold mb-7">Send Me a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 outline-none focus:border-purple-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 outline-none focus:border-purple-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 outline-none focus:border-purple-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 outline-none focus:border-purple-500 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl transition"
              >
                Send Message
                <Send size={19} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
