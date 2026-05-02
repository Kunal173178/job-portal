'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold no-underline">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-black">
            H
          </div>
          <span className="gradient-text">HireFlow</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/jobs" className="btn-ghost">Find Jobs</Link>
          <Link href="/companies" className="btn-ghost">Companies</Link>
          <Link href="/about" className="btn-ghost">About</Link>
          <Link href="/contact" className="btn-ghost">Contact</Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="btn-ghost">
            Sign In
          </Link>
          <Link href="/register" className="btn-primary">
            <span>Get Started</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass mt-2 mx-4 rounded-xl p-4 animate-fade-in">
          <div className="flex flex-col gap-1">
            <Link href="/jobs" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>Find Jobs</Link>
            <Link href="/companies" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>Companies</Link>
            <Link href="/about" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/contact" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>Contact</Link>
            <div className="divider !my-3" />
            <Link href="/login" className="btn-ghost w-full" onClick={() => setMenuOpen(false)}>Sign In</Link>
            <Link href="/register" className="btn-primary w-full justify-center" onClick={() => setMenuOpen(false)}>
              <span>Get Started</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
