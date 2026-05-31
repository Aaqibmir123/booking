'use client';

import AdminLayout from '@/components/AdminLayout';
import AdminRoomsManager from '@/components/AdminRoomsManager';

export default function AdminRooms() {
  return (
    <AdminLayout currentPage="/admin/rooms">
      <AdminRoomsManager type="room" />
    </AdminLayout>
  );
}
