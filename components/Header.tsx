'use client';

import { motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSiteContent } from '@/lib/useStoredData';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [content] = useSiteContent();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled || isOpen
          ? 'bg-white shadow-lg'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:py-4">
        <Link
          href="/"
          className={`min-w-0 truncate text-xl font-bold transition-colors sm:text-2xl ${
            isScrolled || isOpen ? 'text-gray-900' : 'text-white'
          }`}
        >
          {content.hotelName}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`transition-colors font-medium ${
                isScrolled
                  ? 'text-gray-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-300'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons - Desktop */}
        <div className="hidden md:flex gap-3 items-center">
          <a
            href={`tel:${content.phone}`}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            title="Call us"
          >
            <Phone size={18} />
          </a>
          <a
            href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            title="WhatsApp"
          >
            <MessageCircle size={18} />
          </a>
          <Link
            href="#booking"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg transition-colors md:hidden ${
            isScrolled || isOpen ? 'bg-slate-100' : 'bg-white/10 backdrop-blur'
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X
              className="text-gray-900"
              size={24}
            />
          ) : (
            <Menu
              className={isScrolled ? 'text-gray-900' : 'text-white'}
              size={24}
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.nav
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        variants={{
          open: { opacity: 1, height: 'auto' },
          closed: { opacity: 0, height: 0 },
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden bg-white shadow-xl md:hidden"
      >
        <div className="space-y-4 px-4 pb-5 pt-2">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg bg-slate-50 px-3 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 border-t pt-4">
            <a
              href={`tel:${content.phone}`}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-3 text-sm font-bold text-gray-700 transition-colors hover:text-emerald-700"
            >
              <Phone size={18} /> Call
            </a>
            <a
              href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg border border-green-100 bg-green-50 px-3 py-3 text-sm font-bold text-green-700 transition-colors hover:bg-green-100"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <Link
              href="#booking"
              className="col-span-2 rounded-lg bg-emerald-700 px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-emerald-800"
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </Link>
          </div>
        </div>
      </motion.nav>
    </motion.header>
  );
}
