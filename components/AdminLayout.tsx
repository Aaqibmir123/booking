'use client';

import { useEffect, useState } from 'react';
import {
  BedDouble,
  CalendarDays,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Sparkles,
  Tent,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage: string;
}

const menuItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Hotel Info', href: '/admin/hotel', icon: Home },
  { label: 'Rooms', href: '/admin/rooms', icon: BedDouble },
  { label: 'Tents', href: '/admin/tents', icon: Tent },
  { label: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
  { label: 'Amenities', href: '/admin/amenities', icon: Sparkles },
  { label: 'Reviews', href: '/admin/reviews', icon: MessageSquareText },
  { label: 'Bookings', href: '/admin/bookings', icon: CalendarDays },
];

export default function AdminLayout({ children, currentPage }: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setIsSidebarOpen(!mobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="flex h-screen bg-slate-100 text-slate-950">
      <motion.aside
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.25 }}
        className="fixed z-40 h-full w-64 overflow-y-auto bg-slate-950 text-white md:relative md:z-0"
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold">Kupwara Admin</h1>
          <p className="text-sm text-slate-400">Mock management panel</p>
        </div>

        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => isMobile && setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                  isActive
                    ? 'border-l-4 border-emerald-300 bg-emerald-700 text-white'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Icon size={19} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-800 p-6">
          <Link
            href="/"
            className="flex items-center gap-3 text-slate-300 transition-colors hover:text-white"
          >
            <LogOut size={18} />
            <span>Exit to Website</span>
          </Link>
        </div>
      </motion.aside>

      {isSidebarOpen && isMobile && (
        <button
          aria-label="Close admin navigation"
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 transition-colors hover:bg-slate-100 md:hidden"
            aria-label="Toggle admin navigation"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden md:block">
            <h2 className="text-xl font-bold">Admin Panel</h2>
            <p className="text-sm text-slate-500">Local mock data only</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 font-bold text-white">
            A
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
