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
    "full-stack engineer from mumbai, mostly living on the frontend. i build products end to end and care a lot about how they feel.",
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
    note: "built an in-house web builder platform and the company site. owned features end to end, planning through to the bugs that showed up after"
  },
  {
    company: "dreamskrin",
    role: "frontend engineer",
    place: "remote",
    period: "oct 2024 – sep 2025",
    note: "responsive interfaces for bootcamp campaigns and in-house production sites. also designed and published the linkedin creatives on the side"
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
