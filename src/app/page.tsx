import Hero from "@/components/sections/Hero";
import ToolsStrip from "@/components/sections/ToolsStrip";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <main className="bg-background">
      <Hero />
      <ToolsStrip />
      <About />
      <footer className="py-8 text-center text-secondary font-body text-sm border-t border-surface/50">
        <p>© {new Date().getFullYear()} Hashim Shaikh. Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  );
}
