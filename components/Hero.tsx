import Link from "next/link";
import Image from "next/image";
import TypingText from "@/components/TypingText";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-blue-100 px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-24">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 blur-3xl opacity-30 rounded-full" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-300 blur-3xl opacity-20 rounded-full" />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 md:gap-14">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left order-2 md:order-1">

          <span className="inline-block px-4 py-1 text-xs sm:text-sm bg-blue-100 text-blue-700 rounded-full mb-5">
            Trusted Home Services
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-blue-950 leading-tight">
            Expert{" "}
            <TypingText />
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Professional, reliable, and affordable solutions
            for all your home service needs.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">

            <Link
              href="#contact"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition text-center shadow-md"
            >
              Get a Quote
            </Link>

            <Link
              href="#services"
              className="px-6 py-3 rounded-full border border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white transition text-center"
            >
              Our Services
            </Link>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative order-1 md:order-2">

          {/* glow effect */}
          <div className="absolute inset-0 bg-blue-300 blur-3xl opacity-20 rounded-full" />

          <Image
            src="/home.jpg"
            alt="Hero"
            width={700}
            height={500}
            priority
            className="
              relative
              rounded-2xl sm:rounded-3xl
              shadow-2xl
              w-full
              h-260px sm:h-400px md:h-auto
              object-cover
            "
          />
        </div>
      </div>
    </section>
  );
}