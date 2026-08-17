"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "🤖 Generative AI Solutions",
    description: "Building custom LLM applications, designing efficient RAG pipelines, and deploying smart AI chatbots.",
  },
  {
    title: "⚙️ Python & Backend",
    description: "Developing robust APIs using Flask/FastAPI, automating complex workflows, and data processing.",
  },
  {
    title: "🌐 3D Web & Integrations",
    description: "Crafting immersive 3D web experiences and seamlessly integrating APIs (OpenAI, Stripe) into existing architectures.",
  },
];

export default function WhatIDo() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 lg:px-24 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-accent text-sm tracking-widest uppercase mb-12 md:mb-20"
        >
          What I Do
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="flex flex-col group"
            >
              <div className="h-px w-full bg-secondary/30 mb-8 transition-colors group-hover:bg-accent" />
              <h3 className="font-display text-2xl font-bold text-primary mb-4">
                {service.title}
              </h3>
              <p className="font-body text-secondary leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
