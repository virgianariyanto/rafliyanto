"use client";

import { useState, useEffect } from "react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Header shadow transition
      setScrolled(window.scrollY > 30);

      // Scroll spy logic
      const sections = document.querySelectorAll("section[id]");
      const scrollPos = window.scrollY + 120; // 120px offset for sticky header

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <>
      {/* Navigation Header */}
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant transition-all duration-300 ${
          scrolled ? "editorial-shadow" : ""
        }`}
      >
        <div className="max-w-container-max mx-auto flex justify-between items-center px-margin-mobile md:px-stack-lg h-16 w-full">
          <a
            href="#home"
            className="font-headline-md text-headline-md font-bold text-primary tracking-tight hover:opacity-90 transition-opacity"
          >
            Muhammad Rafliyanto<span className="text-secondary">.</span>
          </a>
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link text-on-surface-variant font-medium font-label-md hover:text-primary pb-1 ${
                  activeSection === link.id ? "active" : ""
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Button (Desktop Only) */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="px-5 py-2 bg-primary text-on-primary rounded-xl font-label-md transition-all duration-300 hover:scale-105 hover:bg-primary-container"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setIsOpen(true)}
            className="md:hidden text-primary p-2 focus:outline-none hover:bg-surface-variant/40 rounded-lg transition-colors"
            aria-label="Open Menu"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        id="mobile-menu-backdrop"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-45 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      ></div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu-drawer"
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-surface shadow-2xl transition-transform duration-300 ease-in-out flex flex-col border-l border-outline-variant z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-outline-variant">
          <span className="font-headline-md text-primary font-bold">Menu</span>
          <button
            id="mobile-menu-close"
            onClick={() => setIsOpen(false)}
            className="text-primary p-2 hover:bg-surface-variant/40 rounded-lg transition-colors"
            aria-label="Close Menu"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>
        <div className="flex flex-col gap-6 p-6 overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`mobile-nav-link text-lg text-on-surface-variant hover:text-primary font-medium transition-colors border-b border-outline-variant/30 pb-3 ${
                activeSection === link.id ? "active" : ""
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="mt-4">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block px-6 py-3 bg-primary text-on-primary rounded-xl font-label-md transition-transform hover:scale-[1.02]"
            >
              Connect With Me
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
