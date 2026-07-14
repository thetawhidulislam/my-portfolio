"use client";

import { useEffect, useRef, useState } from "react";
import { profile, skillCategories } from "@/data/site";

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skill"
      className="py-14 font-body"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.92), rgba(255,255,255,.92)), url(${profile.skillsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container">
        <h2 className="section-title text-center text-skill-text normal-case mb-12">
          I Have Skills!
        </h2>

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((group, groupIndex) => {
            const CategoryIcon = group.icon;

            return (
              <div
                key={group.category}
                className="group rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-crimson/30"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(18px)",
                  transitionDelay: `${groupIndex * 100}ms`,
                }}
              >
                {/* Category */}
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-xl bg-crimson/10 p-2 text-crimson">
                      <CategoryIcon size={20} />
                    </div>

                    <h3 className="font-display text-lg font-semibold text-skill-text">
                      {group.category}
                    </h3>
                  </div>

                  <span className="shrink-0 whitespace-nowrap rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500">
                    {group.items.length} Skills
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-body-bg px-3 py-2 text-[13px] font-medium text-skill-text transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson hover:bg-crimson hover:text-white hover:shadow-md"
                      >
                        <Icon size={14} />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
