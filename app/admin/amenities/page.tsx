'use client';

import { useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import {
  AdminPageHeader,
  AdminSelectField,
  AdminTextArea,
  AdminTextField,
} from '@/components/AdminFields';
import { type Amenity } from '@/lib/mockData';
import { useAmenities } from '@/lib/useStoredData';

const iconOptions = ['Wifi', 'Droplets', 'Car', 'Mountain', 'Bell', 'Users', 'Activity', 'Flame'];

const emptyAmenity: Amenity = {
  id: '',
  name: '',
  icon: 'Wifi',
  description: '',
};

export default function AdminAmenities() {
  const [amenities, setAmenities] = useAmenities();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Amenity>(emptyAmenity);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setEditingId(null);
    setFormData(emptyAmenity);
    setShowForm(true);
  };

  const openEdit = (amenity: Amenity) => {
    setEditingId(amenity.id);
    setFormData(amenity);
    setShowForm(true);
  };

  const saveAmenity = () => {
    const nextAmenity = { ...formData, id: editingId ?? Date.now().toString() };
    setAmenities(
      editingId
        ? amenities.map((amenity) =>
            amenity.id === editingId ? nextAmenity : amenity
          )
        : [nextAmenity, ...amenities]
    );
    setShowForm(false);
  };

  return (
    <AdminLayout currentPage="/admin/amenities">
      <div className="mx-auto max-w-6xl">
        <AdminPageHeader
          title="Amenities"
          description="Manage the amenities shown on the homepage."
          action={
            <button
              onClick={openAdd}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              <Plus size={20} /> Add Amenity
            </button>
          }
        />

        {showForm && (
          <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-slate-950">
              {editingId ? 'Edit Amenity' : 'Add Amenity'}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <AdminTextField
                label="Name"
                value={formData.name}
                onChange={(name) => setFormData({ ...formData, name })}
              />
              <AdminSelectField
                label="Icon"
                value={formData.icon}
                onChange={(icon) => setFormData({ ...formData, icon })}
              >
                {iconOptions.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </AdminSelectField>
            </div>
            <div className="mt-5">
              <AdminTextArea
                label="Description"
                value={formData.description}
                onChange={(description) =>
                  setFormData({ ...formData, description })
                }
              />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={saveAmenity}
                className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                Save Amenity
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg bg-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-300"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {amenities.map((amenity) => (
            <div
              key={amenity.id}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    {amenity.icon}
                  </p>
                  <h3 className="text-lg font-bold text-slate-950">
                    {amenity.name}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-600">{amenity.description}</p>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => openEdit(amenity)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  <Edit2 size={15} /> Edit
                </button>
                <button
                  onClick={() =>
                    setAmenities(amenities.filter((item) => item.id !== amenity.id))
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
