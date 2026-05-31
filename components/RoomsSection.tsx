'use client';

import { useState } from 'react';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import RoomCard from './RoomCard';
import { useRooms } from '@/lib/useStoredData';

export default function RoomsSection() {
  const [filter, setFilter] = useState<'all' | 'room' | 'tent'>('all');
  const [rooms] = useRooms();

  const filteredRooms =
    filter === 'all'
      ? rooms
      : rooms.filter((room) => room.type === filter);

  return (
    <SectionContainer id="rooms" className="bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Accommodations"
          subtitle="Choose from premium rooms and luxury tent stays"
        />

        {/* Filter Buttons */}
        <div className="flex gap-4 justify-center mb-12">
          {[
            { label: 'All', value: 'all' },
            { label: 'Rooms', value: 'room' },
            { label: 'Tents', value: 'tent' },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() =>
                setFilter(btn.value as 'all' | 'room' | 'tent')
              }
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === btn.value
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room, idx) => (
            <RoomCard key={room.id} room={room} index={idx} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
