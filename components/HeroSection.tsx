'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { useRooms, useSiteContent } from '@/lib/useStoredData';

export default function HeroSection() {
  const [content] = useSiteContent();
  const [rooms] = useRooms();
  const roomCount = rooms.filter((room) => room.type === 'room').length;
  const tentCount = rooms.filter((room) => room.type === 'tent').length;

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.16, delayChildren: 0.25 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[620px] w-full items-center justify-center overflow-hidden bg-slate-950 pt-16 sm:min-h-[720px] lg:h-screen"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&h=1200&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.74,
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/65 via-black/35 to-black/75" />
      <div className="absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-t from-white to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl px-4 text-center"
      >
        <motion.div variants={item} className="mb-4">
          <div className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50 backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
            Guest House & Camping
          </div>
        </motion.div>

        <motion.h1
          variants={item}
          className="mb-4 text-4xl font-bold leading-tight text-white sm:text-6xl md:text-7xl"
        >
          {content.heroTitle}
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mb-6 max-w-xl text-base font-medium leading-7 text-slate-100 sm:text-xl md:text-2xl"
        >
          Premium rooms and tents in Kupwara.
        </motion.p>

        <motion.div
          variants={item}
          className="mb-7 hidden grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center"
        >
          {[
            { label: 'Premium Rooms', value: String(roomCount) },
            { label: 'Luxury Tents', value: String(tentCount) },
            { label: 'Location', value: 'Kupwara' },
            { label: 'Guest Rated', value: '4.8/5' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md"
            >
              <p className="text-sm font-semibold text-white">{badge.label}</p>
              <p className="text-xs text-slate-300">{badge.value}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={item}
          className="mx-auto flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
        >
          <Link
            href="#booking"
            className="rounded-lg bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-700 sm:px-8 sm:py-4 sm:text-lg"
          >
            Book Now
          </Link>
          <a
            href={`tel:${content.phone}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20 sm:px-8 sm:py-4 sm:text-lg"
          >
            <Phone size={20} /> Call
          </a>
          <a
            href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-700 sm:px-8 sm:py-4 sm:text-lg"
          >
            <MessageCircle size={20} /> WhatsApp
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white p-2">
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
