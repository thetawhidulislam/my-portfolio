"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  LayoutTemplate,
  Code2,
  Sparkles,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

interface CertificateCardData {
  icon: typeof GraduationCap;
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  certificateHref?: string;
}

const PAGE_SIZE = 3;

const items: CertificateCardData[] = [
  {
    icon: GraduationCap,
    eyebrow: "Education",
    title: "Diploma in Telecommunication & Technology",
    subtitle: "Feni Computer Institute",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9b/Feni_Computer_Institute.jpg",
  },
  
  {
    icon: Code2,
    eyebrow: "Certification",
    title: "Complete Web Development Course",
    subtitle: "Programming Hero",
    image: "/images/certificate.jpg",
    certificateHref:
      "https://drive.google.com/file/d/1vz7yRR92p6W4CdjEXfiZrQBIP9DlzDAH/view",
  },
  {
    icon: Sparkles,
    eyebrow: "Certification",
    title: "Next Level AI-Driven Software Engineering Bootcamp",
    subtitle: "Programming Hero",
    image: "/images/certificate_student.jpg",
    certificateHref:
      "https://drive.google.com/file/d/1WJaBNd2J7QqOidESjSoVVM4BXPO0o_ns/view?usp=sharing",
  },
  {
    icon: LayoutTemplate,
    eyebrow: "Certification",
    title: "Responsive Website Design",
    subtitle: "Twoinsfot Technology",
    image: "/images/twoinsoft_tawhidul_islam.jpg",
    certificateHref:
      "https://drive.google.com/file/d/1CD9GQTXOYyN0MWLc2pHXfc6-69mWBxgo/view",
  },
];

function CertificateCard({
  data,
  delay,
}: {
  data: CertificateCardData;
  delay: number;
}) {
  const { icon: Icon, eyebrow, title, subtitle, image, certificateHref } = data;

  return (
    <Reveal delay={delay} className="h-full">
      <div className="group relative h-full min-h-[280px] rounded-2xl overflow-hidden border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgb(0,0,0,0.12)]">
        <div className="absolute inset-0">
          {image ? (
            <Image
              src={image}
              alt={`${title} certificate`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-crimson/90 via-crimson to-crimson-dark" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 group-hover:from-black/90 transition-colors duration-300" />
        </div>

        <div className="absolute top-5 left-5 flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white">
          <Icon size={20} strokeWidth={1.75} />
        </div>

        {certificateHref && (
          <Link
            href={certificateHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${title} certificate`}
            className="absolute top-5 right-5 z-20 cursor-pointer flex items-center justify-center w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/25"
          >
            <ExternalLink size={15} />
          </Link>
        )}

        <div className="relative flex flex-col justify-end h-full p-6 pointer-events-none">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-2">
            {eyebrow}
          </p>
          <h3 className="text-lg font-semibold text-white leading-snug mb-1">
            {title}
          </h3>
          <p className="text-sm text-white/80">{subtitle}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function Education() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;
  const isExpanded = !hasMore && items.length > PAGE_SIZE;

  function handleToggle() {
    if (hasMore) {
      setVisibleCount((c) => Math.min(c + PAGE_SIZE, items.length));
    } else {
      setVisibleCount(PAGE_SIZE);
      document
        .getElementById("education")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="education" className="relative py-16 sm:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-crimson/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-crimson/10 blur-3xl"
      />

      <div className="container relative">
        <Reveal className="text-center mb-14">
          <h2 className="section-title normal-case">
            Education &amp; Certifications
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-xl mx-auto mt-3">
            My academic background and the certifications I&apos;ve earned along
            the way.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 normal-case text-left">
          {visibleItems.map((item, index) => {
            const isNewBatch = index >= visibleCount - PAGE_SIZE;
            const delay = isNewBatch ? (index % PAGE_SIZE) * 100 : 0;
            return (
              <CertificateCard key={item.title} data={item} delay={delay} />
            );
          })}
        </div>

        {(hasMore || isExpanded) && (
          <div className="flex justify-center mt-10">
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
      </div>
    </section>
  );
}
