import Image from "next/image";
import { Inter, Playfair_Display } from "next/font/google";

// 1. Setup Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function HeroClean() {
  return (
    <section
      className={`${inter.variable} ${playfair.variable} relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 font-sans`}
    >
      {/* --- BACKGROUND: Subtle Grid --- */}
      <div
        className="absolute inset-0 z-0 opacity-[0.3]"
        style={{
          backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Radial fade to focus attention on center */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50/90 z-0"></div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center px-6 lg:px-12 relative z-10">
        {/* --- LEFT COLUMN: Typography --- */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left pt-10 lg:pt-0">
          <h1 className="text-5xl lg:text-[5.5rem] leading-[1.05] text-gray-900">
            <span className="block font-light text-gray-600 tracking-tight">
              Designing Logic,
            </span>
            <span className="font-[family-name:var(--font-playfair)] italic font-medium">
              Crafting Code.
            </span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light border-l-2 border-orange-500 pl-6">
            Hi, I&apos;m{" "}
            <strong className="text-gray-900 font-semibold">Seshank KV</strong>.
            An Information Science engineer transforming abstract problems into
            reliable software solutions.
          </p>

          {/* Minimal Tech List */}
          <div className="flex flex-wrap gap-3 pt-4 justify-center lg:justify-start">
            {["Java", "Python", "React", "Cloud Architecture"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white border border-gray-200 shadow-sm text-sm font-medium text-gray-600 rounded-lg cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 pt-6 justify-center lg:justify-start">
            <button className="group relative px-8 py-4 bg-gray-900 text-white text-sm font-bold uppercase tracking-widest overflow-hidden rounded-sm transition-all hover:bg-orange-600">
              <span className="relative z-10 group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                Explore Projects
                <span className="text-xl leading-none">→</span>
              </span>
            </button>
            <button className="px-8 py-4 border-b border-gray-300 text-gray-800 text-sm font-bold uppercase tracking-widest hover:border-gray-900 transition-colors">
              Resume
            </button>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Clean Visual --- */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end pb-10 lg:pb-0">
          {/* Soft Glow Effects */}
          <div className="absolute top-10 -right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply blur-3xl opacity-60 animate-[pulse_6s_infinite]"></div>
          <div className="absolute -bottom-10 right-20 w-72 h-72 bg-gray-200 rounded-full mix-blend-multiply blur-3xl opacity-60"></div>

          {/* The Image Stack - No Text Labels */}
          <div className="relative w-[300px] h-[400px] sm:w-[340px] sm:h-[450px]">
            {/* Photo Frame */}
            <div className="absolute inset-0 bg-white p-2 shadow-2xl -rotate-2 transition-transform duration-700 hover:rotate-0 z-20 border border-gray-100 rounded-sm">
              <div className="relative w-full h-full bg-gray-100 overflow-hidden">
                {/* REPLACE SRC */}
                <Image
                  src="/seshank.jpeg"
                  alt="Seshank KV"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
                />
              </div>
            </div>

            {/* Minimal Border Frame behind (Purely geometric) */}
            <div className="absolute inset-0 border-2 border-gray-900 bg-transparent rotate-3 z-10 rounded-sm"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
