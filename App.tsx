import React, { useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Award,
  ChevronRight,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import Section from './components/Section';
import {
  EDUCATION,
  EXPERIENCES,
  HERO_METRICS,
  PERSONAL_INFO,
  PROJECTS,
  SKILLS,
} from './constants';
import { ProjectCategory } from './types';
import savinProfileImg from './image/savin1.png';

const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'RAG & AI',
  'AI Agents',
  'Automation & Data',
];

const SKILL_ICONS = [
  <Sparkles size={20} className="sm:w-6 sm:h-6" />,
  <Cpu size={20} className="sm:w-6 sm:h-6" />,
  <ShieldCheck size={20} className="sm:w-6 sm:h-6" />,
  <Database size={20} className="sm:w-6 sm:h-6" />,
  <Server size={20} className="sm:w-6 sm:h-6" />,
  <Workflow size={20} className="sm:w-6 sm:h-6" />,
];

const METRIC_STYLES: Record<string, { text: string; bar: string; border: string }> = {
  emerald: {
    text: 'text-emerald-400',
    bar: 'bg-emerald-400',
    border: 'border-emerald-500/20',
  },
  cyan: {
    text: 'text-cyan-400',
    bar: 'bg-cyan-400',
    border: 'border-cyan-500/20',
  },
  blue: {
    text: 'text-blue-400',
    bar: 'bg-blue-400',
    border: 'border-blue-500/20',
  },
  violet: {
    text: 'text-violet-400',
    bar: 'bg-violet-400',
    border: 'border-violet-500/20',
  },
};

const App: React.FC = () => {
  const profileImage = savinProfileImg;
  const profileFallbackImage = `${import.meta.env.BASE_URL}savin1.png`;

  const [enableDynamicBackground, setEnableDynamicBackground] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorsX = useSpring(mouseX, springConfig);
  const cursorsY = useSpring(mouseY, springConfig);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    window.document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updateDynamicBackground = () => {
      setEnableDynamicBackground(
        !prefersReducedMotion && mediaQuery.matches && window.innerWidth >= 1024
      );
    };

    updateDynamicBackground();
    mediaQuery.addEventListener('change', updateDynamicBackground);
    window.addEventListener('resize', updateDynamicBackground);

    return () => {
      mediaQuery.removeEventListener('change', updateDynamicBackground);
      window.removeEventListener('resize', updateDynamicBackground);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enableDynamicBackground) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enableDynamicBackground, mouseX, mouseY]);

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 origin-left z-[60]"
      />

      {/* Ambient Neural Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}bg-dark.png)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030612]/80 via-[#040711]/75 to-[#040711]/95" />
        <div className="liquid-blob liquid-blob-1 w-80 h-80 top-[4%] left-[4%] bg-cyan-500/20" />
        <div className="liquid-blob liquid-blob-2 w-96 h-96 bottom-[8%] right-[4%] bg-emerald-500/15" />
        <div className="liquid-blob liquid-blob-3 w-72 h-72 top-[44%] left-[45%] bg-blue-600/15" />
        {enableDynamicBackground && (
          <motion.div
            style={{
              x: cursorsX,
              y: cursorsY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="absolute w-[560px] h-[560px] rounded-full blur-[130px] bg-cyan-500/10"
          />
        )}
        <div className="absolute inset-0 mesh-grid opacity-20" />
      </div>

      <div className="relative min-h-screen selection:bg-cyan-500/30 overflow-x-hidden text-content pb-24 sm:pb-32">
        {/* Top Status Bar */}
        <div className="w-[90%] max-w-[1400px] mx-auto pt-5 sm:pt-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-display font-bold text-sm text-white shadow-lg shadow-cyan-500/20">
              SK
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold tracking-wider uppercase text-content">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-[11px] font-mono text-content-faint">
                {PERSONAL_INFO.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="glass-badge rounded-full px-3 sm:px-4 py-1.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs font-semibold text-slate-200">
                Open to AI / GenAI Roles
              </span>
            </div>
            <a
              href={`https://github.com/${PERSONAL_INFO.github}`}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl paper-panel hover:border-cyan-400/40 hover:text-cyan-400 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={`https://linkedin.com/in/${PERSONAL_INFO.linkedin}`}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-xl paper-panel hover:border-cyan-400/40 hover:text-cyan-400 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        {/* Floating Bottom Dock Navigation */}
        <nav className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 sm:px-6 py-2.5 paper-panel rounded-full flex items-center gap-3 sm:gap-6 shadow-2xl border border-white/15 overflow-x-auto max-w-[94vw]">
          {['about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-[9px] sm:text-[11px] font-bold uppercase tracking-widest themed-muted hover:text-cyan-400 transition-all relative group whitespace-nowrap"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Hero Section */}
        <header
          id="about"
          className="relative w-[90%] max-w-[1400px] mx-auto flex flex-col justify-center pt-6 sm:pt-10 pb-8"
        >
          <div className="hero-shell rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 lg:p-12 grid lg:grid-cols-[1fr_340px] gap-8 sm:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/25">
                  <Terminal size={13} className="text-cyan-400" />
                  <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
                    {PERSONAL_INFO.title} • {PERSONAL_INFO.company}
                  </p>
                </div>

                <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.94] tracking-tight text-content">
                  SAVIN KUMAR N <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">
                    GENAI &amp; RAG ARCHITECT.
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="text-sm sm:text-base md:text-lg leading-relaxed font-normal border-l-2 border-cyan-400 pl-4 sm:pl-5 text-content-muted max-w-2xl"
              >
                {PERSONAL_INFO.summary}
              </motion.p>

              {/* 3 Core Focus Pillars */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="grid gap-3 sm:grid-cols-3 max-w-2xl"
              >
                <div className="rounded-2xl bg-slate-900/65 border border-white/10 p-4 hover:border-cyan-500/30 transition-colors">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-cyan-400 font-bold">
                    Retrieval
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-100">
                    Vector RAG (pgvector) &amp; Graph RAG (LightRAG + Neo4j)
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/65 border border-white/10 p-4 hover:border-blue-500/30 transition-colors">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-blue-400 font-bold">
                    Agents &amp; Flow
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-100">
                    LangGraph, n8n Billing &amp; AI Error Triage
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/65 border border-white/10 p-4 hover:border-emerald-500/30 transition-colors">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-emerald-400 font-bold">
                    Scale &amp; Privacy
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-100">
                    AsyncIO, Parallel OCR &amp; Presidio PII Masking
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4"
              >
                <a
                  href="#projects"
                  className="group relative w-full sm:w-auto px-7 py-3.5 font-bold uppercase tracking-widest text-[11px] rounded-xl overflow-hidden transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Explore Projects <ChevronRight size={15} />
                  </span>
                </a>
                <a
                  href="#contact"
                  className="w-full sm:w-auto paper-panel rounded-xl px-6 py-3.5 font-bold uppercase tracking-widest text-[11px] text-content hover:border-cyan-400/40 transition-all text-center"
                >
                  Let&apos;s Connect
                </a>
                <div className="flex items-center gap-2 themed-muted font-mono text-xs sm:ml-2">
                  <MapPin size={14} className="text-cyan-400 flex-shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </motion.div>
            </div>

            {/* Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative w-full max-w-[300px] sm:max-w-[340px] mx-auto lg:mx-0"
            >
              <div className="absolute -inset-2 rounded-[44px] bg-gradient-to-br from-cyan-500/25 via-blue-500/15 to-emerald-500/20 blur-2xl" />
              <div className="relative z-10 p-2.5 paper-panel rounded-[40px] border border-white/15 group">
                <img
                  src={profileImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full aspect-[3/4] object-cover rounded-[32px] transition-all duration-700 grayscale-[20%] group-hover:grayscale-0"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = profileFallbackImage;
                  }}
                />
                <div className="absolute inset-x-2.5 bottom-2.5 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent rounded-b-[32px]" />
                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <div className="py-2.5 px-4 rounded-2xl backdrop-blur-md border border-white/15 bg-slate-950/75 flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-sm sm:text-base text-white">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-[11px] font-mono text-cyan-300">
                        Spotcheck Global
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold">
                      AI DEV
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4 Resume Impact Metrics */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HERO_METRICS.map((metric, i) => {
              const style = METRIC_STYLES[metric.color] ?? METRIC_STYLES.cyan;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className={`p-5 paper-panel rounded-2xl border ${style.border} hover:-translate-y-1 transition-all`}
                >
                  <p className="text-[11px] font-mono uppercase tracking-wider text-content-faint">
                    {metric.label}
                  </p>
                  <p className={`font-display text-2xl sm:text-3xl font-bold mt-1.5 ${style.text}`}>
                    {metric.value}
                  </p>
                  <p className="text-xs text-content-muted mt-1">{metric.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </header>

        {/* Technical Skills Section */}
        <Section id="skills" title="TECH CORE" subtitle="Capabilities Matrix">
          <div className="editorial-section p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group p-6 sm:p-7 rounded-3xl paper-panel border border-white/10 hover:border-cyan-400/35 transition-all relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-36 h-36 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/15 transition-colors" />
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all flex-shrink-0">
                    {SKILL_ICONS[idx % SKILL_ICONS.length]}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-content leading-snug">
                    {skill.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 bg-white/5 text-slate-200 border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Professional Experience Section */}
        <Section id="experience" title="EXPERIENCE" subtitle="Production Track Record">
          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="editorial-section p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-cyan-400 font-mono text-xs font-bold tracking-wider bg-cyan-500/10 px-3.5 py-1 rounded-full border border-cyan-500/25">
                        {exp.period}
                      </span>
                      <span className="text-content-faint font-mono text-xs flex items-center gap-1.5">
                        <MapPin size={13} className="text-cyan-400" />
                        {exp.location}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-content">
                      {exp.role}
                    </h3>
                    <p className="text-base sm:text-lg font-bold text-blue-400">
                      {exp.company}
                    </p>
                  </div>

                  {exp.highlight && (
                    <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs sm:text-sm font-semibold self-start lg:self-center">
                      <Award size={18} className="text-emerald-400 flex-shrink-0" />
                      <span>{exp.highlight}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.points.map((point, pidx) => (
                    <motion.div
                      key={pidx}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: pidx * 0.03 }}
                      className="p-4 sm:p-5 rounded-2xl paper-panel border border-white/10 hover:border-cyan-400/30 transition-all flex gap-3.5 items-start"
                    >
                      <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md flex-shrink-0 mt-0.5">
                        {String(pidx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-content-muted">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Projects Section with Category Filters */}
        <Section id="projects" title="IMPACT ARRAY" subtitle="Production Systems & AI Builds">
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            {PROJECT_FILTERS.map((filter) => {
              const count =
                filter === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter).length;
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                      : 'paper-panel text-content-muted border-white/10 hover:border-cyan-400/40 hover:text-content'
                  }`}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>

          <div className="editorial-section p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between rounded-3xl paper-panel border border-white/10 hover:border-cyan-400/35 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-lg">
                        #{String(idx + 1).padStart(2, '0')} • {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono font-bold text-[10px] uppercase tracking-wider">
                        Production
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug group-hover:text-cyan-400 transition-colors text-content">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono font-semibold text-blue-300 px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-2.5 pt-1">
                      {project.description.map((desc, didx) => (
                        <p
                          key={didx}
                          className="text-sm sm:text-[15px] leading-relaxed text-content-muted"
                        >
                          {desc}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent border border-cyan-500/20 group-hover:border-cyan-400/40 transition-colors">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400 mb-1.5">
                        Key Impact
                      </p>
                      <p className="text-sm sm:text-base font-semibold leading-snug text-slate-100">
                        {project.impact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Section>

        {/* Contact & Education Footer */}
        <footer
          id="contact"
          className="w-[90%] max-w-[1400px] mx-auto pt-12 sm:pt-16 pb-12"
        >
          <div className="editorial-section p-6 sm:p-10 md:p-12 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-cyan-400 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
                  // Get In Touch
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-none text-content">
                  LET&apos;S BUILD <br /> INTELLIGENT SYSTEMS.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-content-muted max-w-md leading-relaxed">
                Specializing in Generative AI, RAG / Graph RAG, Agentic Workflows, and scalable Python backends. Open to AI/ML &amp; GenAI engineering opportunities.
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  {
                    icon: <Mail size={18} />,
                    label: PERSONAL_INFO.email,
                    sub: 'Email',
                    href: `mailto:${PERSONAL_INFO.email}`,
                    color: 'bg-blue-600',
                  },
                  {
                    icon: <Phone size={18} />,
                    label: PERSONAL_INFO.phone,
                    sub: 'Phone',
                    href: `tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`,
                    color: 'bg-emerald-600',
                  },
                  {
                    icon: <Linkedin size={18} />,
                    label: `linkedin.com/in/${PERSONAL_INFO.linkedin}`,
                    sub: 'LinkedIn',
                    href: `https://linkedin.com/in/${PERSONAL_INFO.linkedin}`,
                    color: 'bg-indigo-600',
                  },
                  {
                    icon: <Github size={18} />,
                    label: `github.com/${PERSONAL_INFO.github}`,
                    sub: 'GitHub',
                    href: `https://github.com/${PERSONAL_INFO.github}`,
                    color: 'bg-slate-700',
                  },
                ].map((link) => (
                  <motion.a
                    key={link.sub}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    whileHover={{ y: -3 }}
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl paper-panel border border-white/10 hover:border-cyan-400/40 transition-all"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${link.color} flex items-center justify-center text-white flex-shrink-0 shadow-md`}
                    >
                      {link.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-content-faint">
                        {link.sub}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-content truncate group-hover:text-cyan-400 transition-colors">
                        {link.label}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="p-6 sm:p-8 rounded-3xl paper-panel border border-white/10 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                      Education
                    </h4>
                    <p className="text-xs font-mono text-content-faint">
                      {EDUCATION.period}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-xs font-bold">
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-display text-xl sm:text-2xl font-bold text-content">
                  {EDUCATION.degree}
                </p>
                <p className="text-base font-semibold text-blue-400">
                  {EDUCATION.institution}
                </p>
                <p className="text-xs font-mono text-content-faint flex items-center gap-1.5">
                  <MapPin size={12} className="text-cyan-400" />
                  {EDUCATION.location}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2.5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-content-faint">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-lg text-[11px] font-medium bg-white/5 border border-white/10 text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default App;
