"use client";

import { useState, useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  type MotionValue,
} from "motion/react";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { scrollToSection, Button, Modal, Carousel, Text, Heading } from "@/design-system";
import { EASE } from "@/lib/motion";
import Magnetic from "./Magnetic";

// ─── Data ──────────────────────────────────────────────────────────────────────

const FILTERS = ["All", "Web", "App", "SaaS"] as const;
type Filter = (typeof FILTERS)[number];

interface Project {
  id: string;
  filter: Filter[];
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
}

const PROJECTS: Project[] = [
  {
    id: "saas",
    filter: ["All", "SaaS"],
    category: "SaaS Platform",
    title: "CRM Dashboard",
    subtitle: "CRM Dashboard & Automation.",
    description:
      "A centralized business software suite featuring real-time operational analytics, customizable pipeline stages, and automated client communication workflows.",
    image: "/images/project-saas.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "mobile",
    filter: ["All", "App"],
    category: "Mobile App",
    title: "Wellness App",
    subtitle: "Fitness & Wellness App.",
    description:
      "A cross-platform mobile application delivering real-time workout tracking, custom wellness regimens, and biometric progression insights.",
    image: "/images/project-mobile.jpg",
    technologies: ["React Native", "iOS & Android", "Cloud Sync", "HealthKit"],
  },
  {
    id: "ecommerce",
    filter: ["All", "Web"],
    category: "Ecommerce",
    title: "Beauty Store",
    subtitle: "Beauty & Skincare Store.",
    description:
      "A modern high-conversion storefront featuring seamless catalog filtering, instantaneous checkout paths, and dynamic inventory synchronization.",
    image: "/images/project-ecommerce.jpg",
    technologies: ["Headless Commerce", "Next.js", "Stripe API", "Edge Cache"],
  },
  {
    id: "webapp",
    filter: ["All", "Web", "SaaS"],
    category: "Web Application",
    title: "Analytics Portal",
    subtitle: "Analytics & Management System.",
    description:
      "A responsive enterprise analytics portal offering low-latency metric ingestion, role-based administration, and audit-ready reporting exports.",
    image: "/images/project-webapp.jpg",
    technologies: ["TypeScript", "Realtime WebSockets", "Dashboard UI", "PostgreSQL"],
  },
];

// ─── Tilt card ─────────────────────────────────────────────────────────────────

function TiltCard({
  project,
  dimmed,
  onClick,
  reduced,
}: {
  project: Project;
  dimmed: boolean;
  onClick: () => void;
  reduced: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 18 });

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-ny * 8);
    rotateY.set(nx * 10);
  };
  const onMouseLeave = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ opacity: dimmed ? 0.45 : 1 }}
      transition={{ duration: 0.3 }}
      style={reduced ? undefined : { rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      className="group relative flex-shrink-0 w-[72vw] sm:w-[52vw] md:w-[38vw] lg:w-[28vw] xl:w-[24vw] h-[380px] rounded-2xl overflow-hidden bg-surface/80 border border-white/8 hover:border-primary/40 transition-colors duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary hover:shadow-[0_0_40px_rgba(22,140,255,0.2)] text-left"
      whileTap={reduced ? undefined : { scale: 0.97 }}
      data-cursor
    >
      <Image
        src={project.image}
        alt={project.subtitle}
        fill
        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        sizes="30vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

      <div className="absolute top-4 left-4">
        <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/70 border border-white/15 text-white/70">
          {project.category}
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5">
        <p className="text-white font-bold font-display text-lg leading-snug mb-1">
          {project.title}
        </p>
        <p className="text-white/50 text-xs">{project.subtitle}</p>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span>View details</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </motion.button>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const reduced    = useReducedMotion() ?? false;

  const [shift, setShift]         = useState(0);
  const [hovered, setHovered]     = useState<string | null>(null);
  const [activeFilter, setFilter] = useState<Filter>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Measure track overflow
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setShift(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 64));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [activeFilter]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const x = useTransform(p, [0, 1], [0, -shift]);

  const filtered = PROJECTS.filter((pr) => pr.filter.includes(activeFilter));
  const selectedProject = PROJECTS.find((pr) => pr.id === selectedId) ?? null;
  const selectedIndex   = selectedProject ? PROJECTS.indexOf(selectedProject) : 0;

  return (
    <>
      <section
        ref={sectionRef}
        id="portfolio"
        style={{ height: reduced ? "auto" : `calc(100svh + ${shift}px)` }}
        className="relative border-t border-white/[0.06]"
      >
        <div className={reduced ? undefined : "sticky top-0 h-svh overflow-hidden"}>
          <div className="absolute inset-0 bg-background pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 pt-16 pb-6 px-6 md:px-12 lg:px-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary mb-2 block">
                Featured Work
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white leading-tight">
                Our Latest Projects.
              </h2>
            </div>

            {/* Filter chips */}
            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all duration-200 ${
                    activeFilter === f
                      ? "bg-primary/20 border-primary/60 text-white"
                      : "border-white/15 text-white/40 hover:border-white/30 hover:text-white/70"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal track */}
          <div className="relative overflow-hidden px-6 md:px-12 lg:px-20">
            <motion.div
              ref={trackRef}
              style={reduced ? undefined : { x }}
              className="flex gap-5 md:gap-6 w-max"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    onHoverStart={() => setHovered(project.id)}
                    onHoverEnd={() => setHovered(null)}
                  >
                    <TiltCard
                      project={project}
                      dimmed={hovered !== null && hovered !== project.id}
                      onClick={() => setSelectedId(project.id)}
                      reduced={reduced}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom progress bar */}
          <div className="absolute bottom-6 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-white/30 tracking-widest">
                {String(filtered.length).padStart(2, "0")} projects
              </span>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="text-xs font-medium text-accent hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  Discuss your project
                  <ArrowRight className="w-3 h-3" />
                </button>
              </Magnetic>
            </div>
            <div className="h-[2px] w-full bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                style={{ scaleX: p, transformOrigin: "left" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        open={selectedId !== null}
        onClose={() => setSelectedId(null)}
        ariaLabelledBy="modal-project-title"
      >
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="absolute top-5 right-5 z-20 p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {selectedProject && (
          <Carousel
            items={PROJECTS}
            activeIndex={selectedIndex}
            onIndexChange={(i) => setSelectedId(PROJECTS[i].id)}
            getKey={(item) => item.id}
            enableKeyboard
            ariaLabel="Project details carousel"
            controlsClassName="border-t border-white/10 mt-2"
            renderSlide={(project) => (
              <div>
                <div className="mb-4 pr-10">
                  <span className="text-xs font-mono uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                  <Heading id="modal-project-title" level={3} size="h3" className="mt-1">
                    {project.subtitle}
                  </Heading>
                </div>
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 mb-5">
                  <Image src={project.image} alt={project.subtitle} fill className="object-cover" sizes="640px" />
                </div>
                <Text variant="body" className="mb-5">{project.description}</Text>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">{t}</span>
                  ))}
                </div>
              </div>
            )}
          />
        )}

        <div className="flex items-center justify-end gap-3 pt-4 mt-4 border-t border-white/10">
          <Button variant="ghost" size="sm" onClick={() => setSelectedId(null)}>Close</Button>
          <Button
            variant="primary"
            size="sm"
            iconRight={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => { setSelectedId(null); scrollToSection("contact"); }}
          >
            Inquire
          </Button>
        </div>
      </Modal>
    </>
  );
}
