"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import ScrollRevealText from "@/components/ScrollRevealText";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { toast } from "sonner";
import { submitContact } from "@/app/actions";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await submitContact(formData);
    
    if (result?.error) {
      toast.error(result.error);
    } else if (result?.message) {
      toast.success(result.message);
      (e.target as HTMLFormElement).reset();
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-5xl md:text-7xl font-bold text-primary mb-8"
        >
          Let's build something.
        </motion.h2>
        
        <ScrollRevealText 
          text="Currently available for freelance opportunities. Let's build something exceptional together."
          className="font-body text-secondary text-lg max-w-2xl mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <a href="mailto:shaikhhasim2304@gmail.com" title="shaikhhasim2304@gmail.com" className="text-secondary hover:text-accent transition-colors p-3 border border-secondary/20 hover:border-accent rounded-full bg-surface hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Mail size={24} />
          </a>
          <a href="tel:+919637057758" title="+91 96370-57758" className="text-secondary hover:text-accent transition-colors p-3 border border-secondary/20 hover:border-accent rounded-full bg-surface hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Phone size={24} />
          </a>
          <a href="https://github.com/shaikhhasim2304-ai" target="_blank" rel="noopener noreferrer" title="GitHub" className="text-secondary hover:text-accent transition-colors p-3 border border-secondary/20 hover:border-accent rounded-full bg-surface hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/hashim-shaikh-431279320" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-secondary hover:text-accent transition-colors p-3 border border-secondary/20 hover:border-accent rounded-full bg-surface hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Linkedin size={24} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mb-16 font-body text-secondary"
        >
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-accent" />
            <a href="mailto:shaikhhasim2304@gmail.com" className="hover:text-primary transition-colors">shaikhhasim2304@gmail.com</a>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-accent" />
            <a href="tel:+919637057758" className="hover:text-primary transition-colors">+91 96370-57758</a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-md flex flex-col gap-4 text-left"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-body text-sm text-secondary">Name</label>
            <input type="text" id="name" name="name" required className="bg-surface border border-secondary/20 px-4 py-3 text-primary font-body focus:outline-none focus:border-accent transition-colors" placeholder="Jane Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-body text-sm text-secondary">Email</label>
            <input type="email" id="email" name="email" required className="bg-surface border border-secondary/20 px-4 py-3 text-primary font-body focus:outline-none focus:border-accent transition-colors" placeholder="jane@example.com" />
          </div>
          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="message" className="font-body text-sm text-secondary">Message</label>
            <textarea id="message" name="message" required rows={4} className="bg-surface border border-secondary/20 px-4 py-3 text-primary font-body focus:outline-none focus:border-accent transition-colors resize-none" placeholder="Tell me about your project..." />
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-accent text-black font-body font-bold py-4 hover:shadow-[0_4px_12px_rgba(204,255,0,0.3)] transition-all hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none">
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
