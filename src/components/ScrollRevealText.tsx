"use client";

import { motion } from "framer-motion";

export default function ScrollRevealText({ text, className = "" }: { text: string; className?: string }) {
  // Split text into an array of characters
  const characters = Array.from(text);

  const containerVariants = {
    hidden: { opacity: 1 }, 
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015, // Extremely fast typing speed for smooth read
      },
    },
  };

  const charVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <motion.p
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-150px" }} // Triggers when scrolled into view
    >
      {characters.map((char, index) => (
        <motion.span key={index} variants={charVariants}>
          {char}
        </motion.span>
      ))}
    </motion.p>
  );
}
