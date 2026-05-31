'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Image as ImageIcon, Sparkles, Tent, Users } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import { useAmenities, useBookings, useGallery, useReviews, useRooms } from '@/lib/useStoredData';

export default function AdminDashboard() {
  const [rooms] = useRooms();
  const [amenities] = useAmenities();
  const [reviews] = useReviews();
  const [galleryImages] = useGallery();
  const [bookings] = useBookings();

  const stats = [
    {
      label: 'Total Rooms',
      value: rooms.filter((room) => room.type === 'room').length,
      icon: Users,
      color: 'from-emerald-600 to-emerald-700',
    },
    {
      label: 'Luxury Tents',
      value: rooms.filter((room) => room.type === 'tent').length,
      icon: Tent,
      color: 'from-teal-600 to-cyan-700',
    },
    {
      label: 'Bookings',
      value: bookings.length,
      icon: Calendar,
      color: 'from-slate-700 to-slate-900',
    },
    {
      label: 'Gallery Images',
      value: galleryImages.length,
      icon: ImageIcon,
      color: 'from-amber-600 to-orange-700',
    },
  ];

  return (
    <AdminLayout currentPage="/admin">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-950">Dashboard</h1>
          <p className="mt-2 text-slate-600">
            Overview of the mock property content and booking activity.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-lg bg-gradient-to-br ${stat.color} p-6 text-white shadow-lg`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <Icon size={28} />
                  <ArrowUpRight size={20} className="opacity-60" />
                </div>
                <p className="mb-1 text-4xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/80">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.5fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg bg-white p-6 shadow-lg"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-950">
                Recent Bookings
              </h2>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
                {bookings.length} Total
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px]">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    {['Guest', 'Phone', 'Stay', 'Room/Tent', 'Status'].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {bookings.slice(0, 5).map((booking) => (
                    <tr key={booking.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4 text-sm font-semibold text-slate-950">
                        {booking.guestName}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-600">
                        {booking.phone}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-600">
                        {booking.checkIn} to {booking.checkOut}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-600">
                        {booking.roomType}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={booking.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-lg bg-white p-6 shadow-lg"
          >
            <h2 className="mb-5 text-2xl font-bold text-slate-950">
              Content Health
            </h2>
            <div className="space-y-4">
              <HealthRow label="Amenities" value={amenities.length} icon={Sparkles} />
              <HealthRow label="Reviews" value={reviews.length} icon={Users} />
              <HealthRow label="Gallery" value={galleryImages.length} icon={ImageIcon} />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3">
              {[
                { title: 'Edit Hotel Info', href: '/admin/hotel' },
                { title: 'Manage Rooms', href: '/admin/rooms' },
                { title: 'Review Bookings', href: '/admin/bookings' },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="rounded-lg border border-slate-200 px-4 py-3 font-semibold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {action.title}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatusBadge({ status }: { status: 'pending' | 'confirmed' | 'completed' }) {
  const styles = {
    pending: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-emerald-100 text-emerald-800',
    completed: 'bg-sky-100 text-sky-800',
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function HealthRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ size?: number }>;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
          <Icon size={18} />
        </div>
        <span className="font-semibold text-slate-700">{label}</span>
      </div>
      <span className="text-xl font-bold text-slate-950">{value}</span>
    </div>
  );
}
