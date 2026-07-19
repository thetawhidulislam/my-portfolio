"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ExternalLink, Github, Server, X } from "lucide-react";
import { projects } from "@/data/site";

type Project = (typeof projects)[number];

const PAGE_SIZE = 3;

const TAG_STYLES: Record<string, string> = {
  HTML: "bg-orange-50 text-orange-600 border-orange-200",
  CSS: "bg-blue-50 text-blue-600 border-blue-200",
  JavaScript: "bg-yellow-50 text-yellow-700 border-yellow-300",
  ReactJS: "bg-cyan-50 text-cyan-700 border-cyan-200",
  "Next.js": "bg-gray-100 text-gray-800 border-gray-300",
  MongoDB: "bg-green-50 text-green-700 border-green-200",
  "Node.js": "bg-lime-50 text-lime-700 border-lime-300",
  "Tailwind CSS": "bg-sky-50 text-sky-600 border-sky-200",
  "Express.js": "bg-gray-100 text-gray-700 border-gray-300",
  Stripe: "bg-indigo-50 text-indigo-600 border-indigo-200",
  "Firebase Authentication": "bg-amber-50 text-amber-700 border-amber-200",
  "Firebase Hosting": "bg-amber-50 text-amber-700 border-amber-200",
};

function TagBadge({ tag, size = "sm" }: { tag: string; size?: "sm" | "xs" }) {
  const style =
    TAG_STYLES[tag] ?? "bg-crimson/5 text-crimson border-crimson/25";
  const sizeClass = size === "xs" ? "text-xs px-2 py-1" : "text-xs px-2.5 py-1";
  return (
    <span
      className={`inline-block border font-semibold rounded-full ${style} ${sizeClass}`}
    >
      {tag}
    </span>
  );
}

function parseTechStack(techStack: string): string[] {
  return techStack
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function cleanProse(text: string): string {
  return text
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join(" ")
    .trim();
}

function hasLink(href?: string): href is string {
  return Boolean(href) && href !== "#";
}

function ProjectLink({
  href,
  icon,
  label,
}: {
  href?: string;
  icon: React.ReactNode;
  label: string;
}) {
  const enabled = hasLink(href);

  const content = (
    <>
      <span
        className={`flex items-center justify-center w-9 h-9 rounded-md shrink-0 transition-colors duration-200 ${
          enabled
            ? "bg-crimson/10 text-crimson group-hover:bg-crimson group-hover:text-white"
            : "bg-gray-200 text-gray-400"
        }`}
      >
        {icon}
      </span>
      <span
        className={`text-sm font-medium ${enabled ? "text-black" : "text-gray-400"}`}
      >
        {label}
      </span>
      {!enabled && (
        <span className="ml-auto text-[11px] font-semibold uppercase tracking-wide text-gray-400">
          Coming Soon
        </span>
      )}
    </>
  );

  if (!enabled) {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-lg border border-black/10 bg-gray-50 cursor-not-allowed select-none"
        aria-disabled="true"
        title="Not available yet"
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 px-4 py-3 rounded-lg border border-black/10 bg-white hover:border-crimson hover:bg-crimson/5 transition-colors duration-200 text-left group"
    >
      {content}
    </Link>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const techStack = parseTechStack(project.techStack);
  const challenges = cleanProse(project.challenges);
  const futurePlans = cleanProse(project.futurePlans);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:p-8 bg-black/75 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px] mt-6 mb-10 bg-white rounded-xl shadow-2xl text-left normal-case grid grid-cols-1 md:grid-cols-[42%_1fr] overflow-hidden md:h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-crimson text-white flex items-center justify-center transition-colors"
        >
          <X size={18} />
        </button>

        <div className="bg-gray-50 p-5 md:overflow-y-auto md:min-h-0 space-y-5">
          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          <div className="space-y-2">
            <ProjectLink
              href={project.liveHref}
              icon={<ExternalLink size={16} />}
              label="Live Demo"
            />
            <ProjectLink
              href={project.clientHref}
              icon={<Github size={16} />}
              label="Client Repository"
            />
            <ProjectLink
              href={project.serverHref}
              icon={<Server size={16} />}
              label="Server Repository"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8 md:overflow-y-auto md:min-h-0">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-black mb-5">
            {project.title}
          </h3>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-500 uppercase text-sm mb-3">
              Main Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <TagBadge key={tech} tag={tech} />
              ))}
            </div>
          </div>

          <hr className="my-6" />

          <div className="mb-6">
            <h4 className="font-semibold text-gray-500 uppercase text-sm mb-3">
              Brief Description
            </h4>
            <p className="leading-7 text-[#333]">{project.description}</p>
          </div>

          <hr className="my-6" />

          <div className="mb-6">
            <h4 className="font-semibold text-gray-500 uppercase text-sm mb-3">
              Key Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-crimson shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <hr className="my-6" />

          <div className="mb-6">
            <h4 className="font-semibold text-gray-500 uppercase text-sm mb-3">
              Challenges Faced
            </h4>
            <p className="leading-7 text-[#333]">{challenges}</p>
          </div>

          <hr className="my-6" />

          <div>
            <h4 className="font-semibold text-gray-500 uppercase text-sm mb-3">
              Future Improvements
            </h4>
            <p className="leading-7 text-[#333]">{futurePlans}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  delayMs,
}: {
  project: Project;
  delayMs: number;
}) {
  const [active, setActive] = useState(false);

  return (
    <>
      <div
        className="group bg-white w-full max-w-[350px] rounded-xl overflow-hidden border border-black/5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl text-left animate-[projectFadeUp_0.5s_ease_both]"
        style={{ animationDelay: `${delayMs}ms` }}
      >
        <div className="relative w-full h-[190px] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="320px"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
        </div>

        <div className="p-4">
          <h3 className="text-xl font-semibold mb-1.5">{project.title}</h3>
          <p className="text-sm text-muted mb-3 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} size="xs" />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActive(true)}
              className="flex-1 inline-flex items-center justify-center bg-crimson hover:bg-crimson-dark text-white text-xs font-semibold px-2 py-2 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              Details
            </button>

            {hasLink(project.liveHref) && (
              <Link
                href={project.liveHref}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Live Preview"
                title="Live Preview"
                className="inline-flex items-center justify-center w-9 h-9 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white rounded-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <ExternalLink size={15} />
              </Link>
            )}

            {hasLink(project.clientHref) && (
              <Link
                href={project.clientHref}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Client Repo"
                title="Client Repo"
                className="inline-flex items-center justify-center w-9 h-9 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white rounded-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <Github size={15} />
              </Link>
            )}

            {hasLink(project.serverHref) && (
              <Link
                href={project.serverHref}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Server Repo"
                title="Server Repo"
                className="inline-flex items-center justify-center w-9 h-9 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white rounded-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <Server size={15} />
              </Link>
            )}
          </div>
        </div>
      </div>

      {active && (
        <ProjectModal project={project} onClose={() => setActive(false)} />
      )}
    </>
  );
}

export function Portfolio() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;
  const isExpanded = !hasMore && projects.length > PAGE_SIZE;

  function handleToggle() {
    if (hasMore) {
      setVisibleCount((c) => Math.min(c + PAGE_SIZE, projects.length));
    } else {
      setVisibleCount(PAGE_SIZE);
      document
        .getElementById("portfolio")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="portfolio" className="py-14 text-center uppercase font-body">
      <style jsx global>{`
        @keyframes projectFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="container">
        <h2 className="section-title normal-case">My Portfolio</h2>
      </div>

      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 normal-case mt-10 justify-items-center">
        {visibleProjects.map((project, i) => {
          const isNewBatch = i >= visibleCount - PAGE_SIZE;
          const delayMs = isNewBatch ? (i % PAGE_SIZE) * 90 : 0;
          return (
            <ProjectCard key={project.id} project={project} delayMs={delayMs} />
          );
        })}
      </div>

      {(hasMore || isExpanded) && (
        <div className="container mt-10 flex justify-center normal-case">
          <button
            onClick={handleToggle}
            className="group inline-flex items-center gap-2 border-2 border-crimson text-crimson hover:bg-crimson hover:text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            {hasMore ? "Load More" : "Show Less"}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                hasMore ? "" : "rotate-180"
              }`}
            />
          </button>
        </div>
      )}
    </section>
  );
}
