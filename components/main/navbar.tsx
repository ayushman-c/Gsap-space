'use client';
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { LINKS, NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? (savedTheme as "dark" | "light")
        : systemPrefersLight
          ? "light"
          : "dark";

    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem("theme", nextTheme);
  };

  return (
    <div className="w-full h-[72px] fixed top-0 shadow-lg shadow-[#2A0E61]/40 bg-[#09071f59] backdrop-blur-xl z-50 px-4 md:px-10 border-b border-white/10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link
          href="#about-me"
          className="flex items-center group"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={70}
            height={70}
            draggable={false}
            className="cursor-pointer transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden md:flex ml-[10px] text-gray-200 font-semibold tracking-wide">
            Ayushman
          </div>
        </Link>

        {/* Web Navbar */}
        <div className="hidden md:flex w-[540px] h-full flex-row items-center justify-between md:mr-12">
          <div className="premium-glass flex items-center justify-between w-full h-auto mr-[15px] px-[24px] py-[10px] rounded-full text-gray-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer text-sm tracking-wide hover:text-[#c7b6ff] hover:drop-shadow-[0_0_6px_rgba(164,143,255,0.7)] transition"
              >
                {link.title}
              </Link>
            ))}

          </div>
        </div>

        {/* Social Icons + Theme (Web) */}
        <div className="hidden md:flex flex-row gap-3 items-center">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(164,143,255,0.35)] hover:-translate-y-0.5"
            aria-label="Toggle theme"
          >
            {mounted && theme === "light" ? (
              <MoonIcon className="h-5 w-5 text-white" />
            ) : (
              <SunIcon className="h-5 w-5 text-white" />
            )}
          </button>
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
              className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(164,143,255,0.35)] hover:-translate-y-0.5"
            >
              <Icon className="h-5 w-5 text-white" />
            </Link>
          ))}
        </div>

        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {mounted && theme === "light" ? (
              <MoonIcon className="h-5 w-5 text-white" />
            ) : (
              <SunIcon className="h-5 w-5 text-white" />
            )}
          </button>
          {/* Hamburger Menu */}
          <button
            className="text-white focus:outline-none text-4xl hover:text-[#c7b6ff]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-[#08061bdd] backdrop-blur-xl border-b border-white/10 p-5 flex flex-col items-center text-gray-300 md:hidden fade-up">
          {/* Links */}
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[#c7b6ff] transition text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Link
              href={LINKS.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer hover:text-[#c7b6ff] transition text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Source Code
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
              >
                <Icon className="h-8 w-8 text-white hover:scale-110 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};