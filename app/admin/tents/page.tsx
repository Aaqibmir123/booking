'use client';

import AdminLayout from '@/components/AdminLayout';
import AdminRoomsManager from '@/components/AdminRoomsManager';

export default function AdminTents() {
  return (
    <AdminLayout currentPage="/admin/tents">
      <AdminRoomsManager type="tent" />
    </AdminLayout>
  );
}
