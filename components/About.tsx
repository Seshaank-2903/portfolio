import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function About() {
  return (
    <section id="about" className={`${inter.variable} ${playfair.variable} relative w-full py-24 bg-white font-sans border-t border-gray-100`}>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* --- SECTION HEADER --- */}
        <div className="mb-16 max-w-2xl">
           <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-12 bg-orange-600"></span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500">The Journey</span>
           </div>
           <h2 className="text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
             <span className="font-light text-gray-600">Forged in Logic,</span> <br/>
             <span className="font-[family-name:var(--font-playfair)] italic font-bold">Driven by Impact.</span>
           </h2>
           <p className="text-gray-600 leading-relaxed text-lg font-light">
             I am an aspiring SDE currently navigating the depths of computer science at Jain University. My goal is simple: to build software that is not just functional, but architecturally sound and delightful to use.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* --- COLUMN 1: EDUCATION --- */}
          <div>
            <h3 className="text-2xl font-[family-name:var(--font-playfair)] italic text-gray-900 mb-8 flex items-center gap-4">
              Education
              <span className="h-[1px] flex-grow bg-gray-200"></span>
            </h3>

            <div className="relative border-l border-gray-200 pl-8 space-y-12">
              
              {/* Education Item 1 */}
              <div className="relative group">
                {/* Timeline Dot */}
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-orange-600 bg-white group-hover:bg-orange-600 transition-colors"></span>
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                   <h4 className="text-lg font-bold text-gray-900">Jain University</h4>
                   <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">2023 — Present</span>
                </div>
                <p className="text-sm font-medium text-gray-500 mb-4">B.E. in Information Science & Engineering</p>
                
                <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside marker:text-gray-300">
                  <li>Current CGPA: <span className="font-semibold text-gray-900">[Add Score]</span></li>
                  <li>Focus: Data Structures, Algorithms, OS, DBMS</li>
                  <li>Key Project: Smart Campus System (Java/SQL)</li>
                </ul>
              </div>

              {/* Education Item 2 (High School / PU) */}
              <div className="relative group opacity-70 hover:opacity-100 transition-opacity">
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-gray-300 bg-white"></span>
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                   <h4 className="text-lg font-bold text-gray-900">[Your PU College]</h4>
                   <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">2021 — 2023</span>
                </div>
                <p className="text-sm font-medium text-gray-500">Pre-University Course (PCMC)</p>
              </div>

            </div>
          </div>

          {/* --- COLUMN 2: EXPERIENCE --- */}
          <div>
            <h3 className="text-2xl font-[family-name:var(--font-playfair)] italic text-gray-900 mb-8 flex items-center gap-4">
              Experience
              <span className="h-[1px] flex-grow bg-gray-200"></span>
            </h3>

            <div className="space-y-6">
              
              {/* Experience Item 1 (Placeholder for Internship) */}
              <div className="group bg-slate-50 border border-gray-100 p-6 rounded-sm hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300">
                 <div className="flex justify-between items-start mb-4">
                    <div>
                       <h4 className="text-lg font-bold text-gray-900">Software Intern</h4>
                       <p className="text-sm text-gray-500">Seeking Opportunities / [Company Name]</p>
                    </div>
                    <span className="px-3 py-1 bg-white border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-500 rounded-sm">
                       Incoming
                    </span>
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    Actively looking for Summer 2025 internships in Full Stack Development or Backend Engineering. Ready to apply skills in Java, React, and Cloud technologies.
                 </p>
              </div>

              {/* Experience Item 2 (Club / Leadership) */}
              <div className="group bg-white border border-gray-200 p-6 rounded-sm hover:border-gray-300 transition-all">
                 <div className="flex justify-between items-start mb-2">
                    <div>
                       <h4 className="text-lg font-bold text-gray-900">Technical Lead</h4>
                       <p className="text-sm text-gray-500">[Club Name / Hackathon Team]</p>
                    </div>
                    <span className="text-xs font-mono text-gray-400">2024</span>
                 </div>
                 <p className="text-sm text-gray-600 leading-relaxed">
                    Led a team of 4 to build a hackathon project. Mentored juniors in Python and basic web development workshops.
                 </p>
              </div>

            </div>

            {/* Resume Download Block */}
            <div className="mt-8 pt-8 border-t border-gray-100">
               <a href="/resume.pdf" className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-gray-900 hover:text-orange-600 transition-colors group">
                  <span className="h-px w-8 bg-gray-900 group-hover:bg-orange-600 transition-colors"></span>
                  Download Full Resume
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
               </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}