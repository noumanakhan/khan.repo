"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/button";
import WorkSection from "@/components/work/WorkSection";
import Services from "./services/page";
import Contact from "./contact/page";
import { ChevronDown, Mail } from "lucide-react";
import Image from "next/image";
import dp from "./dp.jpeg";
import heroBg from "../../hh.jpeg";

// Reusable scroll-reveal wrapper
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const credibilityStats = [
    { value: "12+", label: "Projects shipped" },
    { value: "5+", label: "Industries served" },
    { value: "20+", label: "Technologies used" },
    { value: "4.9/5", label: "Client review rating" },
  ];
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative min-h-[calc(100svh-4rem)] lg:min-h-[min(100vh,85vw)] flex items-center overflow-hidden bg-[#0e0f12] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-0 scroll-mt-24">
        {/* Hero Background Photo & Scrim */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <Image
            src={heroBg}
            alt=""
            fill
            sizes="100vw"
            preload
            placeholder="blur"
            className="object-cover object-[81%_50%] md:object-[85%_50%] lg:object-[66%_50%] xl:object-[64%_50%] min-[1700px]:object-[74%_50%] opacity-30"
          />
          <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#0e0f12]/45 via-[#0e0f12]/60 to-[#0e0f12]/85" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0e0f12]/70 via-[#0e0f12]/35 to-[#0e0f12]/10" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-b from-[#0e0f12]/25 via-transparent to-[#0e0f12]/55" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent via-[#fafaf7]/70 to-[#fafaf7] backdrop-blur-sm" />
        </div>

        {/* Animated Ambient Glows */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-[#c6a568] rounded-full mix-blend-screen filter blur-[140px] opacity-[0.10]"
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -50, 20, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 left-1/4 w-96 h-96 bg-[#d8bd83] rounded-full mix-blend-screen filter blur-[140px] opacity-[0.07]"
            animate={{
              x: [0, -30, 20, 0],
              y: [0, 40, -30, 0],
              scale: [1, 0.9, 1.1, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          />
        </div>

        <Container className="relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 py-6 sm:py-8 lg:py-12">
            {/* Left: Text Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="w-full lg:w-[68%] text-center lg:text-left"
            >
              {/* Mobile profile */}
              <motion.div variants={itemVariants} className="flex justify-center mb-6 lg:hidden">
                <motion.div
                  className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-[#c6a568]/60 ring-offset-4 ring-offset-[#0e0f12] shadow-2xl shadow-[#c6a568]/25"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src={dp} alt="Nouman A Khan" fill className="object-cover object-top" priority />
                </motion.div>
              </motion.div>

              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-4 text-center lg:text-left">
                <motion.span
                  className="inline-block rounded-full bg-[#24252a] px-3 py-1 sm:px-3.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider sm:tracking-widest text-[#c6a568] border border-[#3a3b3d] leading-relaxed"
                  whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(198,165,104,0.2)" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  SOFTWARE ENGINEERING · AI SYSTEMS · PRODUCT DEVELOPMENT
                </motion.span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 text-white leading-tight text-center lg:text-left tracking-tight"
              >
                Hi, I&apos;m <br />
                <motion.span
                  className="text-[#c6a568] inline-block"
                  animate={{ opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  Nouman A. Khan
                </motion.span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-[#a8a296] mb-8 leading-relaxed text-center lg:text-left"
              >
                Full Stack AI Engineer focused on building scalable, secure, and high-performance applications. Experienced in end-to-end development, clean architecture, and integrating AI-powered solutions.
              </motion.p>

              {/* Tagline */}
              <motion.p
                variants={itemVariants}
                className="text-xl sm:text-2xl font-extrabold text-[#c6a568] mb-5 text-center lg:text-left tracking-tight"
              >
                Building the systems behind ambitious ideas.
              </motion.p>

              {/* CTA */}
              <motion.div variants={itemVariants} className="mb-6 flex justify-center lg:justify-start">
                <LinkButton href="/#services" variant="primary" size="lg">
                  All Services
                </LinkButton>
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                variants={itemVariants}
                className="mt-8 flex justify-center lg:justify-start"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="w-6 h-6 text-[#c6a568]" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right: Desktop Profile */}
            <div
              className="hidden w-full flex-col items-center justify-start gap-6 lg:flex lg:w-[32%] lg:self-start lg:pt-12"
            >
              <div
                className="relative h-64 w-64 xl:h-72 xl:w-72"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-full h-full rounded-full p-2 bg-gradient-to-tr from-[#c6a568] via-[#c6a568]/40 to-transparent shadow-2xl shadow-[#c6a568]/20"
                  >
                    <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-[#0e0f12]">
                      <Image src={dp} alt="Nouman A Khan" fill className="object-cover object-top" priority />
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 justify-center">
                {[
                  {
                    href: "https://github.com/noumanakhan",
                    label: "GitHub",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://linkedin.com/in/noumanakhan",
                    label: "LinkedIn",
                    icon: (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ),
                  },
                  {
                    href: "mailto:hello.noumann@gmail.com",
                    label: "Email",
                    icon: <Mail className="w-6 h-6" />,
                  },
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                    whileHover={{ scale: 1.15, y: -3, boxShadow: "0 8px 24px rgba(198,165,104,0.25)" }}
                    whileTap={{ scale: 0.92 }}
                    className="p-3 rounded-full bg-[#17181b] border border-[#333438] text-slate-200 hover:bg-[#c6a568] hover:text-[#0e0f12] hover:border-[#c6a568] transition-colors duration-200 shadow-sm"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-4 border-t border-white/15 pb-36 pt-7 sm:mt-8 sm:pb-40 sm:pt-9">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {credibilityStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`px-4 py-3 text-center md:px-6 ${
                    index > 0 ? "border-l border-white/10" : ""
                  }`}
                >
                  <p className="text-3xl font-bold text-[#f3efe7] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#a8a296] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>

      </section>

      {/* 1. Statement Section */}
      <section className="py-24 bg-white border-t border-[#e6e4de] overflow-hidden">
        <Container>
          <FadeUp className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#16171b] leading-tight">
              I build things <br />
              <motion.span
                className="text-[#16171b] bg-[#c6a568]/40 px-2.5 py-0.5 rounded-lg border border-[#d8bd83]/50 inline-block"
                whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(198,165,104,0.3)" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                founders actually
              </motion.span>{" "}
              <br />
              ship and sell.
            </h2>
          </FadeUp>
        </Container>
      </section>

      {/* 2. Watch before you book Section */}
      <section className="py-24 bg-[#fafaf7]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <FadeUp>
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(14,15,18,0.12)" }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="bg-white rounded-3xl p-8 md:p-12 border border-[#e6e4de] shadow-sm"
              >
                <h2 className="text-3xl font-bold mb-4 text-[#16171b]">Watch before you book</h2>
                <p className="text-xl text-[#63615c] mb-8 font-medium">How I think about building products.</p>

                <div className="bg-[#f3f2ed] rounded-2xl p-6 mb-8 border border-[#e6e4de]">
                  <p className="text-[#16171b] mb-4 font-medium">A 90-second breakdown of how I approach MVPs, what kills most product builds before they ship, and what I do differently.</p>
                  <ul className="space-y-3 text-[#63615c]">
                    {[
                      "Why most MVPs fail before launch",
                      "What I scope before writing a line of code",
                      "How I deliver fixed price without losing margin",
                    ].map((item, i) => (
                      <motion.li
                        key={i}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                      >
                        <span className="text-[#0e0f12] font-bold">✓</span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  href="https://cal.com/noumanakhan/20min"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, boxShadow: "0 12px 32px rgba(198,165,104,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="inline-block px-8 py-4 bg-[#c6a568] hover:bg-[#d8bd83] text-[#0e0f12] rounded-full font-bold text-lg transition-colors shadow-md shadow-[#c6a568]/25 w-full sm:w-auto text-center border border-[#d8bd83]/60 cursor-pointer"
                >
                  Book a free 20-min call
                </motion.a>
              </motion.div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* 3. Way to work with me Section */}
      <section id="engagement" className="py-24 bg-white border-t border-[#e6e4de]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <FadeUp className="mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#16171b]">Way to work with me.</h2>
              <p className="text-lg text-[#63615c] leading-relaxed">Every engagement is led by me personally.</p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(14,15,18,0.10)" }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="bg-[#fafaf7] rounded-3xl p-8 md:p-12 border border-[#e6e4de] shadow-xs"
              >
                <h3 className="text-2xl font-bold mb-4 text-[#16171b]">You have an idea. Let&apos;s build it.</h3>
                <p className="text-[#63615c] mb-8">
                  From scoped architecture to deployed product. Fixed price, fixed timeline. No hourly billing, no scope creep, no surprises.
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-10">
                  {[
                    "Product scoping and architecture brief",
                    "Full UI design and frontend build",
                    "Backend, database, and integrations",
                    "Auth, payments, and user management",
                    "Staging, QA, and production deployment",
                    "Full handoff with documentation",
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                    >
                      <motion.span
                        className="text-[#0e0f12] mt-1 font-bold"
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                      >
                        ✦
                      </motion.span>
                      <span className="text-[#16171b] font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-8 border-t border-[#e6e4de]">
                  <p className="text-xl font-bold text-[#16171b]">
                    From $3500 <span className="text-[#63615c] font-normal">· Delivered in 4 to 8 weeks</span>
                  </p>
                </div>
              </motion.div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* 5. Bento Grid — beliefs */}
      <section className="py-24 bg-[#fafaf7]">
        <Container>
          <FadeUp className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-[#16171b]">What I believe about building.</h2>
          </FadeUp>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                num: "01",
                title: "Architecture determines scale",
                body: "The decisions made in week one determine what is possible in year three. Most developers optimise for speed of delivery. I optimise for longevity of the system. The right architecture is unremarkable to build and invaluable to own.",
                dark: true,
              },
              {
                num: "02",
                title: "Systems over features",
                body: "Founders ask for more features. I ask what problem we are actually solving. The best products I have shipped are often the ones with the least code: a tight system that does one thing exceptionally well and scales without breaking.",
                dark: false,
              },
              {
                num: "03",
                title: "Clarity before code",
                body: "A clear scope, shared priorities, and honest trade-offs make better products than rushing into implementation. Aligning on the problem first keeps the build focused and the result useful.",
                dark: true,
              },
            ].map((card, i) => (
              <FadeUp key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 250, damping: 22 }}
                  className={`h-full min-h-80 p-8 rounded-3xl border shadow-md transition-shadow hover:shadow-xl ${
                    card.dark
                      ? "bg-[#0e0f12] border-[#24252a] hover:border-[#c6a568]/50 hover:shadow-[#c6a568]/10"
                      : "bg-[#c6a568] border-[#d8bd83] hover:border-[#0e0f12]/40"
                  }`}
                >
                  <motion.div
                    className={`text-5xl font-extrabold mb-6 ${card.dark ? "text-[#c6a568]" : "text-[#0e0f12]/40"}`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    {card.num}
                  </motion.div>
                  <h3 className={`text-2xl font-bold mb-4 ${card.dark ? "text-white" : "text-[#0e0f12]"}`}>
                    {card.title}
                  </h3>
                  <p className={`leading-relaxed ${card.dark ? "text-[#a8a296]" : "text-[#0e0f12]/90 font-medium"}`}>
                    {card.body}
                  </p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. From conversation to live product */}
      <section className="py-24 bg-white border-t border-[#e6e4de]">
        <Container>
          <FadeUp className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#16171b]">From conversation to live product.</h2>
          </FadeUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { num: "01", title: "Strategy call", desc: "We talk for 45 minutes. I ask hard questions about your goals, your users, and your constraints. By the end, we both know exactly what needs to be built and whether we are the right fit." },
              { num: "02", title: "Architecture brief", desc: "I send a detailed written scope: what gets built, what does not, why, and what it costs. No vague proposals. No hourly estimates. Fixed scope, fixed price, fixed timeline." },
              { num: "03", title: "Build and iterate", desc: "You get weekly video updates, a live staging link, and direct access to me throughout. No black box." },
              { num: "04", title: "Launch and handoff", desc: "We launch, review, and I hand you a fully documented system. For growth clients, this is where ongoing optimisation begins: monthly reporting, A/B testing, and iteration." },
            ].map((step, i) => (
              <FadeUp key={step.num} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, borderColor: "rgba(14,15,18,0.4)" }}
                  transition={{ type: "spring", stiffness: 250, damping: 22 }}
                  className="flex flex-col bg-[#fafaf7] p-8 rounded-3xl border border-[#e6e4de] shadow-xs hover:shadow-xl hover:shadow-[#c6a568]/10 h-full"
                >
                  <motion.div
                    className="text-[#c6a568] bg-[#0e0f12] px-3 py-1 rounded-full font-mono font-bold text-sm w-fit mb-4"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {step.num}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3 text-[#16171b]">{step.title}</h3>
                  <p className="text-[#63615c] text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.3} className="mt-16 text-center">
            <motion.div
              whileHover={{ scale: 1.06, boxShadow: "0 16px 40px rgba(198,165,104,0.35)" }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="inline-block"
            >
              <Link
                href="/#contact"
                className="inline-block px-8 py-4 bg-[#c6a568] text-[#0e0f12] rounded-full font-bold text-lg hover:bg-[#d8bd83] transition-colors shadow-lg shadow-[#c6a568]/25 border border-[#d8bd83]/60"
              >
                Start the Conversation
              </Link>
            </motion.div>
          </FadeUp>
        </Container>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[#fafaf7]">
        <Container>
          <div className="flex min-h-[336px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#d8bd83] bg-[#0e0f12] px-8 py-16 text-center shadow-xl shadow-[#c6a568]/10 sm:px-12 sm:py-20">
            <FadeUp className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#c6a568]">Results, not just deliverables.</h2>
              <p className="text-xl text-[#a8a296] font-semibold leading-relaxed">
                I measure success by what happens after I build.
              </p>
            </FadeUp>
          </div>
        </Container>
      </section>

      <div aria-hidden="true" className="h-16 bg-[#fafaf7]" />

      <div id="work" className="scroll-mt-24">
        <WorkSection />
      </div>
      <div id="services" className="scroll-mt-24">
        <Services />
      </div>
      <div id="contact" className="scroll-mt-24">
        <Contact />
      </div>
    </>
  );
}
