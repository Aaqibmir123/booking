'use client';

import { motion } from 'framer-motion';
import { Users, DoorOpen } from 'lucide-react';
import Image from 'next/image';
import { Room } from '@/lib/mockData';
import Link from 'next/link';

interface RoomCardProps {
  room: Room;
  index: number;
}

export default function RoomCard({ room, index }: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group h-full"
    >
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200">
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {room.featured && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
              Featured
            </div>
          )}
          <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold rounded-full text-gray-900 capitalize">
            {room.type === 'tent' ? 'Luxury Tent' : 'Room'}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
          <p className="text-gray-600 text-sm mb-4 flex-grow">
            {room.description}
          </p>

          {/* Details */}
          <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 flex items-center gap-1">
                <Users size={16} /> Capacity
              </span>
              <span className="font-semibold text-gray-900">
                {room.capacity} Guest{room.capacity > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 flex items-center gap-1">
                <DoorOpen size={16} /> Bedding
              </span>
              <span className="font-semibold text-gray-900">{room.bedding}</span>
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Amenities</p>
            <div className="flex flex-wrap gap-1">
              {room.amenities.slice(0, 3).map((amenity, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                >
                  {amenity}
                </span>
              ))}
              {room.amenities.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                  +{room.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
            <div>
              <p className="text-xs text-gray-500">Starting from</p>
              <p className="text-2xl font-bold text-gray-900">₹{room.price}</p>
              <p className="text-xs text-gray-500">per night</p>
            </div>
            <Link
              href="#booking"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
