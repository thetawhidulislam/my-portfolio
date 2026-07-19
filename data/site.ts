import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiGo,
  SiJsonwebtokens,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiFirebase,
  SiRedis,
  SiReactquery,
  SiAxios,
  SiReacthookform,
  SiZod,
  SiStripe,
  SiCloudinary,
  SiGit,
  SiGithub,
  SiDocker,
  SiVercel,
  SiPostman,
  SiFigma,
} from "react-icons/si";

import {
  Code2,
  Database,
  Server,
  Boxes,
  CreditCard,
  Wrench,
} from "lucide-react";

export const profile = {
  name: "Tawhidul Islam",
  firstName: "Tawhidul",
  lastName: "Islam",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Web Developer",
    "Backend Developer",
    "MERN Stack Developer",
  ],
  location: " Nazir Road, Feni, Bangladesh",
  email: "designwithtawhid@gmail.com",
  phone: "+8801878457216",
  image: "/images/my_pic_.jpg",
  heroBg: "/images/hero-bg.jpg",
  skillsBg: "/images/skills-bg.jpg",
  resumeHref:
    "https://drive.google.com/file/d/1pmujNdM3_7DmDv9GjAl2q6LQujLK5OD-/view?usp=sharing",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/tawhidulislam88" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thetawhidulislam/" },
  { label: "GitHub", href: "https://github.com/thetawhidulislam" },
  { label: "Twitter", href: "https://twitter.com/Tawhidu44467989" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skill" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  heading: "About me",
  image: "/images/my_pic_.jpg",
  intro: "I'm Tawhid and I'm a",
  paragraphs: [
    "My programming journey started with simple HTML and CSS pages, and curiosity about how websites actually work quickly turned into a full-blown passion. Since then, I've grown into a Web Designer & Frontend Developer with 1 year of experience, picking up React, Next.js, and backend tools like Node.js and MongoDB along the way to build complete, real-world applications.",
    "I specialize in creating user-friendly, responsive, and visually stunning websites that help businesses grow — turning a rough idea or design file into a fast, usable product. I especially enjoy projects with a bit of complexity: role-based dashboards, real-time data, and clean, well-structured code that's easy to maintain and scale.",
    "Outside of programming, I enjoy gaming, photography, sports, and exploring new technologies — I'm the type who ends up reading the docs for fun. I'm easygoing to work with, detail-oriented under the hood, and genuinely care about getting the small things right, not just shipping something that works. I'm dedicated to delivering high-quality work on time, with unlimited revisions for complete client satisfaction.",
  ],
  stats: [
    { label: "Learning Mindset", value: "∞" },
    { label: "Projects Completed", value: "10+" },
    { label: "Client Satisfaction", value: "100%" },
  ],
};

export const skillCategories = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "shadcn/ui", icon: SiShadcnui },
    ],
  },

  {
    category: "Backend",
    icon: Server,
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Go (Golang)", icon: SiGo },
      { name: "REST API", icon: Boxes },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Better Auth", icon: Boxes },
    ],
  },

  {
    category: "Database & ORM",
    icon: Database,
    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "Firebase", icon: SiFirebase },
      { name: "Redis", icon: SiRedis },
    ],
  },

  {
    category: "State Management & Data Fetching",
    icon: Boxes,
    items: [
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Axios", icon: SiAxios },
    ],
  },

  {
    category: "Forms & Validation",
    icon: Boxes,
    items: [
      { name: "React Hook Form", icon: SiReacthookform },
      { name: "TanStack Form", icon: Boxes },
      { name: "Zod", icon: SiZod },
    ],
  },

  {
    category: "Payments & Storage",
    icon: CreditCard,
    items: [
      { name: "Stripe", icon: SiStripe },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
  },

  {
    category: "Tools & Deployment",
    icon: Wrench,
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Vercel", icon: SiVercel },
      { name: "VS Code", icon: Code2 },
      { name: "Postman", icon: SiPostman },
      { name: "Figma", icon: SiFigma },
    ],
  },
];

export const projects = [
  {
    id: "ph-health",
    title: "PH Health Care",
    description:
      "A full-stack healthcare platform for booking doctor consultations, managing appointments, and handling patient–doctor–admin workflows.",
    image: "/images/ph-health-img.jpg",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Express.js",
      "Better-Auth",
    ],
    clientHref: "https://github.com/thetawhidulislam/ph-health-client",
    serverHref: "https://github.com/thetawhidulislam/ph-health-server",
    liveHref: "https://ph-health-client.vercel.app/",
    techStack:
      "Next.js (App Router),TypeScript, TanStack Query & TanStack Form, Tailwind CSS, shadcn/ui, Zod — Node.js, Express.js, Prisma ORM, PostgreSQL, better-auth, Stripe, Cloudinary, Nodemailer",
    features: [
      "Role-based access for Super Admin, Admin, Doctor, and Patient",
      "Email/password + Google auth with OTP email verification",
      "Doctor discovery by specialty, schedule, ratings, and reviews",
      "Appointment booking against live doctor availability",
      "Stripe-powered payments for appointment fees",
      "Separate patient and doctor dashboards for managing appointments",
      "Automated transactional emails (OTP, reminders, notifications)",
    ],
    challenges:
      "// DRAFT — edit with your real experience\nCoordinating four different roles (super admin, admin, doctor, patient) on one schedule/booking system was the hardest part — making sure a doctor's availability, an in-progress booking, and a completed Stripe payment never drifted out of sync. Wiring better-auth for both email/password and Google OAuth, plus OTP verification, on top of that also took real care to get the edge cases right.",
    futurePlans:
      "// DRAFT — edit with your real plans\nAdd real-time notifications for appointment status changes, video-call based consultations for remote patients, and a doctor availability calendar that syncs with Google Calendar.",
  },
  {
    id: "medistore",
    title: "MediStore",
    description:
      "A full-stack online pharmacy platform where customers browse and order medicines from verified sellers, with role-based dashboards for admin, seller, and customer.",
    image: "/images/medistore.jpg",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Better-Auth",
      "Stripe",
      "Recharts",
    ],
    clientHref: "https://github.com/thetawhidulislam/mediStore_client",
    serverHref: "https://github.com/thetawhidulislam/mediStore_server",
    liveHref: "https://medistoreup.vercel.app/",
    techStack:
      "Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, TanStack Form, Zod, next-themes — Node.js, Express.js, Prisma ORM, PostgreSQL, better-auth, Stripe, Recharts",
    features: [
      "Role-based dashboards for Admin, Seller, and Customer with dedicated sidebars and stats",
      "Email/password auth via better-auth, with demo-login quick-fill for easy testing",
      "Medicine catalog with search, category & price filters, sorting, and pagination",
      "Cart and multi-item checkout with Stripe-powered payments and COD support",
      "Full order lifecycle management (pending → processing → shipped/cancelled) with role-specific permissions",
      "Admin/Seller analytics dashboards with real-time bar and pie charts (revenue, order status breakdown)",
      "Product reviews and ratings tied to completed orders",
      "Light/dark mode with a consistent 3-color brand palette across the whole app",
    ],
    challenges:
      "// DRAFT — edit with your real experience\nKeeping the order lifecycle (status vs payment status) correctly separated and in sync across the cart, checkout, Stripe webhook, and role-based dashboards was the trickiest part — a past schema change had silently dropped the order-status column, which took careful debugging of the whole order flow to catch and fix properly. Building seller-scoped analytics (revenue/orders filtered to only a seller's own medicines) without a direct relation to Orders also took some thought, since it required querying through the OrderItem → Medicine relation.",
    futurePlans:
      "// DRAFT — edit with your real plans\nAdd Google social login with proper account-linking, move medicine listing pagination to the backend for larger catalogs, and add a low-stock alert system for sellers.",
  },
  {
    id: "roktho-bondhon",
    title: "Roktho Bondhon",
    description:
      "A blood donation platform connecting donors, volunteers, and admins — request blood, donate, or contribute funds.",
    image: "/images/roktho-bondhon.jpg",
    tags: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Stripe",
      "Mongodb",
      "Express.js",
      "Node.js",
    ],
    clientHref: "https://github.com/thetawhidulislam/rokto-bondhon",
    serverHref: "https://github.com/thetawhidulislam/rokto-bondhon-serve",
    liveHref: "https://rokto-bondhon-5512e.web.app/",
    techStack:
      "React (Vite), React Router, JavaScript, Tailwind CSS + DaisyUI, Firebase ,Mongodb, Stripe, TanStack Query, React Hook Form, Express.js, Node.js",
    features: [
      "Role-based access for donors, volunteers, and admins",
      "Blood donation requests and blood/fund donation flows",
      "Stripe-powered fund donation payments",
      "Firebase authentication (email/password)",
      "Rich text editor (Jodit) for admin-managed content",
      "Search and sorting for donor/request listings",
    ],
    challenges:
      "// DRAFT — edit with your real experience\nCoordinating three different roles (donor, volunteer, admin) purely on Firebase — without a custom backend — meant leaning on Firestore security rules to enforce who could see and do what, instead of server-side route guards. Wiring Stripe for one-off fund donations on top of that, and keeping payment status in sync with Firestore, took some care.",
    futurePlans:
      "// DRAFT — edit with your real plans\nAdd a proper Node/Express + database backend for more complex queries and reporting, SMS/email alerts when a matching donor is found, and location-based donor search.",
  },
  {
    id: "bistro-boss",
    title: "Bistro Boss",
    description:
      "A restaurant management website where users can browse the menu, place food orders, and pay online — with an admin dashboard to manage the system.",
    image: "/images/bistro-boss.jpg",
    tags: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Stripe",
      "Mongodb",
      "Express.js",
      "Node.js",
    ],
    clientHref: "https://github.com/thetawhidulislam/bistro-resturante-client",
    serverHref: "https://github.com/thetawhidulislam/bistro-resturante-server",
    liveHref: "https://bistro-boss-3f8f9.web.app",
    techStack:
      "React (Vite), React Router, Express.js, Node.js, MongoDB, Javascript, Axios ,Tailwind CSS + DaisyUI, Firebase , Stripe, TanStack Query, React Hook Form, ",
    features: [
      "Browse the menu with search and category tabs",
      "Stripe-powered checkout for food orders",
      "Firebase authentication (email/password)",
      "Admin dashboard to manage menu items and orders",
      "Interactive slideshows/carousels (Swiper)",
      "Toast/modal alerts via SweetAlert2 for order and auth flows",
    ],
    challenges:
      "// DRAFT — edit with your real experience\nBuilding the ordering + Stripe checkout flow on top of Firebase (instead of a custom backend) meant handling payment confirmation and order status carefully client-side, and using Firestore rules to keep the admin dashboard secure without a dedicated server to gatekeep requests.",
    futurePlans:
      "// DRAFT — edit with your real plans\nAdd a real Node/Express + database backend for more robust order/inventory management, live order-status tracking for customers, and low-stock alerts for the admin when a menu item is running out.",
  },
];

export const contact = {
  heading: "Let's get in touch",
  blurb:
    "Open to freelance projects, collaborations, and full-time opportunities. Fill out the form or reach out directly — I usually reply within a day.",
};
