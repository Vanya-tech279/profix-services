import {
  Wrench,
  Zap,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    title: "Plumbing Repairs",
    description: "Leak repairs, pipe installations, and full plumbing maintenance.",
    icon: Wrench,
  },
  {
    title: "Electrical Work",
    description: "Wiring, repairs, and complete electrical safety solutions.",
    icon: Zap,
  },
  {
    title: "Emergency Services",
    description: "24/7 urgent support for plumbing and electrical issues.",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 px-6 md:px-16 bg-linear-to-b from-white to-blue-50"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-5xl font-extrabold text-blue-950">
          Our Services
        </h2>

        <p className="text-gray-600 mt-4 text-lg">
          Professional solutions for all your home service needs with trusted experts.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <div
              key={index}
              className="group relative p-8 bg-white rounded-3xl shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-blue-100 opacity-0 group-hover:opacity-30 transition" />

              {/* Icon */}
              <div className="relative w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-100 text-blue-700 mb-6 group-hover:scale-110 transition">
                <Icon size={28} />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-blue-950">
                {service.title}
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Learn more */}
              <div className="mt-6 text-blue-600 font-semibold text-sm cursor-pointer opacity-0 group-hover:opacity-100 transition">
                Learn more →
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}