"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-[999] font-display transition-all duration-300",
        sticky ? "bg-black py-3" : "bg-transparent py-7"
      )}
    >
      <div className="container flex items-center justify-between">
        <a href="#home" className="text-white text-2xl md:text-3xl font-semibold">
          {profile.firstName}{" "}
          <span
            className={cn(
              "transition-all duration-300",
              sticky ? "text-white" : "text-gold"
            )}
          >
            {profile.lastName}
          </span>
        </a>

        <ul className="hidden md:flex items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-white text-[18px] font-medium ml-6 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-white text-2xl"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <ul className="md:hidden bg-black mt-4 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-white text-lg font-medium py-2 px-6 hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
