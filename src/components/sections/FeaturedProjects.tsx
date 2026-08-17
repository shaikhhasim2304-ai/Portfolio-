"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import Image from "next/image";

const featuredProjects = [
  {
    title: "01. VidBrief AI",
    description: "An intelligent AI-powered video summarization tool built with TypeScript. Extracts key insights and briefs from video content.",
    tags: ["TypeScript", "AI", "Next.js"],
    link: "https://github.com/shaikhhasim2304-ai/vidbrief-ai",
    github: "https://github.com/shaikhhasim2304-ai/vidbrief-ai",
    image: "/vidbrief.jpg"
  },
  {
    title: "02. Octobird AI",
    description: "A modern Generative AI web application focusing on delivering seamless AI-driven interactions.",
    tags: ["TypeScript", "Generative AI", "Web"],
    link: "https://github.com/shaikhhasim2304-ai/octobird-ai",
    github: "https://github.com/shaikhhasim2304-ai/octobird-ai",
    image: "/octobird.jpg"
  },
  {
    title: "03. Python AI Chatbot",
    description: "A robust backend conversational AI agent built in Python, capable of understanding context and delivering smart responses.",
    tags: ["Python", "LLM", "Backend"],
    link: "https://github.com/shaikhhasim2304-ai/chatbot",
    github: "https://github.com/shaikhhasim2304-ai/chatbot",
    image: "/chatbot.jpg"
  },
  {
    title: "04. Franck Muller Luxury Clone",
    description: "A high-fidelity, pixel-perfect frontend clone of the Franck Muller luxury watch website, demonstrating advanced CSS and animation skills.",
    tags: ["CSS", "UI/UX", "Frontend"],
    link: "https://github.com/shaikhhasim2304-ai/franck-muller-watch",
    github: "https://github.com/shaikhhasim2304-ai/franck-muller-watch",
    image: "/franck.jpg"
  },
  {
    title: "05. Immersive 3D Solar System",
    description: "Interactive 3D web experience of planets and terrains with realistic visuals using Three.js and PBR materials.",
    tags: ["Three.js", "WebGL", "GSAP"],
    link: "https://github.com/shaikhhasim2304-ai/portfolio-website",
    github: "https://github.com/shaikhhasim2304-ai/portfolio-website",
    image: "/solar.jpg"
  },
  {
    title: "06. AI Speech Processing",
    description: "End-to-end voice AI for text-to-speech and speech-to-speech translation using open-source TTS APIs.",
    tags: ["Python", "Speech-to-Speech", "AI"],
    link: "https://github.com/shaikhhasim2304-ai/ai-speech",
    github: "https://github.com/shaikhhasim2304-ai/ai-speech",
    image: "/speech.jpg"
  },
];

const otherProjects = [
  { name: "07. Franck Muller Vanguard", desc: "Secondary iteration of the luxury watch clone.", lang: "CSS", url: "https://github.com/shaikhhasim2304-ai/franck-muller-vanguard" },
  { name: "08. Drive Files Manager", desc: "Python utility for managing and scraping files.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/drive-files" },
  { name: "09. Experimental Scripts", desc: "Experimental data processing scripts.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/unknown" },
  { name: "10. Weather Data Agent", desc: "AI agent configured to fetch and analyze weather data.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/weather-agent" },
  { name: "11. YouTube Summarizer", desc: "Utility script to parse and summarize YouTube videos.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/yt-summarizer" },
  { name: "12. Algorithms & Logic", desc: "Algorithmic logic and data structure exercises.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/assignment" },
  { name: "13. Task Automation CLI", desc: "CLI tool for local task automation.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/task" },
  { name: "14. All-in-One Toolkit", desc: "A toolkit repository consolidating various python utilities.", lang: "Python", url: "https://github.com/shaikhhasim2304-ai/all-in-one" },
  { name: "15. Octobird AI (V2)", desc: "Updated iteration of the Octobird Generative AI app.", lang: "TypeScript", url: "https://github.com/shaikhhasim2304-ai/octobird-ai-updated" },
  { name: "16. Default Portfolio", desc: "Legacy portfolio configuration files.", lang: "TypeScript", url: "https://github.com/shaikhhasim2304-ai/portfolio-default" },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-accent text-sm tracking-widest uppercase mb-12 md:mb-20"
        >
          Featured Work
        </motion.h2>

        {/* Featured Projects Large Layout */}
        <div className="flex flex-col gap-12 md:gap-16 mb-32">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-7 h-64 md:h-96 w-full bg-surface rounded-xl overflow-hidden relative border border-secondary/20 shadow-[0_0_25px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
                </div>
              </div>
              
              <div className="md:col-span-5 flex flex-col items-start z-10 md:-ml-12 p-6 md:p-8 bg-surface/95 backdrop-blur-md border border-secondary/30 rounded-xl shadow-xl transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-body font-medium px-3 py-1 bg-background text-secondary border border-secondary/20 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-body text-secondary mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-6 mt-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors flex items-center gap-2 font-body font-medium text-sm">
                    <Github size={18} /> Code
                  </a>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors flex items-center gap-2 font-body font-medium text-sm">
                    Live Demo <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Open Source Projects Grid */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-accent text-sm tracking-widest uppercase mb-12"
        >
          Other Open Source Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="block p-6 bg-surface border border-secondary/20 rounded-xl hover:border-accent/50 hover:bg-surface/80 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <Github size={24} className="text-primary group-hover:text-accent transition-colors" />
                <ArrowUpRight size={20} className="text-secondary group-hover:text-accent transition-colors opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary mb-2 group-hover:text-accent transition-colors">{project.name}</h3>
              <p className="font-body text-secondary text-sm mb-6 h-10 line-clamp-2">{project.desc}</p>
              <div className="flex items-center gap-2 mt-auto">
                <span className="w-2 h-2 rounded-full bg-accent/80" />
                <span className="font-body text-xs text-secondary/80">{project.lang}</span>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
