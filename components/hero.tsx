"use client";

import { Facebook, Github, Linkedin, Twitter, LucideIcon } from "lucide-react";
import { profile, socials } from "@/data/site";
import { useTypedRoles } from "@/lib/use-typed-roles";

const iconMap: Record<string, LucideIcon> = {
  Facebook,
  Twitter,
  LinkedIn: Linkedin,
  GitHub: Github,
};

export function Hero() {
  const typed = useTypedRoles(profile.roles);

  return (
    <section
      id="home"
      className="relative flex items-center min-h-screen text-white font-display overflow-x-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(58,56,56,0.911)), url(${profile.heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container pt-24">
        <div className="max-w-2xl">
          <div className="text-lg md:text-2xl font-normal text-white/80 tracking-wide">
            Hello, My Name Is
          </div>
          <div className="text-5xl md:text-[75px] font-extrabold text-gold leading-tight -ml-0.5">
            Tawhidul Islam
          </div>
          <div className="text-2xl md:text-[32px] font-medium text-white/90 my-2">
            And I&apos;m a{" "}
            <span className="font-serif gradient-text capitalize font-semibold">
              {typed}
            </span>
            <span className="border-r-2 border-gold ml-1 animate-blink" />
          </div>

          <div className="mt-2 mb-6">
            <ul className="flex gap-0">
              {socials.map((s) => {
                const Icon = iconMap[s.label];
                return (
                  <li key={s.label} className="py-1 pr-3">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="social-circle"
                    >
                      {Icon && <Icon size={18} />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <a href={profile.resumeHref} className="btn-outline-gradient">
            Resume
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-xs tracking-wide uppercase">Scroll</span>
          <svg
            width="20"
            height="32"
            viewBox="0 0 20 32"
            fill="none"
            className="opacity-80"
          >
            <rect x="1" y="1" width="18" height="30" rx="9" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="9" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}