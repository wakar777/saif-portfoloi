import { motion } from "framer-motion";
import {
  Code,
  Database,
  Pill,
  Utensils,
  Sprout,
  BookOpen,
  Scissors,
  PartyPopper,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Code size={30} />,
      title: "Web Development",
      description:
        "Modern, responsive and user-friendly websites for businesses and organizations.",
      number: "01",
    },
    {
      icon: <Database size={30} />,
      title: "Database Management",
      description:
        "Database design, management and development of customized business systems.",
      number: "02",
    },
    {
      icon: <Pill size={30} />,
      title: "Pharmacy Management",
      description:
        "Pharmacy systems for managing medicines, customers, sales and inventory.",
      number: "03",
    },
    {
      icon: <Utensils size={30} />,
      title: "Restaurant Management",
      description:
        "Restaurant management systems for orders, menus, customers and daily sales.",
      number: "04",
    },
    {
      icon: <Sprout size={30} />,
      title: "Agriculture Management",
      description:
        "Agriculture systems for managing farming activities, products and records.",
      number: "05",
    },
    {
      icon: <BookOpen size={30} />,
      title: "Library Management",
      description:
        "Library systems for managing books, members, borrowing and returning records.",
      number: "06",
    },
    {
      icon: <Scissors size={30} />,
      title: "Tailoring Management",
      description:
        "Tailoring systems for customer information, measurements, orders and payments.",
      number: "07",
    },
    {
      icon: <PartyPopper size={30} />,
      title: "Wedding Supplies Management",
      description:
        "Systems for managing wedding equipment, supplies, bookings and customer orders.",
      number: "08",
    },
  ];

  return (
    <section id="services" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-semibold tracking-widest">
            WHAT I CAN DO
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My <span className="text-purple-500">Services</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-8">
            I focus on developing modern websites and customized management
            systems for different businesses and organizations.
          </p>
        </motion.div>

        {/* Services Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="group relative p-7 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/70 transition duration-300 overflow-hidden"
            >
              {/* Number */}
              <span className="absolute top-5 right-6 text-4xl font-bold text-slate-800 group-hover:text-purple-500/20 transition">
                {service.number}
              </span>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mt-7 mb-4 group-hover:text-purple-400 transition">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-7 text-sm">
                {service.description}
              </p>

              <div className="w-10 h-1 bg-purple-600 rounded-full mt-7 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
