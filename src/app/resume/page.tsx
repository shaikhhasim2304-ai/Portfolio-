"use client";

import Image from "next/image";
import ScrollRevealText from "@/components/ScrollRevealText";

export default function ResumePage() {
  return (
    <main className="bg-background pb-24 relative overflow-hidden min-h-screen">
      {/* Premium Blue Glow Effect (Animated) */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />

      <div className="pt-24 md:pt-32 px-6 md:px-12 lg:px-24 max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-accent/50 shadow-[0_0_15px_rgba(0,240,255,0.3)] shrink-0">
              <Image src="/profile.jpg" alt="Hashim Shaikh" width={128} height={128} className="object-cover w-full h-full" />
            </div>
            <div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-2">Resume</h1>
              <ScrollRevealText 
                text="Junior AI & Python Developer."
                className="font-body text-secondary text-lg"
              />
            </div>
          </div>
          <button className="h-12 px-8 bg-primary text-background font-body font-bold rounded-none hover:bg-accent hover:text-black transition-colors shrink-0 border border-primary/20">
            Download PDF
          </button>
        </div>
        
        <div className="space-y-20">
          
          {/* Summary */}
          <section>
            <h2 className="font-display text-xl text-accent uppercase tracking-widest mb-8 border-b border-surface pb-4">Summary</h2>
            <p className="font-body text-secondary leading-relaxed text-lg">
              Passionate and driven Junior AI & Python Developer with hands-on expertise in building advanced full-stack web applications, multi-model AI architectures, RAG pipelines, REST APIs, media downloading utilities, and multimodal speech/image processing applications. Eager to bring a strong foundation in modern AI frameworks and scalable backend design to an impactful internship or remote role.
            </p>
          </section>

          {/* Education */}
          <section>
            <h2 className="font-display text-xl text-accent uppercase tracking-widest mb-8 border-b border-surface pb-4">Education</h2>
            <div>
              <h3 className="font-display text-2xl font-bold text-primary">Gen AI & Python Programming (Intensive Program)</h3>
              <p className="font-body text-accent mb-4">Data Binaries</p>
              <ul className="list-disc list-inside font-body text-secondary space-y-2 leading-relaxed">
                <li>Built a robust understanding of core Python programming, data types, logic structures, and package/library management.</li>
                <li>Developed secure backend routing systems using Flask and managed seamless RESTful API configurations and integrations.</li>
                <li>Implemented advanced Generative AI workflows, focusing on conversational interfaces, multi-model execution pipelines, and document-based RAG architectures.</li>
              </ul>
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="font-display text-xl text-accent uppercase tracking-widest mb-8 border-b border-surface pb-4">Skills & Technologies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-body font-bold text-primary mb-4">Programming Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {["Python", "JavaScript", "HTML5", "CSS3"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface text-secondary border border-secondary/20 text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-body font-bold text-primary mb-4">AI & Multimodal AI</h3>
                <div className="flex flex-wrap gap-2">
                  {["Generative AI", "Text-to-Image", "TTS & Speech", "Multi-Model Orchestration", "RAG Systems", "Vector Databases", "Prompt Engineering", "LLM Integration"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface text-secondary border border-secondary/20 text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-body font-bold text-primary mb-4">Backend Development</h3>
                <div className="flex flex-wrap gap-2">
                  {["Flask", "REST APIs", "Async Downloading", "JSON Parsing", "Backend Routing"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface text-secondary border border-secondary/20 text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-body font-bold text-primary mb-4">Frontend & WebGL</h3>
                <div className="flex flex-wrap gap-2">
                  {["Three.js", "PBR Materials", "GSAP", "React", "Tailwind CSS"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface text-secondary border border-secondary/20 text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-body font-bold text-primary mb-4">Developer Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {["Git", "GitHub", "VS Code", "Postman", "FFmpeg"].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-surface text-secondary border border-secondary/20 text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-body font-bold text-primary mb-4">Strengths</h3>
                <ul className="list-disc list-inside font-body text-secondary space-y-1">
                  <li>Problem Solving</li>
                  <li>Fast Learner</li>
                  <li>Adaptable & Collaborative</li>
                  <li>Detail Oriented</li>
                  <li>Clean & Scalable Code</li>
                  <li>AI-Driven Solution Mindset</li>
                </ul>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
