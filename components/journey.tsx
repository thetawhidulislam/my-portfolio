"use client";

import { Code2, Server, Database, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const journey = [
  {
    year: "2021",
    title: "Frontend foundations",
    description: "Started HTML, CSS and JavaScript.",
    icon: Code2,
  },
  {
    year: "2023",
    title: "Php and Laravel",
    description: "Started Php and Laravel development.",
    icon: Server,
  },
  {
    year: "2024",
    title: "Full stack with MERN",
    description: "Started Node.js, Express.js, MongoDB and MERN.",
    icon: Database,
  },
  {
    year: "2026",
    title: "Modern full stack engineering",
    description:
      "Learning Next.js, TypeScript, Go, Docker, Redis and building production-ready full stack applications.",
    icon: Rocket,
    current: true,
  },
];

export function Journey() {
  return (
    <section id="journey" className="relative py-16 sm:py-24">
      <div className="container">
        <Reveal className="text-center mb-16">
          <h2 className="section-title normal-case">My Journey</h2>
          <p className="text-sm sm:text-base text-muted max-w-xl mx-auto mt-3">
            A timeline of how I&apos;ve grown as a developer, year by year.
          </p>
        </Reveal>

        <div className="max-w-2xl mx-auto normal-case text-left">
          {journey.map((item, index) => {
            const isLast = index === journey.length - 1;
            const Icon = item.icon;

            return (
              <Reveal key={item.year} delay={index * 120}>
                <div className="flex gap-5 sm:gap-7">
                  {/* marker column */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`relative flex items-center justify-center w-11 h-11 rounded-full border-2 shrink-0 transition-colors duration-300 ${
                        item.current
                          ? "bg-crimson border-crimson text-white"
                          : "bg-white border-crimson/30 text-crimson"
                      }`}
                    >
                      {item.current && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-crimson/40 motion-safe:animate-ping"
                        />
                      )}
                      <Icon size={18} strokeWidth={1.75} className="relative" />
                    </div>
                    {!isLast && (
                      <div className="w-px flex-1 my-1 bg-gradient-to-b from-crimson/40 via-crimson/15 to-transparent" />
                    )}
                  </div>

                  {/* content */}
                  <div className={`group flex-1 ${isLast ? "" : "pb-10"}`}>
                    <div className="rounded-2xl border border-black/5 bg-white/70 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold uppercase tracking-widest text-crimson/70">
                          {item.year}
                        </span>
                        {item.current && (
                          <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-crimson text-white">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-black mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
