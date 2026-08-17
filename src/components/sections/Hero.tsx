"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden bg-black">
      
      {/* Background & Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Blue Glow Blob */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[30%] -right-[10%] w-[100vw] h-[100vw] rounded-full bg-[#0066ff] blur-[150px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[0%] right-[0%] w-[50vw] h-[50vw] rounded-full bg-[#00ccff] blur-[120px]" 
        />
        
        {/* Light Rays */}
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ 
            rotate: { duration: 120, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-[50%] right-[0%] w-[150vw] h-[150vw] opacity-40 mix-blend-screen origin-center"
          style={{
            background: 'repeating-conic-gradient(from 45deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.15) 3deg, transparent 6deg)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 60%)'
          }}
        />

        {/* Grid Overlay */}
        <motion.div 
          animate={{ backgroundPosition: ["0px 0px", "3rem 3rem"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(60,161,255,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(60,161,255,0.3)_1px,transparent_1px)] bg-[size:3rem_3rem]"
          style={{ 
            maskImage: 'radial-gradient(ellipse at 80% 20%, black 40%, transparent 80%)', 
            WebkitMaskImage: 'radial-gradient(ellipse at 80% 20%, black 40%, transparent 80%)' 
          }}
        />
        
        {/* Bottom & Left Fade to Black */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent w-1/2" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mt-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6"
        >
          <span className="text-white tracking-tight">HI, I'm Hashim Shaikh,</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-200 to-gray-500 tracking-tight">
            Generative AI & Python Developer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="text-white text-sm md:text-base font-body max-w-lg mb-10 leading-relaxed font-medium"
        >
          Building Gen AI Applications, API Integrations & Immersive 3D Web Experiences | Flask & Building AI Apps | 4 Months intern at @Databinaries
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        >
          <Link href="/work">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 45px rgba(78,176,255,0.8)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-[#4eb0ff] text-white font-display font-bold text-xl hover:bg-[#5ec0ff] transition-colors border-2 border-[#a5dfff]/70 shadow-[0_0_30px_rgba(78,176,255,0.4)] relative overflow-hidden group"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
