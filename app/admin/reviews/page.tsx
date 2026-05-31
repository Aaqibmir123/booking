'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Edit2, Plus, Star, Trash2 } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import {
  AdminPageHeader,
  AdminTextArea,
  AdminTextField,
} from '@/components/AdminFields';
import { type Review } from '@/lib/mockData';
import { useReviews } from '@/lib/useStoredData';

const emptyReview: Review = {
  id: '',
  name: '',
  rating: 5,
  text: '',
  date: 'Just now',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop',
};

export default function AdminReviews() {
  const [reviews, setReviews] = useReviews();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Review>(emptyReview);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setEditingId(null);
    setFormData(emptyReview);
    setShowForm(true);
  };

  const openEdit = (review: Review) => {
    setEditingId(review.id);
    setFormData(review);
    setShowForm(true);
  };

  const saveReview = () => {
    const nextReview = { ...formData, id: editingId ?? Date.now().toString() };
    setReviews(
      editingId
        ? reviews.map((review) =>
            review.id === editingId ? nextReview : review
          )
        : [nextReview, ...reviews]
    );
    setShowForm(false);
  };

  return (
    <AdminLayout currentPage="/admin/reviews">
      <div className="mx-auto max-w-6xl">
        <AdminPageHeader
          title="Reviews"
          description="Create, edit, and remove homepage testimonials."
          action={
            <button
              onClick={openAdd}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              <Plus size={20} /> Add Review
            </button>
          }
        />

        {showForm && (
          <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-slate-950">
              {editingId ? 'Edit Review' : 'Add Review'}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <AdminTextField
                label="Guest Name"
                value={formData.name}
                onChange={(name) => setFormData({ ...formData, name })}
              />
              <AdminTextField
                label="Rating"
                type="number"
                value={formData.rating}
                onChange={(rating) =>
                  setFormData({
                    ...formData,
                    rating: Math.min(5, Math.max(1, Number(rating))),
                  })
                }
              />
              <AdminTextField
                label="Date Label"
                value={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
              />
              <AdminTextField
                label="Avatar URL"
                value={formData.image}
                onChange={(image) => setFormData({ ...formData, image })}
              />
            </div>
            <div className="mt-5">
              <AdminTextArea
                label="Review Text"
                value={formData.text}
                onChange={(text) => setFormData({ ...formData, text })}
              />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={saveReview}
                className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                Save Review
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
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg"
            >
              <div className="mb-4 flex items-center gap-3">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={44}
                  height={44}
                  className="rounded-full"
                />
                <div>
                  <h3 className="font-bold text-slate-950">{review.name}</h3>
                  <p className="text-sm text-slate-500">{review.date}</p>
                </div>
              </div>
              <div className="mb-3 flex gap-1 text-amber-400">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-slate-600">{review.text}</p>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => openEdit(review)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  <Edit2 size={15} /> Edit
                </button>
                <button
                  onClick={() =>
                    setReviews(reviews.filter((item) => item.id !== review.id))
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
