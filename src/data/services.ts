import { type LucideIcon, Globe, Bot, Smartphone, TrendingUp, Palette, Video, Camera, LayoutDashboard } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  img: string;
  label: string;
  Icon: LucideIcon;
  accent: string;
}

export const SERVICES: Service[] = [
  {
    id: "web",
    title: "Web Development",
    desc: "Fast, scalable websites and full-stack web apps built on Next.js, React and modern headless architectures.",
    tags: ["Next.js", "React", "Full-Stack", "CMS"],
    img: "/services/web.svg",
    label: "Web & Full-Stack",
    Icon: Globe,
    accent: "#168CFF",
  },
  {
    id: "ai",
    title: "AI & Automation",
    desc: "Intelligent agents, workflow automation, and LLM-powered features that save time and multiply output.",
    tags: ["AI Agents", "Automation", "LLM", "APIs"],
    img: "/services/ai.svg",
    label: "Intelligence",
    Icon: Bot,
    accent: "#00D2FF",
  },
  {
    id: "apps",
    title: "App Development",
    desc: "Cross-platform mobile and web apps for iOS, Android and the web — real-time, cloud-synced, App-Store-ready.",
    tags: ["React Native", "iOS", "Android", "PWA"],
    img: "/services/apps.svg",
    label: "Mobile & Web Apps",
    Icon: Smartphone,
    accent: "#168CFF",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    desc: "Data-driven campaigns across paid social, SEO, email and analytics that convert attention into revenue.",
    tags: ["Paid Social", "SEO", "Email", "Analytics"],
    img: "/services/marketing.svg",
    label: "Growth",
    Icon: TrendingUp,
    accent: "#00D2FF",
  },
  {
    id: "design",
    title: "Design & Branding",
    desc: "Brand identities, UI/UX, video editing and product photography — creative direction from concept to export.",
    tags: ["Branding", "UI/UX", "Video", "Photography"],
    img: "/services/design.svg",
    label: "Creative",
    Icon: Palette,
    accent: "#168CFF",
  },
];
