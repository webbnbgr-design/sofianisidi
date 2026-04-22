/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Award, 
  Scale, 
  CheckCircle2, 
  ShieldCheck, 
  Star, 
  ArrowRight,
  Menu,
  X,
  Gavel,
  Briefcase,
  Users
} from "lucide-react";
import { CONTENT } from "./constants";

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    {subtitle && (
      <span className="text-brand-gold font-mono text-xs tracking-[0.3em] uppercase block mb-4">
        {subtitle}
      </span>
    )}
    <h2 className="serif text-4xl md:text-5xl font-light tracking-tight text-white">
      {children}
    </h2>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Αρχική", href: "#" },
    { name: "Υπηρεσίες", href: "#services" },
    { name: "Διακρίσεις", href: "#awards" },
    { name: "Φιλοσοφία", href: "#philosophy" },
    { name: "Επικοινωνία", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "py-4 glass-zinc shadow-2xl" : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center transition-all">
        <div className="flex flex-col">
          <span className="serif text-2xl font-semibold tracking-tighter text-white">
            {CONTENT.office.name}
          </span>
          <span className="text-[10px] tracking-[0.4em] font-mono text-brand-gold uppercase -mt-1 hidden sm:block">
            {CONTENT.office.role}
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-white/70 hover:text-brand-gold text-xs font-medium tracking-widest uppercase transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${CONTENT.office.phone}`}
            className="px-6 py-2 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-zinc-900 transition-all rounded-full text-xs font-bold tracking-widest uppercase"
          >
            {CONTENT.office.phoneDisplay}
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-zinc py-8 px-6 md:hidden flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-white text-lg font-medium tracking-wide"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`tel:${CONTENT.office.phone}`}
              className="w-full text-center py-4 bg-brand-gold text-zinc-900 font-bold rounded-lg"
            >
              {CONTENT.office.phoneDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
          {/* Subtle Background Elements */}
          <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-gold/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 -left-1/4 w-1/2 h-1/2 bg-white/5 blur-[120px] rounded-full" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-4 py-1.5 border border-brand-gold/30 rounded-full text-brand-gold text-[10px] font-mono tracking-[0.3em] uppercase mb-8">
                  {CONTENT.hero.tagline}
                </span>
                <h1 className="serif text-5xl md:text-8xl font-medium text-white leading-[1.1] mb-8 tracking-tighter">
                  {CONTENT.hero.headline}
                </h1>
                <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl">
                  {CONTENT.hero.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a 
                    href={`tel:${CONTENT.office.phone}`}
                    className="group bg-brand-gold text-zinc-900 px-8 py-4 rounded-xl font-bold tracking-widest uppercase flex items-center justify-center gap-3 hover:scale-105 transition-transform"
                  >
                    {CONTENT.contact.action}
                    <Phone size={18} className="group-hover:rotate-12 transition-transform" />
                  </a>
                  <a 
                    href="#services"
                    className="bg-white/5 border border-white/10 hover:border-white/30 text-white px-8 py-4 rounded-xl font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all"
                  >
                    Υπηρεσίες
                    <ArrowRight size={18} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Vertical Decoration */}
          <div className="absolute right-12 bottom-12 hidden lg:flex flex-col items-center gap-8">
            <span className="[writing-mode:vertical-rl] text-white/20 text-[10px] tracking-[0.5em] uppercase font-mono">
              STABLISHED 2025
            </span>
            <div className="w-px h-24 bg-brand-gold/30" />
          </div>
        </section>

        {/* Awards Section */}
        <section id="awards" className="py-24 md:py-32 bg-brand-zinc-900/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group lg:p-12 p-6"
              >
                <div className="absolute inset-0 bg-brand-gold/10 blur-[80px] rounded-full group-hover:bg-brand-gold/20 transition-all duration-700" />
                <div className="relative glass-zinc p-12 md:p-20 rounded-3xl border-brand-gold/30 award-glow flex flex-col items-center text-center">
                  <Award size={80} className="text-brand-gold mb-8 stroke-[1.5px]" />
                  <span className="text-brand-gold font-mono text-sm tracking-[0.5em] uppercase mb-4">
                    WINNER
                  </span>
                  <h3 className="serif text-4xl md:text-5xl font-medium text-white mb-6">
                    {CONTENT.award.title}
                  </h3>
                  <div className="flex gap-1 mb-8">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={20} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
              
              <div>
                <SectionTitle subtitle="Αναγνώριση">Αριστεία στην Πράξη</SectionTitle>
                <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                  {CONTENT.award.description}
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="border-l-2 border-brand-gold/30 pl-6">
                    <span className="block text-3xl font-light text-white mb-1">5.0</span>
                    <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Rating</span>
                  </div>
                  <div className="border-l-2 border-brand-gold/30 pl-6">
                    <span className="block text-3xl font-light text-white mb-1">11</span>
                    <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section id="services" className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24">
              <SectionTitle subtitle="Υπηρεσίες">Τομείς Δραστηριότητας</SectionTitle>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {CONTENT.expertise.map((item, idx) => {
                const icons = [Scale, Briefcase, Gavel, Users];
                const Icon = icons[idx] || Scale;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group glass-zinc p-10 rounded-2xl border-white/5 hover:border-brand-gold/50 transition-all cursor-default"
                  >
                    <Icon className="text-brand-gold mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                    <h3 className="serif text-xl font-medium text-white mb-4">{item.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section id="philosophy" className="py-24 md:py-32 bg-brand-zinc-900/20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-20">
            <div className="md:w-1/2">
              <SectionTitle subtitle="Αξίες">Η Φιλοσοφία μας</SectionTitle>
              <p className="text-zinc-400 text-lg leading-relaxed mb-12">
                {CONTENT.philosophy.text}
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {CONTENT.philosophy.points.map((point) => (
                  <div key={point} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-zinc-900 transition-all">
                      <CheckCircle2 size={18} />
                    </div>
                    <span className="text-white/80 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 relative bg-brand-zinc-800 rounded-3xl p-12 overflow-hidden flex items-center justify-center min-h-[400px]">
              {/* Abstract decorative element representing justice/integrity */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none scale-150 rotate-12">
                <ShieldCheck size={400} />
              </div>
              <div className="relative text-center">
                <div className="w-20 h-1 bg-brand-gold mx-auto mb-8" />
                <h4 className="serif text-3xl font-light text-white mb-4 italic">
                  "Η εμπιστοσύνη είναι το θεμέλιο της δικαιοσύνης."
                </h4>
                <div className="w-20 h-1 bg-brand-gold/30 mx-auto mt-8" />
              </div>
            </div>
          </div>
        </section>

        {/* Integration - Review Highlight */}
        <section className="py-24 bg-brand-charcoal">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1 bg-brand-gold/10 text-brand-gold rounded-full text-xs font-mono tracking-widest uppercase">
              <Star size={14} className="fill-brand-gold" />
              TRUSTED SERVICE
            </div>
            <h2 className="serif text-4xl md:text-6xl font-light text-white mb-8">
              {CONTENT.reviews.count} με <span className="gold-gradient-text font-medium">{CONTENT.reviews.score} Αστέρια</span>
            </h2>
            <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
              {CONTENT.reviews.description}
            </p>
            <div className="h-px w-full max-w-sm mx-auto bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-48 bg-brand-zinc-900/40 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass-zinc rounded-[40px] p-12 md:p-24 overflow-hidden relative">
              {/* Background gradient */}
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-gold/5 to-transparent pointer-events-none" />
              
              <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                <div>
                  <SectionTitle subtitle="Επικοινωνία">{CONTENT.contact.title}</SectionTitle>
                  <p className="text-zinc-400 text-lg mb-12">
                    {CONTENT.contact.description}
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <span className="block text-white font-medium text-lg leading-tight mb-2">Διεύθυνση</span>
                        <address className="not-italic text-zinc-500">
                          {CONTENT.office.fullAddress}
                        </address>
                      </div>
                    </div>
                    
                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                        <Phone size={24} />
                      </div>
                      <div>
                        <span className="block text-white font-medium text-lg leading-tight mb-2">Τηλέφωνο Επικοινωνίας</span>
                        <a href={`tel:${CONTENT.office.phone}`} className="text-3xl lg:text-4xl text-brand-gold hover:text-white transition-colors serif tracking-tighter">
                          {CONTENT.office.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:pl-20">
                  <div className="aspect-square bg-brand-zinc-800 rounded-3xl flex flex-col items-center justify-center p-12 text-center border border-white/5">
                    <Scale size={60} className="text-zinc-600 mb-8" />
                    <h3 className="serif text-2xl text-white mb-6">Προγραμματίστε τη Συνάντησή σας</h3>
                    <p className="text-zinc-500 mb-8 text-sm">
                      Για την καλύτερη εξυπηρέτησή σας, παρακαλούμε για την τηλεφωνική επικοινωνία πριν την επίσκεψή σας στο γραφείο μας.
                    </p>
                    <a 
                      href={`tel:${CONTENT.office.phone}`}
                      className="w-full bg-white text-zinc-900 py-4 rounded-xl font-bold tracking-widest uppercase hover:bg-brand-gold transition-colors"
                    >
                      ΚΛΗΣΗ ΤΩΡΑ
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="serif text-xl font-semibold text-white">{CONTENT.office.name}</span>
            <span className="text-[10px] tracking-widest font-mono text-zinc-600 uppercase">QUALITY LEGAL SERVICES</span>
          </div>
          <div className="text-zinc-600 text-[10px] tracking-widest font-mono uppercase text-center md:text-right">
            © {new Date().getFullYear()} SOFIA L. NISIDI LAW OFFICE. ALL RIGHTS RESERVED.
            <br />
            ΠΑΤΡΑ, ΦΙΛΟΠΟΙΜΕΝΟΣ 34
          </div>
        </div>
      </footer>
    </div>
  );
}
