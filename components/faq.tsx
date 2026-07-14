"use client";

import { useState } from "react";
import { faqs } from "@/data/site";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-12 font-body">
      <div className="container">
        <h2 className="section-title">FAQ</h2>

        <div>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="border-b border-white">
                <h3
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="relative bg-crimson text-white text-lg md:text-xl font-serif tracking-wide
                    py-4 px-4 mb-0.5 border-2 border-black cursor-pointer select-none"
                >
                  {faq.question}
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-3xl leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </h3>
                {isOpen && (
                  <div className="bg-black text-white p-4 mb-0.5">
                    <p className="leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
