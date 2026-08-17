"use client";

import { motion } from "framer-motion";
import ScrollRevealText from "@/components/ScrollRevealText";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-display text-accent text-sm tracking-widest uppercase mb-8">
            About
          </h2>
          <ScrollRevealText 
            text="I am a builder who lives at the intersection of AI and product design. I don't just write code; I craft systems that solve real problems with elegance and speed. If you want a product that looks premium and performs flawlessly, you're in the right place."
            className="font-display text-2xl md:text-4xl leading-snug md:leading-snug text-primary"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative aspect-[3/4] w-full max-w-sm mx-auto lg:ml-auto rounded-xl overflow-hidden border border-secondary/20 shadow-[0_0_30px_rgba(0,240,255,0.1)] group"
        >
          {/* Subtle overlay for the dark theme feel */}
          <div className="absolute inset-0 bg-accent/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
          <Image 
            src="/profile.jpg" 
            alt="Hashim Shaikh" 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
