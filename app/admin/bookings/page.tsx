'use client';

import AdminLayout from '@/components/AdminLayout';
import { useBookings } from '@/lib/useStoredData';

export default function AdminBookings() {
  const [bookings, setBookings] = useBookings();

  const updateStatus = (
    id: string,
    status: 'pending' | 'confirmed' | 'completed'
  ) => {
    const updated = bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking
    );
    setBookings(updated);
  };

  return (
    <AdminLayout currentPage="/admin/bookings">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-950">Manage Bookings</h1>
          <p className="mt-2 text-slate-600">
            View and update mock booking requests from the public form.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg bg-white shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  {[
                    'Guest',
                    'Phone',
                    'Dates',
                    'Guests',
                    'Room/Tent',
                    'Requests',
                    'Status',
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm font-semibold text-slate-950">
                      {booking.guestName}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {booking.phone}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {booking.checkIn} to {booking.checkOut}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {booking.guests}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {booking.roomType}
                    </td>
                    <td className="max-w-xs px-5 py-4 text-sm text-slate-600">
                      {booking.specialRequests || 'None'}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={booking.status}
                        onChange={(event) =>
                          updateStatus(
                            booking.id,
                            event.target.value as
                              | 'pending'
                              | 'confirmed'
                              | 'completed'
                          )
                        }
                        className="rounded-full border-0 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
