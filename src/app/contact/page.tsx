import Contact from "@/components/sections/Contact";

export default function ContactPage() {
  return (
    <main className="bg-background relative overflow-hidden min-h-screen">
      {/* Premium Blue Glow Effect (Animated) */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      
      <div className="pt-24 relative z-10">
        <Contact />
      </div>
    </main>
  );
}
