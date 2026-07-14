import { profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#111] text-white text-center py-4 px-6">
      <span>
        Created By{" "}
        <a href="#home" className="text-crimson hover:underline">
          {profile.name}
        </a>{" "}
        | © {new Date().getFullYear()} All rights reserved.
      </span>
    </footer>
  );
}
