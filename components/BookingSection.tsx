'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { useBookings, useRooms } from '@/lib/useStoredData';

export default function BookingSection() {
  const [rooms] = useRooms();
  const [bookings, setBookings] = useBookings();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedRoom = rooms.find((room) => room.id === formData.roomType);
    const nextBooking = {
      id: `BK-${Date.now()}`,
      guestName: formData.name,
      phone: formData.phone,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: Number(formData.guests),
      roomType: selectedRoom?.name ?? 'Custom stay',
      specialRequests: formData.notes,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };

    setBookings([nextBooking, ...bookings]);
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: '1',
        roomType: '',
        notes: '',
      });
    }, 3000);
  };

  return (
    <SectionContainer id="booking" className="bg-gradient-to-br from-emerald-50 to-white">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="Book Your Stay"
          subtitle="Fill in the details below to reserve your perfect getaway"
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg border-2 border-emerald-500 bg-emerald-100 p-8 text-center"
          >
            <div className="mb-4 text-4xl text-emerald-700">✓</div>
            <h3 className="mb-2 text-2xl font-bold text-emerald-950">
              Booking Request Submitted!
            </h3>
            <p className="text-emerald-900">
              Thank you. We received your mock booking request and added it to
              the admin panel. Our team would contact you at {formData.phone}.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-lg bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field label="Full Name *">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="Your name"
                />
              </Field>

              <Field label="Phone Number *">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="+91 9596523404"
                />
              </Field>

              <Field label="Check-in Date *">
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </Field>

              <Field label="Check-out Date *">
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </Field>

              <Field label="Number of Guests *">
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Room/Tent Type *">
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="">Select a room type</option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} - Rs {room.price}/night
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Special Requests">
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="Any special requests, dietary requirements, or preferences..."
              />
            </Field>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-6 w-full rounded-lg bg-emerald-700 py-4 text-lg font-bold text-white transition-colors hover:bg-emerald-800"
            >
              Submit Booking Request
            </motion.button>

            <p className="mt-4 text-center text-sm text-gray-500">
              Mock submission only. No backend or real booking API is used.
            </p>
          </motion.form>
        )}
      </div>
    </SectionContainer>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </span>
      {children}
    </label>
  );
}
