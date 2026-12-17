"use client";

import React, { useState } from "react";
import {
  Container,
  Section,
  Heading,
  Text,
  Button,
  Card,
  ServiceCard,
  PortfolioCard,
  SectionLabel,
  NavLink,
  Glow,
} from "@/design-system";
import OryxenLogo from "@/components/OryxenLogo";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Shield,
  Sparkles,
  CheckCircle,
} from "lucide-react";

export default function DesignSystemPage() {
  const [activeNav, setActiveNav] = useState("components");
  const [buttonLoading, setButtonLoading] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground pb-32">
      {/* Background ambient glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <Glow color="primary" size="xl" className="-top-40 -left-40 opacity-40" />
        <Glow color="accent" size="lg" className="top-1/3 -right-40 opacity-30" />
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-xl border-b border-border py-4">
        <Container className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <OryxenLogo className="h-8 w-auto" />
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-mono">
              DESIGN SYSTEM v1.0
            </span>
          </div>

          <nav className="hidden sm:flex items-center gap-1">
            <NavLink
              href="#tokens"
              active={activeNav === "tokens"}
              layoutId="ds-header-nav"
              onClick={() => setActiveNav("tokens")}
            >
              Tokens
            </NavLink>
            <NavLink
              href="#typography"
              active={activeNav === "typography"}
              layoutId="ds-header-nav"
              onClick={() => setActiveNav("typography")}
            >
              Typography
            </NavLink>
            <NavLink
              href="#buttons"
              active={activeNav === "buttons"}
              layoutId="ds-header-nav"
              onClick={() => setActiveNav("buttons")}
            >
              Buttons
            </NavLink>
            <NavLink
              href="#cards"
              active={activeNav === "cards"}
              layoutId="ds-header-nav"
              onClick={() => setActiveNav("cards")}
            >
              Cards
            </NavLink>
            <NavLink
              href="#effects"
              active={activeNav === "effects"}
              layoutId="ds-header-nav"
              onClick={() => setActiveNav("effects")}
            >
              Effects
            </NavLink>
          </nav>
        </Container>
      </header>

      {/* Hero Intro */}
      <Section spacing="tight">
        <Container>
          <SectionLabel items={["ORYXEN", "FOUNDATIONS", "SPECIFICATION"]} className="mb-4" />
          <Heading level={1} size="display" className="mb-4">
            Oryxen Studios <br />
            <span className="italic font-normal bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Design System Foundations.
            </span>
          </Heading>
          <Text variant="lead">
            Cinematic, technical, and professionally art-directed design tokens, typography,
            and UI primitives tailored to the authentic Oryxen visual identity.
          </Text>
        </Container>
      </Section>

      {/* 1. Color Tokens */}
      <Section id="tokens" withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["PALETTE", "TOKENS"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Color Palette & Surface Elevation
            </Heading>
            <Text variant="body">
              Near-black backgrounds with deep navy secondary surfaces, electric blue primary accents, and restrained cyan highlights.
            </Text>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#03060B] border border-white/10" />
              <div>
                <span className="text-xs font-semibold text-white block">Background</span>
                <span className="text-xs font-mono text-text-muted">#03060B</span>
              </div>
            </Card>

            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#080F1A] border border-white/10" />
              <div>
                <span className="text-xs font-semibold text-white block">Surface Base</span>
                <span className="text-xs font-mono text-text-muted">#080F1A</span>
              </div>
            </Card>

            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#111F33] border border-white/10" />
              <div>
                <span className="text-xs font-semibold text-white block">Surface Elevated</span>
                <span className="text-xs font-mono text-text-muted">#111F33</span>
              </div>
            </Card>

            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#168CFF] shadow-[0_0_15px_rgba(22,140,255,0.4)]" />
              <div>
                <span className="text-xs font-semibold text-white block">Primary Electric</span>
                <span className="text-xs font-mono text-text-muted">#168CFF</span>
              </div>
            </Card>

            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#00D2FF] shadow-[0_0_15px_rgba(0,210,255,0.4)]" />
              <div>
                <span className="text-xs font-semibold text-white block">Secondary Cyan</span>
                <span className="text-xs font-mono text-text-muted">#00D2FF</span>
              </div>
            </Card>

            <Card className="p-4 flex flex-col justify-between h-36">
              <div className="w-full h-12 rounded-lg bg-[#7E8B9B]" />
              <div>
                <span className="text-xs font-semibold text-white block">Text Secondary</span>
                <span className="text-xs font-mono text-text-muted">#7E8B9B</span>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 2. Typography */}
      <Section id="typography" withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["GEOMETRIC", "TYPOGRAPHY"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Typography Hierarchy
            </Heading>
            <Text variant="body">
              Space Grotesk for display and technical headings; Manrope for high-legibility interface and body text.
            </Text>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <span className="text-xs font-mono text-primary uppercase block mb-2">Display Heading (Space Grotesk)</span>
              <Heading level={1} size="display">
                Turning Ideas Into Digital Reality
              </Heading>
            </Card>

            <Card className="p-6">
              <span className="text-xs font-mono text-primary uppercase block mb-2">Heading Level 2 (Space Grotesk)</span>
              <Heading level={2} size="h2">
                Engineered for High-Growth Technology Companies
              </Heading>
            </Card>

            <Card className="p-6">
              <span className="text-xs font-mono text-primary uppercase block mb-2">Heading Level 3 with Gradient Accent</span>
              <Heading level={3} size="h3" gradient>
                AI Systems, Custom Web, and Scalable Digital Platforms
              </Heading>
            </Card>

            <Card className="p-6">
              <span className="text-xs font-mono text-primary uppercase block mb-2">Body Typography (Manrope)</span>
              <Text variant="lead" className="mb-3">
                Lead body text: Oryxen Studios crafts high-performance digital products, merging technical depth with cinematic design.
              </Text>
              <Text variant="body" className="mb-3">
                Regular body text: Consistent spacing, micro-interactions, and accessible contrast ratios guarantee seamless usability across every viewport.
              </Text>
              <Text variant="secondary" className="mb-3">
                Secondary text: Used for subtitles, metadata, supporting captions, and secondary descriptions.
              </Text>
              <div className="flex items-center gap-3">
                <Text variant="caption">Caption text</Text>
                <Text variant="code">code.token()</Text>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 3. Buttons & States */}
      <Section id="buttons" withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["COMPONENTS", "INTERACTIONS"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Buttons & Interactive States
            </Heading>
            <Text variant="body">
              Complete state coverage: default, hover, active tap feedback, focus-visible keyboard rings, and disabled states.
            </Text>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Button Variants */}
            <Card className="space-y-6">
              <Heading level={4} size="h5" className="text-text-primary">
                Button Variants
              </Heading>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" iconRight={<ArrowRight className="w-4 h-4" />}>
                  Primary Button
                </Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="glow" iconRight={<Sparkles className="w-4 h-4" />}>
                  Glow Variant
                </Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </Card>

            {/* Button Sizes & States */}
            <Card className="space-y-6">
              <Heading level={4} size="h5" className="text-text-primary">
                Sizes & Disabled State
              </Heading>

              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small (sm)</Button>
                <Button size="md">Medium (md)</Button>
                <Button size="lg">Large (lg)</Button>
                <Button disabled iconLeft={<Shield className="w-4 h-4" />}>
                  Disabled
                </Button>
              </div>

              <div className="pt-4 border-t border-border">
                <span className="text-xs text-text-muted block mb-2">
                  Keyboard accessible: Press Tab to preview focus ring.
                </span>
                <Button
                  variant="primary"
                  onClick={() => {
                    setButtonLoading(true);
                    setTimeout(() => setButtonLoading(false), 1200);
                  }}
                  iconRight={buttonLoading ? <CheckCircle className="w-4 h-4 animate-spin" /> : undefined}
                >
                  {buttonLoading ? "Processing..." : "Click For Tap State"}
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 4. Section Labels & Navigation Links */}
      <Section withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["LABELS", "NAV"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Section Labels & Navigation States
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="space-y-4">
              <Heading level={4} size="h5">
                Technical Section Labels
              </Heading>
              <div className="flex flex-col gap-3">
                <SectionLabel items={["IDEAS", "CODE", "IMPACT"]} />
                <SectionLabel items={["SERVICES", "01", "DIGITAL SYSTEMS"]} divider="//" />
                <SectionLabel>PORTFOLIO REEL</SectionLabel>
              </div>
            </Card>

            <Card className="space-y-4">
              <Heading level={4} size="h5">
                Navigation Links (Active & Inactive)
              </Heading>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-elevated/50 border border-border">
                <NavLink href="#active" active layoutId="ds-demo-nav">
                  Active Section
                </NavLink>
                <NavLink href="#inactive" layoutId="ds-demo-nav">
                  Default Link
                </NavLink>
                <NavLink href="#hover" layoutId="ds-demo-nav">
                  Hover Target
                </NavLink>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 5. Cards & Service / Portfolio Components */}
      <Section id="cards" withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["SURFACES", "COMPONENTS"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Service & Portfolio Cards
            </Heading>
            <Text variant="body">
              Glassmorphic surfaces with corner light reflections, hover border illuminations, and smooth lift physics.
            </Text>
          </div>

          {/* Service Cards Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <ServiceCard
              number="01"
              icon={<Globe className="w-6 h-6" />}
              title="Web & Platform Engineering"
              description="Modern, responsive web applications engineered with Next.js, TypeScript, and micro-interaction animations."
              features={["Next.js App Router", "Full-stack APIs", "High Performance"]}
              href="#service-1"
            />

            <ServiceCard
              number="02"
              icon={<Cpu className="w-6 h-6" />}
              title="AI & Automation Systems"
              description="Autonomous agents, customized internal workflows, LLM orchestration, and smart pipeline automations."
              features={["Agent Architecture", "API Integrations", "Data Intelligence"]}
              href="#service-2"
            />

            <ServiceCard
              number="03"
              icon={<Smartphone className="w-6 h-6" />}
              title="Mobile & Cloud Software"
              description="Cross-platform iOS and Android applications coupled with scalable cloud backend architectures."
              features={["iOS & Android", "Realtime Sync", "Cloud Scalability"]}
              href="#service-3"
            />
          </div>

          {/* Portfolio Cards Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PortfolioCard
              title="Enterprise SaaS Dashboard"
              category="Web Application"
              description="High-frequency operational intelligence platform with realtime event streams and custom telemetry charts."
              imageSrc="/images/project-saas.jpg"
              metrics={{ label: "Performance Gain", value: "+340% throughput" }}
              href="#portfolio-1"
            />

            <PortfolioCard
              title="AI-Powered FinTech Suite"
              category="Machine Learning"
              description="Autonomous financial analytics application processing complex ledger anomalies in real-time."
              imageSrc="/images/project-ecommerce.jpg"
              metrics={{ label: "Latency", value: "< 24ms inference" }}
              href="#portfolio-2"
            />
          </div>
        </Container>
      </Section>

      {/* 6. Logo Assets Integration */}
      <Section id="effects" withDivider>
        <Container>
          <div className="mb-8">
            <SectionLabel items={["BRAND", "ASSETS"]} className="mb-2" />
            <Heading level={2} size="h3" className="mb-2">
              Authentic Logo Integrations
            </Heading>
            <Text variant="body">
              Verified transparent logo lockups generated directly from supplied brand assets.
            </Text>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="flex flex-col items-center justify-center p-8 gap-4">
              <span className="text-xs font-mono text-text-muted">Horizontal Navbar Lockup</span>
              <div className="p-4 rounded-xl bg-surface/80 border border-border w-full flex items-center justify-center">
                <OryxenLogo variant="horizontal" className="h-8 w-auto" />
              </div>
            </Card>

            <Card className="flex flex-col items-center justify-center p-8 gap-4">
              <span className="text-xs font-mono text-text-muted">Vertical Stacked Lockup</span>
              <div className="p-4 rounded-xl bg-surface/80 border border-border w-full flex items-center justify-center">
                <OryxenLogo variant="stacked" className="h-16 w-auto" />
              </div>
            </Card>

            <Card className="flex flex-col items-center justify-center p-8 gap-4">
              <span className="text-xs font-mono text-text-muted">Pure 3D Emblem Mark</span>
              <div className="p-4 rounded-xl bg-surface/80 border border-border w-full flex items-center justify-center">
                <OryxenLogo variant="emblem" className="h-14 w-auto" />
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  );
}
