import Image from "next/image";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function Work() {
  return (
    <section id="work" className={`${inter.variable} ${playfair.variable} relative w-full py-24 bg-slate-50 font-sans`}>
      
      {/* Background Grid (Consistent with Hero) */}
      <div className="absolute inset-0 z-0 opacity-[0.3]"
        style={{
          backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
           <div>
              <div className="flex items-center gap-3 mb-4">
                 <span className="h-[1px] w-12 bg-orange-600"></span>
                 <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500">Selected Works</span>
              </div>
              <h2 className="text-4xl md:text-5xl text-gray-900 leading-tight">
                <span className="font-light text-gray-600">Engineering</span> <br/>
                <span className="font-[family-name:var(--font-playfair)] italic font-bold">Excellence.</span>
              </h2>
           </div>
           
           <p className="max-w-xs text-sm text-gray-500 leading-relaxed border-l border-gray-300 pl-4">
              A collection of technical projects focusing on scalability, performance, and clean architecture.
           </p>
        </div>

        {/* --- BENTO GRID START --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[300px] gap-4">

          {/* PROJECT 1: Large Featured (Spans 2x2) */}
          <div className="md:col-span-2 md:row-span-2 group relative bg-white border border-gray-200 rounded-sm overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500">
             <div className="absolute inset-0 z-0">
                {/* REPLACE with project screenshot */}
                <Image 
                  src="/images/project1.jpg" 
                  alt="Project 1" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent"></div>
             </div>
             
             <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
                <div className="flex justify-between items-end">
                   <div>
                      <span className="inline-block px-2 py-1 mb-3 text-[10px] font-bold uppercase tracking-widest text-white border border-white/30 backdrop-blur-md rounded-sm">
                        Full Stack
                      </span>
                      <h3 className="text-3xl text-white font-[family-name:var(--font-playfair)] italic mb-2">
                         E-Commerce Engine
                      </h3>
                      <p className="text-gray-300 text-sm max-w-sm line-clamp-2">
                         A scalable microservices-based backend built with Java Spring Boot and React. Handles 10k+ concurrent requests.
                      </p>
                   </div>
                   <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center text-gray-900 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                   </div>
                </div>
             </div>
          </div>

          {/* PROJECT 2: Tall Vertical (Spans 1x2) */}
          <div className="md:col-span-1 md:row-span-2 group relative bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden p-8 flex flex-col justify-between hover:bg-zinc-800 transition-colors duration-500">
             <div>
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                   <span className="font-mono text-xl">AI</span>
                </div>
                <h3 className="text-2xl text-white font-[family-name:var(--font-playfair)] mb-2">
                   Neural Net Visualizer
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                   Python-based tool to visualize complex neural network layers in real-time. Used for academic research.
                </p>
             </div>
             
             <div className="space-y-3">
                <div className="h-[1px] w-full bg-zinc-700"></div>
                <div className="flex flex-wrap gap-2">
                   {['Python', 'TensorFlow', 'D3.js'].map(tag => (
                      <span key={tag} className="text-[10px] text-zinc-500 uppercase tracking-wider border border-zinc-700 px-2 py-1 rounded-sm">
                         {tag}
                      </span>
                   ))}
                </div>
             </div>
          </div>

          {/* PROJECT 3: Standard Card (Spans 1x1) */}
          <div className="md:col-span-1 md:row-span-1 group relative bg-white border border-gray-200 rounded-sm p-6 flex flex-col justify-between hover:border-orange-500 transition-colors duration-300">
             <div className="flex justify-between items-start">
                <h3 className="text-xl text-gray-900 font-bold">Task API</h3>
                <svg className="w-5 h-5 text-gray-300 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
             </div>
             <div>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">High-performance REST API with 99.9% uptime.</p>
                <div className="flex gap-2">
                   <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                   <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                </div>
             </div>
          </div>

          {/* DECORATIVE BLOCK: "More on GitHub" (Spans 1x1) */}
          <div className="md:col-span-1 md:row-span-1 bg-orange-600 rounded-sm p-6 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-gray-900 transition-colors duration-500">
             <h3 className="text-3xl font-[family-name:var(--font-playfair)] italic text-white mb-2">15+</h3>
             <p className="text-orange-100 text-xs font-bold uppercase tracking-widest group-hover:text-white">
                More on GitHub
             </p>
          </div>

          {/* PROJECT 4: Wide Card (Spans 2x1) */}
          <div className="md:col-span-2 md:row-span-1 group relative bg-white border border-gray-200 rounded-sm overflow-hidden flex items-center hover:shadow-lg transition-all">
             <div className="w-1/2 h-full relative">
                <Image 
                  src="/images/project2.jpg" 
                  alt="Project 4" 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
             </div>
             <div className="w-1/2 p-6 md:p-8">
                <h3 className="text-xl text-gray-900 font-bold mb-2">Cloud Dashboard</h3>
                <p className="text-sm text-gray-500 mb-4">AWS resource management UI.</p>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 group-hover:underline cursor-pointer">
                   View Case Study
                </span>
             </div>
          </div>

        </div>
        {/* --- BENTO GRID END --- */}

      </div>
    </section>
  );
}