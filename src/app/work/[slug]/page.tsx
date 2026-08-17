import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return {
    title: `Project: ${params.slug.replace(/-/g, ' ')} | Hashim Shaikh`,
  };
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  return (
    <main className="bg-background pb-24">
      <div className="pt-24 md:pt-32 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
        <Link href="/work" className="inline-flex items-center gap-2 text-secondary hover:text-accent font-body mb-12 transition-colors">
          <ArrowLeft size={16} /> Back to work
        </Link>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 capitalize">
          {params.slug.replace(/-/g, " ")}
        </h1>
        <div className="h-96 w-full bg-surface rounded-sm mb-12 flex items-center justify-center">
          <span className="text-secondary/50 font-display tracking-widest">HERO IMAGE</span>
        </div>
        <div className="prose prose-invert prose-lg font-body max-w-none">
          <p className="text-secondary leading-relaxed">
            This is a deep dive into the {params.slug.replace(/-/g, " ")} project. 
            Here we discuss the problem, the architecture, and the final solution.
          </p>
        </div>
      </div>
    </main>
  );
}
