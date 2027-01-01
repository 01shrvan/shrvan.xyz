export const SITE = {
  name: "Shrvan Benke",
  aka: "astra",
  role: "full-stack engineer",
  focus: "web apps, frontend heavy",
  location: "Mumbai, India",
  email: "benkeshrvan@gmail.com",
  phone: "+91 79777 88679",
  discordId: "1148276718998671550",
  url: "https://www.shrvan.xyz",
  description:
    "i'm a full-stack engineer in mumbai. i mostly work on the frontend and i build products end to end.",
} as const;

export const NAV = [
  { href: "/works", label: "works" },
  { href: "/writings", label: "writings" },
  { href: "/connect", label: "connect" },
] as const;

export const SOCIALS = [
  { label: "github", href: "https://github.com/01shrvan" },
  { label: "linkedin", href: "https://linkedin.com/in/shrvanbenke" },
  { label: "x", href: "https://x.com/01shrvan" },
] as const;

export const EXPERIENCE = [
  {
    company: "ayritech",
    role: "full-stack engineer",
    place: "mumbai",
    period: "jul – oct 2025",
    note: "i built their in-house web builder and the company site. i owned features from planning to fixing the bugs that came after"
  },
  {
    company: "dreamskrin",
    role: "frontend engineer",
    place: "remote",
    period: "oct 2024 – sep 2025",
    note: "i built responsive pages for bootcamp campaigns and in-house production sites. i also designed and published the linkedin creatives"
  },
] as const;

export const STACK = [
  {
    layer: "Languages",
    tools: [
      { name: "TypeScript", url: "https://typescriptlang.org", icon: "typescript" },
      { name: "JavaScript", url: "https://developer.mozilla.org/docs/Web/JavaScript", icon: "javascript" },
      { name: "Rust", url: "https://rust-lang.org", icon: "rust" },
    ],
  },
  {
    layer: "Frontend",
    tools: [
      { name: "Next.js", url: "https://nextjs.org", icon: "nextdotjs" },
      { name: "React", url: "https://react.dev", icon: "react" },
      { name: "Astro", url: "https://astro.build", icon: "astro" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com", icon: "tailwindcss" },
    ],
  },
  {
    layer: "Backend",
    tools: [
      { name: "Node.js", url: "https://nodejs.org", icon: "nodedotjs" },
      { name: "Hono", url: "https://hono.dev", icon: "hono" },
      { name: "Supabase", url: "https://supabase.com", icon: "supabase" },
    ],
  },
  {
    layer: "Testing",
    tools: [
      { name: "Playwright", url: "https://playwright.dev" },
    ],
  },
] as const;
