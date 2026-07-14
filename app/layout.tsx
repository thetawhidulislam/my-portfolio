import type { Metadata } from "next";
import { Ubuntu, Poppins } from "next/font/google";

// Suppress TypeScript error for side-effect CSS import in this file
// (Ideally declare '*.css' in a global .d.ts, but keep single-file fix here)
// @ts-ignore
import "./globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tawhidul Islam",
  description:
    "Hi! It's me Tawhidul islam. I am professonal Full time Freelancer, I am a professional Web Designer. I'm very passionate and dedicated to my work with 1 year of experience as a professional Web Designer. My job is to build your website so that it is functional and user-friendly but at the same time attractive.",
  keywords: [
    "HTML",
    "CSS",
    "JavaScript",
    "Tawhidul Islam",
    "Web designer",
    "Programmer",
    "Best Freelancer",
    "fiverr",
    "best webdesigner",
    "feni",
    "expert webdesigner",
    "best programmer",
    "expert html",
  ],
  icons: {
    icon: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${ubuntu.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
