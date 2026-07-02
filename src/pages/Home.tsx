import React, { useEffect, useState, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Locale } from "../lib/translations";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  BookOpen, MonitorPlay, Award, Globe, TrendingUp, Target,
  ArrowRight, Check, Star, Clock, Menu, X, ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PricingSection } from "@/components/PricingSection";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const course1Image = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80";
const course2Image = "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=600&q=80";
const course3Image = "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80";
const course4Image = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80";
const course5Image = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80";
const course6Image = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80";

const avatar1Image = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80";
const avatar2Image = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80";
const avatar3Image = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80";
const avatar4Image = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80";
const avatar5Image = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80";

const LANGUAGE_OPTIONS: { locale: Locale; name: string; flag: string; short: string }[] = [
  { locale: "en-US", name: "English", flag: "🇺🇸", short: "EN" },
  { locale: "es-ES", name: "Español", flag: "🇪🇸", short: "ES" },
  { locale: "fr-FR", name: "Français", flag: "🇫🇷", short: "FR" },
  { locale: "id-ID", name: "Indonesia", flag: "🇮🇩", short: "ID" },
  { locale: "ja-JP", name: "日本語", flag: "🇯🇵", short: "JA" },
  { locale: "de-DE", name: "Deutsch", flag: "🇩🇪", short: "DE" },
];

const COMPANIES = [
  "Acme Corp", "GlobalTech", "Nexus Industries", "Quantum", "Stark Solutions",
  "Wayne Enterprises", "Vance Capital", "Meridian Group", "Apex Partners", "Orion Ventures",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  key?: React.Key | null;
}

function Section({ children, className = "" }: SectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function LangDropdown({
  locale, setLocale, side = "desktop",
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
  side?: "desktop" | "mobile";
}) {
  const [open, setOpen] = useState(false);
  const current = LANGUAGE_OPTIONS.find((l) => l.locale === locale) || LANGUAGE_OPTIONS[0];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  if (side === "mobile") {
    return (
      <div className="space-y-1">
        {LANGUAGE_OPTIONS.map((lang) => (
          <button
            key={lang.locale}
            onClick={() => { setLocale(lang.locale); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-colors ${
              locale === lang.locale
                ? "bg-[hsl(var(--brand-accent))/0.15] text-[hsl(var(--brand-accent))]"
                : "text-white/70 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span className="text-xl leading-none">{lang.flag}</span>
            <span>{lang.name}</span>
            {locale === lang.locale && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[hsl(var(--brand-accent))]" />
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden lg:block">{current.name}</span>
        <span className="lg:hidden">{current.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-white/10 bg-[#0d0e1a] shadow-2xl overflow-hidden z-50"
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <button
                key={lang.locale}
                onClick={() => { setLocale(lang.locale); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                  locale === lang.locale
                    ? "bg-white/[0.07] text-white"
                    : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
                {locale === lang.locale && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[hsl(var(--brand-accent))]" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const { t, locale, setLocale, formatPrice } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<"all" | "tech" | "design" | "data">("all");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#courses", label: t("nav_courses") },
    { href: "#features", label: t("nav_features") },
    { href: "#testimonials", label: t("nav_testimonials") },
    { href: "#pricing", label: t("nav_pricing") },
  ];

  const FEATURES = [
    { title: t("feature_1_title"), desc: t("feature_1_desc"), Icon: BookOpen },
    { title: t("feature_2_title"), desc: t("feature_2_desc"), Icon: MonitorPlay },
    { title: t("feature_3_title"), desc: t("feature_3_desc"), Icon: Award },
    { title: t("feature_4_title"), desc: t("feature_4_desc"), Icon: Globe },
    { title: t("feature_5_title"), desc: t("feature_5_desc"), Icon: TrendingUp },
    { title: t("feature_6_title"), desc: t("feature_6_desc"), Icon: Target },
  ];

  const COURSES = [
    {
      img: course1Image,
      title: t("course_1_title"),
      instructor: t("course_1_instructor"),
      level: t("course_level_advanced"),
      duration: t("course_1_duration"),
      desc: t("course_1_desc"),
      category: "tech",
      rating: "4.9",
      reviews: "1,240",
    },
    {
      img: course2Image,
      title: t("course_2_title"),
      instructor: t("course_2_instructor"),
      level: t("course_level_intermediate"),
      duration: t("course_2_duration"),
      desc: t("course_2_desc"),
      category: "design",
      rating: "4.8",
      reviews: "950",
    },
    {
      img: course3Image,
      title: t("course_3_title"),
      instructor: t("course_3_instructor"),
      level: t("course_level_expert"),
      duration: t("course_3_duration"),
      desc: t("course_3_desc"),
      category: "data",
      rating: "5.0",
      reviews: "1,480",
    },
    {
      img: course4Image,
      title: t("course_4_title"),
      instructor: t("course_4_instructor"),
      level: t("course_level_expert"),
      duration: t("course_4_duration"),
      desc: t("course_4_desc"),
      category: "tech",
      rating: "4.9",
      reviews: "720",
    },
    {
      img: course5Image,
      title: t("course_5_title"),
      instructor: t("course_5_instructor"),
      level: t("course_level_advanced"),
      duration: t("course_5_duration"),
      desc: t("course_5_desc"),
      category: "tech",
      rating: "4.7",
      reviews: "630",
    },
    {
      img: course6Image,
      title: t("course_6_title"),
      instructor: t("course_6_instructor"),
      level: t("course_level_intermediate"),
      duration: t("course_6_duration"),
      desc: t("course_6_desc"),
      category: "design",
      rating: "4.8",
      reviews: "510",
    },
  ];

  const TESTIMONIALS = [
    { img: avatar1Image, quote: t("testimonial_1_quote"), name: t("testimonial_1_name"), role: t("testimonial_1_role") },
    { img: avatar2Image, quote: t("testimonial_2_quote"), name: t("testimonial_2_name"), role: t("testimonial_2_role") },
    { img: avatar3Image, quote: t("testimonial_3_quote"), name: t("testimonial_3_name"), role: t("testimonial_3_role") },
    { img: avatar4Image, quote: t("testimonial_4_quote"), name: t("testimonial_4_name"), role: t("testimonial_4_role") },
    { img: avatar5Image, quote: t("testimonial_5_quote"), name: t("testimonial_5_name"), role: t("testimonial_5_role") },
  ];

  const STATS = [
    { val: t("hero_stat_students_val"), label: t("hero_stat_students_label") },
    { val: t("hero_stat_courses_val"), label: t("hero_stat_courses_label") },
    { val: t("hero_stat_languages_val"), label: t("hero_stat_languages_label") },
    { val: t("hero_stat_instructors_val"), label: t("hero_stat_instructors_label") },
  ];

  const FAQS = [
    { q: t("faq_q1"), a: t("faq_a1") },
    { q: t("faq_q2"), a: t("faq_a2") },
    { q: t("faq_q3"), a: t("faq_a3") },
    { q: t("faq_q4"), a: t("faq_a4") },
    { q: t("faq_q5"), a: t("faq_a5") },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-[hsl(var(--brand-accent)/0.3)]">

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#09090f]/90 backdrop-blur-xl border-b border-white/[0.06]" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm tracking-tighter"
              style={{ background: "hsl(var(--brand-accent))", boxShadow: "0 0 18px hsl(var(--brand-accent)/0.5)" }}
            >
              EA
            </div>
            <span className="font-semibold text-[15px] tracking-tight">ElevateAcademy</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-white/60">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors py-1">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-2">
            <LangDropdown locale={locale} setLocale={setLocale} side="desktop" />
            <a href="#pricing">
              <Button
                size="sm"
                className="h-8 px-4 text-[13px] font-semibold rounded-lg text-white"
                style={{ background: "hsl(var(--brand-accent))", boxShadow: "0 0 16px hsl(var(--brand-accent)/0.35)" }}
              >
                {t("nav_cta")}
              </Button>
            </a>
          </div>

          {/* Mobile right: lang + hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <LangDropdown locale={locale} setLocale={setLocale} side="desktop" />
            <button
              onClick={() => setMobileOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/[0.07] hover:text-white transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE FULL-SCREEN MENU ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[min(85vw,340px)] bg-[#0b0c18] border-l border-white/[0.07] flex flex-col overflow-y-auto"
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center text-white font-bold text-xs"
                    style={{ background: "hsl(var(--brand-accent))" }}
                  >
                    EA
                  </div>
                  <span className="font-semibold text-sm">ElevateAcademy</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/50 hover:bg-white/[0.07] hover:text-white transition-colors"
                  aria-label={t("nav_close")}
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="px-4 py-6 space-y-1 border-b border-white/[0.06]">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium text-white/70 hover:bg-white/[0.06] hover:text-white transition-colors"
                  >
                    {link.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-30" />
                  </a>
                ))}
              </nav>

              {/* Language picker */}
              <div className="px-4 py-6 border-b border-white/[0.06]">
                <p className="text-[11px] uppercase tracking-widest font-semibold text-white/30 px-4 mb-3">Language</p>
                <LangDropdown locale={locale} setLocale={(l) => { setLocale(l); }} side="mobile" />
              </div>

              {/* CTA */}
              <div className="px-6 py-6 mt-auto">
                <a href="#pricing" onClick={() => setMobileOpen(false)}>
                  <Button
                    className="w-full h-12 text-[15px] font-semibold rounded-xl text-white"
                    style={{ background: "hsl(var(--brand-accent))", boxShadow: "0 0 24px hsl(var(--brand-accent)/0.3)" }}
                  >
                    {t("nav_cta")}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section className="relative min-h-[100svh] flex items-center pt-20 pb-16 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(700px,90vw)] aspect-square rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(var(--brand-accent)/0.18) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-0 right-[-10%] w-[min(500px,70vw)] aspect-square rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(var(--brand-accent)/0.07) 0%, transparent 70%)", filter: "blur(80px)" }}
        />

        <div className="container mx-auto px-5 sm:px-8 relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[12px] font-medium text-white/60 mb-8 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(var(--brand-accent))" }} />
              World-class education. Global reach.
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(2.6rem,8vw,5.5rem)] font-black tracking-tight leading-[1.05] mb-6 whitespace-pre-line"
            >
              {t("hero_headline")}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-[clamp(1rem,2.5vw,1.2rem)] text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              {t("hero_subheadline")}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#courses" className="w-full sm:w-auto">
                <button
                  className="group w-full sm:w-auto h-13 sm:h-12 px-8 rounded-full text-[15px] font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: "hsl(var(--brand-accent))", boxShadow: "0 0 32px hsl(var(--brand-accent)/0.4)" }}
                >
                  {t("hero_primary_cta")}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>
              <a href="#features" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto h-13 sm:h-12 px-8 rounded-full text-[15px] font-medium text-white/70 border border-white/15 hover:border-white/30 hover:text-white flex items-center justify-center transition-all">
                  {t("hero_secondary_cta")}
                </button>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="mt-16 pt-10 border-t border-white/[0.07] grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4"
            >
              {STATS.map((s, i) => (
                <div key={i} className="flex flex-col items-center sm:items-start gap-1">
                  <span
                    className="text-[clamp(1.6rem,4vw,2.2rem)] font-black tracking-tight"
                    style={{ color: "hsl(var(--brand-accent))" }}
                  >
                    {s.val}
                  </span>
                  <span className="text-[11.5px] font-medium text-white/40 uppercase tracking-widest leading-tight text-center sm:text-left">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUSTED BY (marquee) ── */}
      <section className="py-10 border-y border-white/[0.05] bg-white/[0.015] overflow-hidden">
        <div className="relative">
          <div className="marquee-track flex gap-16 items-center w-max">
            {[...COMPANIES, ...COMPANIES].map((c, i) => (
              <div key={i} className="text-[13px] font-bold tracking-[0.2em] uppercase text-white/20 shrink-0 select-none">
                {c}
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .marquee-track {
            animation: marquee-scroll 32s linear infinite;
          }
          @keyframes marquee-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track { animation: none; }
          }
        `}</style>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 sm:py-32">
        <div className="container mx-auto px-5 sm:px-8">
          <Section className="mb-14 sm:mb-16 text-center max-w-2xl mx-auto">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: "hsl(215 100% 50%)" }}>
              {t("features_label")}
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-[clamp(1.8rem,5vw,3rem)] font-bold tracking-tight">
              {t("features_heading")}
            </motion.h2>
          </Section>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {FEATURES.map(({ title, desc, Icon }, i) => (
              <Section key={i}>
                <motion.div
                  variants={fadeUp}
                  className="group h-full p-6 sm:p-7 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:bg-white/[0.045] hover:border-white/[0.14] transition-all duration-300 cursor-default"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                    style={{ background: "hsl(var(--brand-accent)/0.12)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "hsl(var(--brand-accent))" }} />
                  </div>
                  <h3 className="text-[15px] font-bold mb-2 tracking-tight">{title}</h3>
                  <p className="text-[13.5px] text-white/50 leading-relaxed">{desc}</p>
                </motion.div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section id="courses" className="py-24 sm:py-32 bg-white/[0.012]">
        <div className="container mx-auto px-5 sm:px-8">
          <Section className="mb-10 text-center sm:text-left">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: "hsl(var(--brand-accent))" }}>
              {t("courses_label")}
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-[clamp(1.8rem,5vw,3rem)] font-bold tracking-tight max-w-xl">
              {t("courses_heading")}
            </motion.h2>
          </Section>

          {/* Categories Filter Tabs */}
          <Section className="mb-12 flex flex-wrap gap-2 justify-start items-center">
            {[
              { id: "all", label: t("cat_all") },
              { id: "tech", label: t("cat_tech") },
              { id: "design", label: t("cat_design") },
              { id: "data", label: t("cat_data") },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "text-white shadow-[0_0_20px_-3px_hsl(var(--brand-accent)/0.35)]"
                    : "text-white/50 hover:text-white/80 bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05]"
                }`}
                style={
                  selectedCategory === cat.id
                    ? {
                        background: "hsl(var(--brand-accent))",
                        borderColor: "transparent",
                      }
                    : {}
                }
              >
                {cat.label}
              </button>
            ))}
          </Section>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {COURSES.filter(
              (course) => selectedCategory === "all" || course.category === selectedCategory
            ).map((course, i) => (
              <Section key={i}>
                <motion.div
                  variants={fadeUp}
                  className="group h-full rounded-2xl overflow-hidden bg-[#0b0c18] border border-white/[0.08] hover:border-white/[0.18] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/9] relative overflow-hidden bg-white/[0.03]">
                    <img
                      src={course.img}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-semibold text-white/90 border border-white/10">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-[11px] font-bold text-white/95">{course.rating}</span>
                      <span className="text-[9px] text-white/40">({course.reviews})</span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-grow">
                    <h3 className="text-[15.5px] font-bold mb-1.5 leading-snug group-hover:text-white transition-colors">{course.title}</h3>
                    <p className="text-[12.5px] text-white/40 mb-4">by {course.instructor}</p>
                    
                    <p className="text-[13px] text-white/60 leading-relaxed mb-6 line-clamp-3">
                      {course.desc}
                    </p>

                    <div className="flex items-center gap-1.5 text-[12px] text-white/50 mb-5 mt-auto pb-4 border-b border-white/[0.07]">
                      <Clock className="w-3.5 h-3.5" style={{ color: "hsl(var(--brand-accent))" }} />
                      {course.duration}
                    </div>

                    <button
                      className="w-full h-10 rounded-xl text-[13.5px] font-semibold text-white/70 border border-white/10 hover:text-white transition-all duration-300"
                      style={{
                        background: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--brand-accent))";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "transparent";
                        (e.currentTarget as HTMLButtonElement).style.color = "white";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 16px hsl(var(--brand-accent)/0.35)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                      }}
                    >
                      {t("course_enroll")}
                    </button>
                  </div>
                </motion.div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden">
        <div
          className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[min(400px,60vw)] aspect-square rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, hsl(215 100% 50%/0.08) 0%, transparent 70%)", filter: "blur(80px)" }}
        />
        <div className="container mx-auto px-5 sm:px-8 relative z-10">
          <Section className="mb-12 sm:mb-16 text-center max-w-2xl mx-auto">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: "hsl(215 100% 50%)" }}>
              {t("testimonials_label")}
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-[clamp(1.8rem,5vw,3rem)] font-bold tracking-tight">
              {t("testimonials_heading")}
            </motion.h2>
          </Section>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item, i) => (
              <Section key={i}>
                <motion.div
                  variants={fadeUp}
                  className="p-6 sm:p-7 rounded-2xl bg-white/[0.025] border border-white/[0.07] flex flex-col h-full"
                >
                  <div className="flex gap-0.5 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-current" style={{ color: "hsl(var(--brand-accent))" }} />
                    ))}
                  </div>
                  <p className="text-[14.5px] text-white/70 leading-relaxed mb-7 flex-1">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-5 border-t border-white/[0.07]">
                    <img src={item.img} alt={item.name} className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0" />
                    <div>
                      <div className="text-[13.5px] font-semibold">{item.name}</div>
                      <div className="text-[12px] text-white/40">{item.role}</div>
                    </div>
                  </div>
                </motion.div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24 sm:py-32 bg-white/[0.012]">
        <PricingSection onNavigate={() => console.log("Navigate to payment")} />
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-5 sm:px-8 max-w-2xl">
          <Section className="mb-12 text-center">
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: "hsl(var(--brand-accent))" }}>
              {t("faq_label")}
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-[clamp(1.8rem,5vw,2.8rem)] font-bold tracking-tight">
              {t("faq_heading")}
            </motion.h2>
          </Section>

          <Section>
            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible className="space-y-2">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border border-white/[0.07] rounded-xl overflow-hidden bg-white/[0.02] data-[state=open]:bg-white/[0.04] transition-colors px-5"
                  >
                    <AccordionTrigger className="text-[14.5px] font-semibold text-left hover:no-underline hover:text-white py-5 [&>svg]:shrink-0" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[13.5px] text-white/50 leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── CTA / NEWSLETTER ── */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, hsl(var(--brand-accent)/0.12) 0%, transparent 65%)" }}
        />
        <div className="container mx-auto px-5 sm:px-8 relative z-10">
          <Section>
            <motion.div
              variants={fadeUp}
              className="max-w-xl mx-auto text-center bg-white/[0.025] backdrop-blur-xl px-6 sm:px-12 py-12 sm:py-14 rounded-3xl border border-white/[0.07]"
            >
              <h2 className="text-[clamp(1.5rem,4vw,2.2rem)] font-bold tracking-tight mb-3">{t("cta_heading")}</h2>
              <p className="text-[14px] text-white/50 mb-8 leading-relaxed">{t("cta_subheadline")}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder={t("cta_placeholder")}
                  className="h-12 flex-1 bg-white/[0.06] border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30 rounded-xl text-[14px]"
                />
                <button
                  className="h-12 px-6 rounded-xl text-[14px] font-semibold text-white whitespace-nowrap transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: "hsl(var(--brand-accent))", boxShadow: "0 0 24px hsl(var(--brand-accent)/0.3)" }}
                >
                  {t("cta_button")}
                </button>
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.06] pt-16 pb-10 bg-[#06070d]">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-14">
            <div className="col-span-2 sm:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                  style={{ background: "hsl(var(--brand-accent))" }}
                >
                  EA
                </div>
                <span className="font-semibold text-[15px]">ElevateAcademy</span>
              </div>
              <p className="text-[13px] text-white/35 leading-relaxed max-w-xs">{t("footer_tagline")}</p>
            </div>

            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-widest text-white/30 mb-5">{t("footer_section_platform")}</h4>
              <ul className="space-y-3">
                {[
                  t("footer_platform_courses"),
                  t("footer_platform_enterprise"),
                  t("footer_platform_pricing"),
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13.5px] text-white/45 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-widest text-white/30 mb-5">{t("footer_section_company")}</h4>
              <ul className="space-y-3">
                {[
                  t("footer_company_about"),
                  t("footer_company_careers"),
                  t("footer_company_contact"),
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13.5px] text-white/45 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[12px] text-white/25">{t("footer_copyright")}</span>
            <div className="flex gap-6">
              <a href="#" className="text-[12px] text-white/25 hover:text-white/60 transition-colors">{t("footer_terms")}</a>
              <a href="#" className="text-[12px] text-white/25 hover:text-white/60 transition-colors">{t("footer_privacy")}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
