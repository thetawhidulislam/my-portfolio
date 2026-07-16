"use client";

import { FormEvent, useState } from "react";
import {
  Facebook,
  Github,
  Linkedin,
  Link2,
  Mail,
  MapPin,
  Phone,
  Twitter,
  LucideIcon,
} from "lucide-react";
import { contact, profile, socials } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  facebook: Facebook,
  twitter: Twitter,
  x: Twitter,
  linkedin: Linkedin,
  github: Github,
};

function getSocialIcon(label: string): LucideIcon {
  return iconMap[label.trim().toLowerCase()] ?? Link2;
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  const shared =
    "peer w-full bg-transparent outline-none border-2 border-[#e2e0e0] text-white font-medium text-sm sm:text-[0.95rem] tracking-wide placeholder-transparent transition-colors focus:border-white";

  return (
    <div className="relative my-3 sm:my-4">
      {textarea ? (
        <textarea
          id={id}
          required
          placeholder=" "
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${shared} rounded-2xl px-4 py-3 min-h-[120px] sm:min-h-[150px] sm:px-5 resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          required
          placeholder=" "
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${shared} rounded-2xl px-4 py-2.5 sm:rounded-full sm:px-5`}
        />
      )}
      <label
        htmlFor={id}
        className={`absolute left-4 ${
          textarea ? "top-4" : "top-1/2 -translate-y-1/2"
        } text-[#fafafa] text-xs sm:text-sm font-normal pointer-events-none transition-all duration-300
          peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-[11px] sm:peer-focus:text-xs peer-focus:bg-crimson peer-focus:px-1
          peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0
          peer-[:not(:placeholder-shown)]:text-[11px] sm:peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-crimson peer-[:not(:placeholder-shown)]:px-1`}
      >
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-10 sm:py-12 font-body">
      <h2 id="contact" className="section-title scroll-mt-24">
        Contact Us
      </h2>

      <div className="container px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[50vh] py-4 sm:py-6">
        <div className="w-full max-w-[1100px] bg-white rounded-2xl shadow-[0_0_20px_1px_rgba(0,0,0,0.1)] overflow-hidden grid md:grid-cols-2">
          <div className="p-6 sm:p-8 md:p-9 flex flex-col">
            <h3 className="text-black text-xl sm:text-2xl font-medium mb-2 sm:mb-3">
              {contact.heading}
            </h3>
            <p className="text-[#333] my-4 sm:my-5 text-sm sm:text-base leading-7">
              {contact.blurb}
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-[#555]">
                <MapPin className="text-crimson shrink-0 mt-1" size={24} />
                <p className="text-black text-base sm:text-[18px] tracking-wide break-words leading-6">
                  {profile.location}
                </p>
              </div>
              <div className="flex items-start gap-3 text-[#555]">
                <Mail className="text-crimson shrink-0 mt-1" size={24} />
                <a
                  href={`mailto:${profile.email}`}
                  className="text-black text-base sm:text-[18px] tracking-wide break-words leading-6"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex items-start gap-3 text-[#555]">
                <Phone className="text-crimson shrink-0 mt-1" size={24} />
                <a
                  href={`tel:${profile.phone}`}
                  className="text-black text-base sm:text-[18px] tracking-wide break-words leading-6"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="pt-6 sm:pt-8">
              <p className="text-black text-sm sm:text-base">Connect with us :</p>
              <div className="flex mt-2 flex-wrap gap-2">
                {socials.map((s) => {
                  const Icon = getSocialIcon(s.label);

                  return (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="w-9 h-9 rounded flex items-center justify-center text-white shrink-0
                        bg-gradient-to-br from-[#cf2547] to-[#ff0033] transition-transform duration-300
                        hover:scale-125 hover:rounded-md hover:shadow-[3px_3px_1.5px_#000]"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto pt-6 sm:pt-8">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-crimson/30 bg-crimson/5 px-4 py-1.5 text-sm font-medium text-crimson">
                Available for freelance &amp; full-time roles
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative bg-crimson p-6 sm:p-8 md:p-9"
          >
            <h3 className="text-white text-xl sm:text-2xl font-medium mb-2 sm:mb-3">
              Send a message
            </h3>

            <Field
              id="name"
              label="Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <Field
              id="phone"
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
            />
            <Field
              id="message"
              label="Message"
              value={form.message}
              onChange={(v) => setForm({ ...form, message: v })}
              textarea
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 w-full px-6 py-2.5 bg-white border-2 border-[#fafafa] text-crimson text-base sm:text-lg font-medium
                rounded-full transition-all duration-300 hover:bg-transparent hover:text-white
                hover:-translate-y-0.5 hover:shadow-[3px_3px_1.5px_rgba(0,0,0,0.25)]
                disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {status === "sending" ? "Sending..." : "Send"}
            </button>

            {status === "sent" && (
              <p className="mt-3 text-white text-sm font-medium">
                Thanks! Your message has been sent — I&apos;ll get back to you
                soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-white text-sm font-medium">
                Something went wrong. Please try again, or email me directly at{" "}
                <a href={`mailto:${profile.email}`} className="underline">
                  {profile.email}
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
