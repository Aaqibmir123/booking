'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { type Room } from '@/lib/mockData';
import { useRooms } from '@/lib/useStoredData';
import {
  AdminPageHeader,
  AdminSelectField,
  AdminTextArea,
  AdminTextField,
} from './AdminFields';

const emptyRoom: Room = {
  id: '',
  name: '',
  type: 'room',
  price: 2500,
  capacity: 2,
  bedding: '',
  amenities: [],
  image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&h=650&fit=crop',
  featured: false,
  description: '',
};

export default function AdminRoomsManager({
  type,
}: {
  type: 'room' | 'tent';
}) {
  const [rooms, setRooms] = useRooms();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Room>({ ...emptyRoom, type });
  const [amenitiesText, setAmenitiesText] = useState('');

  const filteredRooms = useMemo(
    () => rooms.filter((room) => room.type === type),
    [rooms, type]
  );

  const title = type === 'room' ? 'Manage Rooms' : 'Manage Tents';
  const noun = type === 'room' ? 'Room' : 'Tent';

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      ...emptyRoom,
      type,
      image:
        type === 'tent'
          ? 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&h=650&fit=crop'
          : emptyRoom.image,
    });
    setAmenitiesText('');
    setShowForm(true);
  };

  const handleEdit = (room: Room) => {
    setEditingId(room.id);
    setFormData(room);
    setAmenitiesText(room.amenities.join(', '));
    setShowForm(true);
  };

  const handleSave = () => {
    const nextRoom = {
      ...formData,
      id: editingId ?? Date.now().toString(),
      type,
      amenities: amenitiesText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    };

    setRooms(
      editingId
        ? rooms.map((room) => (room.id === editingId ? nextRoom : room))
        : [nextRoom, ...rooms]
    );
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setRooms(rooms.filter((room) => room.id !== id));
  };

  return (
    <div className="mx-auto max-w-6xl">
      <AdminPageHeader
        title={title}
        description={`Create, edit, and remove ${type === 'room' ? 'guest rooms' : 'camping tents'} with mock local data.`}
        action={
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            <Plus size={20} /> Add {noun}
          </button>
        }
      />

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-lg"
        >
          <h2 className="mb-6 text-xl font-bold text-slate-950">
            {editingId ? `Edit ${noun}` : `Add New ${noun}`}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <AdminTextField
              label={`${noun} Name`}
              value={formData.name}
              onChange={(name) => setFormData({ ...formData, name })}
            />
            <AdminTextField
              label="Price per Night"
              type="number"
              value={formData.price}
              onChange={(price) =>
                setFormData({ ...formData, price: Number(price) })
              }
            />
            <AdminTextField
              label="Capacity"
              type="number"
              value={formData.capacity}
              onChange={(capacity) =>
                setFormData({ ...formData, capacity: Number(capacity) })
              }
            />
            <AdminTextField
              label="Bedding"
              value={formData.bedding}
              onChange={(bedding) => setFormData({ ...formData, bedding })}
            />
            <AdminTextField
              label="Image URL"
              value={formData.image}
              onChange={(image) => setFormData({ ...formData, image })}
            />
            <AdminSelectField
              label="Featured"
              value={formData.featured ? 'yes' : 'no'}
              onChange={(value) =>
                setFormData({ ...formData, featured: value === 'yes' })
              }
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </AdminSelectField>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5">
            <AdminTextArea
              label="Description"
              value={formData.description}
              onChange={(description) =>
                setFormData({ ...formData, description })
              }
              rows={3}
            />
            <AdminTextField
              label="Amenities (comma separated)"
              value={amenitiesText}
              onChange={setAmenitiesText}
              placeholder="WiFi, Hot Water, Heater"
            />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleSave}
              className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              Save {noun}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-lg bg-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-300"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredRooms.map((room) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
          >
            <div className="relative h-44">
              <Image src={room.image} alt={room.name} fill className="object-cover" />
              {room.featured && (
                <span className="absolute right-3 top-3 rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold text-white">
                  Featured
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-950">{room.name}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {room.description}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
                <p>
                  <strong>Rs {room.price}</strong>
                  <br />
                  per night
                </p>
                <p>
                  <strong>{room.capacity}</strong>
                  <br />
                  guests
                </p>
              </div>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => handleEdit(room)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(room.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-50 px-4 py-2 font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
