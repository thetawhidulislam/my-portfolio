"use client";

import Image from "next/image";
import { about, profile } from "@/data/site";
import { useTypedRoles } from "@/lib/use-typed-roles";

export function About() {
  const typed = useTypedRoles(profile.roles, 1200);

  return (
    <section id="about" className="py-12 font-body">
      <div className="container">
        <h2 className="section-title">{about.heading}</h2>

        <div className="grid grid-cols-1 md:grid-cols-[42%_1fr] gap-10 items-start mt-10">
          <div className="group relative w-full sm:w-[80%] mx-auto md:mx-0">
            <div className="relative w-full aspect-[4/5] rounded overflow-hidden">
              <Image
                src={about.image}
                alt="Tawhidul Islam"
                fill
                className="object-cover rounded"
                sizes="(max-width: 768px) 80vw, 400px"
              />
              <div className="absolute inset-0 bg-black/55 rounded scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
            </div>

            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-crimson rounded-tl -z-10" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-crimson rounded-br -z-10" />
          </div>

          <div className="w-full">
            <div className="text-2xl font-semibold mb-3 min-h-[2.5rem]">
              {about.intro}{" "}
              <span className="gradient-text capitalize whitespace-nowrap">
                {typed}
              </span>
              <span className="border-r-2 border-crimson ml-1 animate-blink" />
            </div>

            <div className="space-y-4 text-justify text-[15px] leading-relaxed">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 mt-6 mb-2">
              {about.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-bold text-crimson">
                    {s.value}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-crimson mt-5">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
