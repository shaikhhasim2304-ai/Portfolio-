"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-24 h-20 bg-background/80 backdrop-blur-md border-b border-surface">
      <Link href="/" className="font-display font-bold text-xl tracking-tight relative group">
        <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-shine bg-clip-text text-transparent">
          Hashim Shaikh
        </span>
        <span className="text-accent">.</span>
      </Link>
      
      <div className="flex items-center gap-6 md:gap-8">
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body text-sm font-medium transition-colors hover:text-accent ${
                pathname === link.href ? "text-accent" : "text-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-secondary hover:text-accent transition-colors p-2"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        )}
      </div>
    </nav>
  );
}
