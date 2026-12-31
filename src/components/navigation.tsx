"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    const handleHashChange = () => setActiveSection(window.location.hash || "#home");
    const sections = ["work", "services", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(() => {
      const markerY = window.innerHeight * 0.4;
      const activeSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= markerY && bounds.bottom > markerY;
      });

      setActiveSection(activeSection ? `#${activeSection.id}` : "#home");
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);
    handleHashChange();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isOpen]);

  const navItems = [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/#contact" },
    { label: "Blog", href: "/blog" },
  ];

  const isNavItemActive = (href: string) =>
    href === "/blog"
      ? pathname.startsWith("/blog")
      : pathname === "/" && activeSection === href.slice(1);

  return (
    <>
      {/* Floating pill — same width as page content (max-w-7xl) */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: "72rem" }}
          className={`pointer-events-auto w-full flex items-center justify-between pl-2 pr-6 py-2 sm:pl-4 md:px-6 rounded-full border transition-all duration-300 ${scrolled
              ? "bg-[#e6e4de]/78 backdrop-blur-2xl shadow-lg shadow-black/10 border-[#e6e4de]/70"
              : "bg-[#e6e4de]/70 backdrop-blur-2xl shadow-md shadow-black/10 border-[#e6e4de]/70"
            }`}
        >
          {/* LEFT: Logo */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <Link
              href="/#home"
              className="flex items-center gap-3 shrink-0"
              onClick={() => {
                setIsOpen(false);
                if (pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "auto" });
                  setActiveSection("#home");
                }
              }}
            >
              <span className="relative block h-8 w-8 shrink-0">
                <Image
                  src="/monogram.png"
                  alt=""
                  width={48}
                  height={48}
                  preload
                  unoptimized
                  className="absolute left-1/2 top-1/2 h-12 w-12 max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
                />
              </span>
              <span className="text-[#16171b] font-extrabold text-base tracking-tight whitespace-nowrap">
                Nouman A<span className="text-[#c6a568]">.</span> Khan
              </span>
            </Link>
          </motion.div>

          {/* CENTER: Nav links */}
          <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item, i) => {
              const isActive = isNavItemActive(item.href);
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.35, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 hover:bg-[#f3f2ed] ${isActive
                      ? "text-[#16171b] font-bold"
                      : "text-black hover:text-[#16171b]"
                      }`}
                    onClick={() => setActiveSection(item.href.slice(1))}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-[#f3f2ed]" />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: Book a Call + mobile hamburger */}
          <div className="flex items-center gap-3">
            {/* Book a Call — desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.35 }}
              whileTap={{ scale: 0.94 }}
              className="hidden md:block"
            >
              <a
                href="https://cal.com/noumanakhan/20min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[46px] items-center gap-3 rounded-full bg-[#0e0f12] py-1.5 pl-5 pr-1.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer"
              >
                <span>Book a Call</span>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#c6a568] text-[#0e0f12] transition-transform duration-200 group-hover:-rotate-45">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </motion.div>

            {/* Mobile hamburger */}
            <motion.button
              ref={menuButtonRef}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-1.5 rounded-full text-[#16171b] hover:text-[#16171b] hover:bg-[#f3f2ed] transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
          <div ref={menuRef} className="fixed top-[4.5rem] left-4 right-4 z-40 md:hidden">
            <div className="rounded-2xl bg-[#e6e4de]/82 backdrop-blur-2xl border border-[#e6e4de]/70 shadow-xl shadow-black/10 overflow-hidden">
              <div className="flex flex-col p-3 gap-1">
                {navItems.map((item) => {
                  const isActive = isNavItemActive(item.href);
                  return (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        className={`block w-full text-center py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${isActive
                          ? "text-[#16171b] font-bold bg-[#f3f2ed]"
                          : "text-black hover:bg-[#f3f2ed] hover:text-[#16171b]"
                          }`}
                          onClick={() => {
                            setActiveSection(item.href.slice(1));
                            setIsOpen(false);
                          }}
                      >
                        {item.label}
                      </Link>
                    </div>
                  );
                })}
                <div className="mt-1 pt-1 border-t border-[#e6e4de]">
                  <div>
                    <a
                      href="https://cal.com/noumanakhan/20min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mx-auto mt-2 flex w-fit items-center justify-center gap-3 rounded-full bg-[#0e0f12] px-4 py-2 text-sm font-bold text-white"
                      onClick={() => setIsOpen(false)}
                    >
                      <span>Book a Call</span>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#c6a568] text-[#0e0f12] transition-transform duration-200 group-hover:-rotate-45">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
      )}
    </>
  );
}
