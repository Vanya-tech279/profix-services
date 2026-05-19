export default function Testimonials() {
  const testimonials = [
    {
      name: "Tejaswi",
      text: "Very fast plumbing service. Highly recommended!",
    },
    {
      name: "Saliya",
      text: "Professional electrical work and good pricing.",
    },
    {
      name: "Neelima",
      text: "Emergency support was excellent. Quick response time!",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-16 bg-linear-to-b from-blue-50 to-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 blur-3xl opacity-20 rounded-full" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-300 blur-3xl opacity-20 rounded-full" />

      {/* Header */}
      <div className="relative text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950">
          Testimonials
        </h2>

        <p className="text-gray-600 mt-4 text-sm sm:text-base md:text-lg px-2">
          What our happy customers say about our services
        </p>
      </div>

      {/* Cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12 md:mt-16">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-3xl bg-blue-100 opacity-0 group-hover:opacity-30 transition" />

            {/* Quote icon */}
            <div className="text-blue-600 text-3xl sm:text-4xl mb-4 relative">
              “
            </div>

            {/* Text */}
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base relative">
              {item.text}
            </p>

            {/* User */}
            <div className="mt-6 flex items-center gap-3 relative">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm sm:text-base">
                {item.name.charAt(0)}
              </div>

              <h3 className="font-bold text-blue-950 text-sm sm:text-base">
                {item.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}