"use client";

import { motion } from "framer-motion";

const tools = [
  "Python",
  "OpenAI",
  "LangChain",
  "FastAPI",
  "React",
  "Next.js",
  "Docker",
  "PostgreSQL",
];

export default function ToolsStrip() {
  return (
    <section className="py-12 border-y border-surface bg-background overflow-hidden flex items-center">
      <div className="flex w-full whitespace-nowrap px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex gap-8 md:gap-16 items-center flex-wrap md:flex-nowrap justify-center w-full"
        >
          {tools.map((tool) => (
            <span
              key={tool}
              className="font-display text-xl md:text-2xl font-bold text-secondary grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:text-primary cursor-default"
            >
              {tool}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
