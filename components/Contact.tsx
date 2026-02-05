'use client';

import { Inter, Playfair_Display } from "next/font/google";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("seshank.kv@example.com"); // Replace with actual email
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className={`${inter.variable} ${playfair.variable} relative w-full py-24 bg-zinc-950 text-white font-sans overflow-hidden`}>
      
      {/* Background Grid (Dark Mode Version) */}
      <div className="absolute inset-0 z-0 opacity-[0.1]"
        style={{
          backgroundImage: `linear-gradient(#52525b 1px, transparent 1px), linear-gradient(90deg, #52525b 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* --- LEFT COLUMN: Header & Info --- */}
          <div>
             <div className="flex items-center gap-3 mb-6">
                <span className="h-[1px] w-12 bg-orange-500"></span>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500">Contact</span>
             </div>
             
             <h2 className="text-5xl lg:text-7xl leading-none mb-8">
               <span className="font-light text-zinc-400 block mb-2">Have an idea?</span>
               <span className="font-[family-name:var(--font-playfair)] italic font-bold">Let&apos;s Build It.</span>
             </h2>

             <p className="text-zinc-400 text-lg leading-relaxed max-w-md mb-12 font-light">
                I am currently open to internship opportunities and freelance projects. If you have a question or just want to say hi, I&apos;ll try my best to get back to you!
             </p>

             {/* Contact Details */}
             <div className="space-y-8">
                
                {/* Email Box */}
                <div>
                   <p className="text-xs font-bold uppercase tracking-widest text-zinc-600 mb-2">Email Me</p>
                   <div className="flex items-center gap-4 group cursor-pointer" onClick={handleCopyEmail}>
                      <span className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] hover:text-orange-500 transition-colors">
                         seshank.kv@example.com
                      </span>
                      <button className="p-2 rounded-full border border-zinc-700 text-zinc-500 group-hover:text-white group-hover:border-white transition-all">
                         {copied ? (
                            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                         ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                         )}
                      </button>
                   </div>
                </div>

                {/* Social Links */}
                <div className="flex gap-8 pt-4">
                   {['LinkedIn', 'GitHub', 'Twitter'].map((social) => (
                      <a key={social} href="#" className="text-sm font-bold uppercase tracking-widest text-zinc-500 hover:text-white hover:underline decoration-orange-500 underline-offset-8 transition-all">
                         {social}
                      </a>
                   ))}
                </div>

             </div>
          </div>

          {/* --- RIGHT COLUMN: The Form --- */}
          <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 md:p-12 rounded-sm">
             <form className="space-y-8">
                
                <div className="group">
                   <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 group-focus-within:text-orange-500 transition-colors">Your Name</label>
                   <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl text-white focus:outline-none focus:border-orange-500 transition-colors placeholder:text-zinc-700" />
                </div>

                <div className="group">
                   <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 group-focus-within:text-orange-500 transition-colors">Email Address</label>
                   <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl text-white focus:outline-none focus:border-orange-500 transition-colors placeholder:text-zinc-700" />
                </div>

                <div className="group">
                   <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 group-focus-within:text-orange-500 transition-colors">Message</label>
                   <textarea rows={4} placeholder="Hello, I'd like to discuss..." className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl text-white focus:outline-none focus:border-orange-500 transition-colors placeholder:text-zinc-700 resize-none"></textarea>
                </div>

                <div className="pt-4">
                   <button type="button" className="group w-full py-4 bg-white text-zinc-900 text-sm font-bold uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                      Send Message
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                   </button>
                </div>

             </form>
          </div>

        </div>

        {/* Footer Credit (Optional) */}
        <div className="mt-24 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest">
           <p>© 2026 Seshank KV. All Rights Reserved.</p>
           <p>Bengaluru, India</p>
        </div>

      </div>
    </section>
  );
}