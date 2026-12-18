"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
} from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { scrollToSection, Button, Modal, Carousel, Text, Heading } from "@/design-system";
import { EASE } from "@/lib/motion";
import Magnetic from "./Magnetic";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";

// ─── Data ──────────────────────────────────────────────────────────────────────

type Filter = "All" | "Web" | "App" | "SaaS";
const FILTERS: Filter[] = ["All", "Web", "App", "SaaS"];

interface Project {
  id: string;
  featured: boolean;
  filter: Filter[];
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
  year: number;
}

const PROJECTS: Project[] = [
  {
    id: "saas",
    featured: true,
    filter: ["All", "SaaS"],
    category: "SaaS Platform",
    title: "CRM Dashboard",
    subtitle: "CRM Dashboard & Automation.",
    description: "A centralized business software suite featuring real-time operational analytics, customizable pipeline stages, and automated client communication workflows.",
    image: "/images/project-saas.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    year: 2024,
  },
  {
    id: "mobile",
    featured: true,
    filter: ["All", "App"],
    category: "Mobile App",
    title: "Wellness App",
    subtitle: "Fitness & Wellness App.",
    description: "A cross-platform mobile application delivering real-time workout tracking, custom wellness regimens, and biometric progression insights.",
    image: "/images/project-mobile.jpg",
    technologies: ["React Native", "iOS & Android", "Cloud Sync", "HealthKit"],
    year: 2024,
  },
  {
    id: "ecommerce",
    featured: true,
    filter: ["All", "Web"],
    category: "Ecommerce",
    title: "Beauty Store",
    subtitle: "Beauty & Skincare Store.",
    description: "A modern high-conversion storefront featuring seamless catalog filtering, instantaneous checkout paths, and dynamic inventory synchronization.",
    image: "/images/project-ecommerce.jpg",
    technologies: ["Headless Commerce", "Next.js", "Stripe API", "Edge Cache"],
    year: 2024,
  },
  {
    id: "webapp",
    featured: true,
    filter: ["All", "Web", "SaaS"],
    category: "Web Application",
    title: "Analytics Portal",
    subtitle: "Analytics & Management System.",
    description: "A responsive enterprise analytics portal offering low-latency metric ingestion, role-based administration, and audit-ready reporting exports.",
    image: "/images/project-webapp.jpg",
    technologies: ["TypeScript", "Realtime WebSockets", "Dashboard UI", "PostgreSQL"],
    year: 2025,
  },
];

const FEATURED = PROJECTS.filter((p) => p.featured).slice(0, 5);
const MORE = PROJECTS.filter((p) => !p.featured);

// ─── Part 1: Featured card (tilt + dim) ───────────────────────────────────────

function FeaturedCard({
  project,
  index,
  dimmed,
  onClick,
  reduced,
}: {
  project: Project;
  index: number;
  dimmed: boolean;
  onClick: () => void;
  reduced: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const isCoarse = useCoarsePointer();
  const rawRX = useMotionValue(0);
  const rawRY = useMotionValue(0);
  const springX = useSpring(rawRX, { stiffness: 160, damping: 18 });
  const springY = useSpring(rawRY, { stiffness: 160, damping: 18 });

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || isCoarse || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawRX.set(-(e.clientY - rect.top - rect.height / 2) / (rect.height / 2) * 6);
    rawRY.set((e.clientX - rect.left - rect.width / 2) / (rect.width / 2) * 8);
  };
  const onMouseLeave = () => { rawRX.set(0); rawRY.set(0); };

  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ opacity: dimmed ? 0.5 : 1 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      style={reduced ? undefined : { rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      transition={{ duration: 0.3 }}
      className="group relative flex-shrink-0 w-[75vw] sm:w-[55vw] md:w-[460px] h-[520px] rounded-3xl overflow-hidden bg-surface/80 border border-white/8 hover:border-primary/40 transition-colors duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary text-left"
      data-cursor
    >
      <Image
        src={project.image}
        alt={project.subtitle}
        fill
        loading={index === 0 ? "eager" : "lazy"}
        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        sizes="(max-width: 640px) 75vw, (max-width: 768px) 55vw, 460px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      <div className="absolute top-5 left-5">
        <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/70 border border-white/15 text-white/70">
          {project.category}
        </span>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <p className="text-white font-bold font-display text-xl leading-snug mb-1">
          {project.title}
        </p>
        <p className="text-white/50 text-sm line-clamp-2">{project.subtitle}</p>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span>View details</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </motion.button>
  );
}

// ─── Part 2: "More work" row ───────────────────────────────────────────────────

function MoreWorkRow({
  project,
  index,
  onClick,
  reduced,
}: {
  project: Project;
  index: number;
  onClick: () => void;
  reduced: boolean;
}) {
  const isCoarse = useCoarsePointer();
  const [hovered, setHovered] = useState(false);

  // Floating preview cursor position
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springCX = useSpring(cursorX, { stiffness: 180, damping: 20 });
  const springCY = useSpring(cursorY, { stiffness: 180, damping: 20 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      cursorX.set(e.clientX + 20);
      cursorY.set(e.clientY - 80);
    },
    [cursorX, cursorY]
  );

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMouseMove}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
      className="group w-full text-left border-t border-white/[0.07] py-5 flex items-center gap-4 md:gap-8 hover:border-primary/30 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
    >
      {/* Number */}
      <span className="font-mono text-xs text-white/25 w-6 shrink-0 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Title + category */}
      <motion.div
        className="flex-1 min-w-0"
        animate={hovered && !reduced ? { x: 8 } : { x: 0 }}
        transition={{ duration: 0.2, ease: EASE }}
      >
        <p className="text-white font-semibold font-display text-base md:text-lg leading-tight truncate">
          {project.title}
        </p>
        <p className="text-white/40 text-xs mt-0.5">{project.subtitle}</p>
      </motion.div>

      {/* Category chip */}
      <span className="hidden md:inline text-[11px] font-mono uppercase tracking-widest text-white/30 shrink-0">
        {project.category}
      </span>

      {/* Year */}
      <span className="font-mono text-xs text-white/25 shrink-0 tabular-nums hidden sm:inline">
        {project.year}
      </span>

      {/* Arrow */}
      <motion.span
        className="text-white/30 group-hover:text-white transition-colors duration-200 shrink-0"
        animate={hovered && !reduced ? { rotate: -45 } : { rotate: 0 }}
        transition={{ duration: 0.2 }}
      >
        <ArrowRight className="w-4 h-4" />
      </motion.span>

      {/* Floating preview — desktop non-touch only */}
      {!isCoarse && (
        <AnimatePresence>
          {hovered && !reduced && (
            <motion.div
              className="fixed z-50 pointer-events-none rounded-xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ left: springCX, top: springCY, width: 240, height: 160 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="240px"
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.button>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const reduced    = useReducedMotion() ?? false;

  const [shift, setShift]       = useState(0);
  const [hovered, setHovered]   = useState<string | null>(null);
  const [activeFilter, setFilter] = useState<Filter>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Measure horizontal track overflow
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setShift(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const x = useTransform(p, [0, 1], [0, -shift]);

  const moreFiltered = MORE.filter((pr) => activeFilter === "All" || pr.filter.includes(activeFilter));
  const selectedProject = PROJECTS.find((pr) => pr.id === selectedId) ?? null;
  const selectedIndex   = selectedProject ? PROJECTS.indexOf(selectedProject) : 0;

  return (
    <>
      {/* ── Part 1: Featured horizontal scroll ── */}
      <section
        ref={sectionRef}
        id="portfolio"
        style={{ height: reduced ? "auto" : `calc(100svh + ${shift}px)` }}
        className="relative border-t border-white/[0.06]"
      >
        <div className={reduced ? "py-16" : "sticky top-0 h-svh overflow-hidden"}>
          <div className="absolute inset-0 bg-background pointer-events-none" />

          {/* Section header */}
          <div className="relative z-10 pt-14 pb-5 px-6 md:px-12 lg:px-20">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary mb-2 block">
              Featured Work
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white leading-tight">
              Our Latest Projects.
            </h2>
          </div>

          {/* Horizontal track */}
          <div className="relative overflow-visible px-6 md:px-12 lg:px-20">
            <motion.div
              ref={trackRef}
              style={reduced ? undefined : { x }}
              className="flex gap-5 md:gap-6 w-max"
            >
              {FEATURED.map((project, i) => (
                <div
                  key={project.id}
                  onMouseEnter={() => setHovered(project.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <FeaturedCard
                    project={project}
                    index={i}
                    dimmed={hovered !== null && hovered !== project.id}
                    onClick={() => setSelectedId(project.id)}
                    reduced={reduced}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom progress bar + counter */}
          <div className="absolute bottom-6 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-white/30 tracking-widest">
                {String(FEATURED.length).padStart(2, "0")} featured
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

      {/* ── Part 2: "More work" index ── */}
      {MORE.length > 0 && (
        <section
          id="more-work"
          className="bg-background border-t border-white/[0.06] px-6 md:px-12 lg:px-20 py-20"
        >
          {/* Header + filter chips */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
              More work
            </h2>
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

          {/* Desktop: index list */}
          <div className="hidden md:block">
            <AnimatePresence mode="popLayout">
              {moreFiltered.map((project, i) => (
                <MoreWorkRow
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedId(project.id)}
                  reduced={reduced}
                />
              ))}
            </AnimatePresence>
            {/* Last hairline */}
            <div className="border-t border-white/[0.07]" />
          </div>

          {/* Mobile: 2-column card grid */}
          <div className="md:hidden grid grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {moreFiltered.map((project, i) => (
                <motion.button
                  key={project.id}
                  type="button"
                  layout
                  onClick={() => setSelectedId(project.id)}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: EASE }}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/8 cursor-pointer text-left"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-sm leading-snug">{project.title}</p>
                    <p className="text-white/40 text-xs mt-0.5">{project.category}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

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
            iconRight={<ArrowUpRight className="w-3.5 h-3.5" />}
            onClick={() => { setSelectedId(null); scrollToSection("contact"); }}
          >
            Inquire
          </Button>
        </div>
      </Modal>
    </>
  );
}
