import FeaturedProjects from "@/components/sections/FeaturedProjects";
import ScrollRevealText from "@/components/ScrollRevealText";

export default function WorkPage() {
  return (
    <main className="bg-background pb-24 relative overflow-hidden min-h-screen">
      {/* Premium Blue Glow Effect (Animated) */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />

      <div className="pt-24 md:pt-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative z-10">
        <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">Selected Work</h1>
        <ScrollRevealText 
          text="A collection of systems, pipelines, and products I've engineered."
          className="font-body text-secondary text-xl max-w-2xl mb-12"
        />
      </div>
      <div className="relative z-10">
        <FeaturedProjects />
      </div>
    </main>
  );
}
