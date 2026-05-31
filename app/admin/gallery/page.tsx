'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import {
  AdminPageHeader,
  AdminSelectField,
  AdminTextField,
} from '@/components/AdminFields';
import { type GalleryImage } from '@/lib/mockData';
import { useGallery } from '@/lib/useStoredData';

const emptyImage: GalleryImage = {
  id: '',
  src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&h=900&fit=crop',
  alt: '',
  category: 'landscape',
};

export default function AdminGallery() {
  const [images, setImages] = useGallery();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<GalleryImage>(emptyImage);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setEditingId(null);
    setFormData(emptyImage);
    setShowForm(true);
  };

  const openEdit = (image: GalleryImage) => {
    setEditingId(image.id);
    setFormData(image);
    setShowForm(true);
  };

  const saveImage = () => {
    const nextImage = { ...formData, id: editingId ?? Date.now().toString() };
    setImages(
      editingId
        ? images.map((image) => (image.id === editingId ? nextImage : image))
        : [nextImage, ...images]
    );
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <AdminLayout currentPage="/admin/gallery">
      <div className="mx-auto max-w-6xl">
        <AdminPageHeader
          title="Gallery"
          description="Manage the public gallery images and categories."
          action={
            <button
              onClick={openAdd}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              <Plus size={20} /> Add Image
            </button>
          }
        />

        {showForm && (
          <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-slate-950">
              {editingId ? 'Edit Image' : 'Add Image'}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <AdminTextField
                label="Image URL"
                value={formData.src}
                onChange={(src) => setFormData({ ...formData, src })}
              />
              <AdminTextField
                label="Alt Text"
                value={formData.alt}
                onChange={(alt) => setFormData({ ...formData, alt })}
              />
              <AdminSelectField
                label="Category"
                value={formData.category}
                onChange={(category) =>
                  setFormData({
                    ...formData,
                    category: category as GalleryImage['category'],
                  })
                }
              >
                <option value="room">Room</option>
                <option value="tent">Tent</option>
                <option value="amenities">Amenities</option>
                <option value="landscape">Landscape</option>
              </AdminSelectField>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={saveImage}
                className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                Save Image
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
            >
              <div className="relative h-48">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-semibold text-slate-950">{image.alt}</p>
                <p className="mt-1 text-sm capitalize text-slate-500">
                  {image.category}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => openEdit(image)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    <Edit2 size={15} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(image.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
