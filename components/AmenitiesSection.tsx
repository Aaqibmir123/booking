'use client';

import { motion } from 'framer-motion';
import SectionContainer from './SectionContainer';
import { useAmenities } from '@/lib/useStoredData';
import {
  Wifi,
  Droplets,
  Car,
  Mountain,
  Bell,
  Users,
  Zap,
  Flame,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Wifi,
  Droplets,
  Car,
  Mountain,
  Bell,
  Users,
  Activity: Zap,
  Flame,
};

export default function AmenitiesSection() {
  const [amenities] = useAmenities();
  return (
    <SectionContainer id="amenities" className="bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Premium Amenities
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Every facility designed for your comfort and convenience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, idx) => {
            const Icon = iconMap[amenity.icon] || Wifi;

            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 transition-all text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-600 rounded-lg">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {amenity.name}
                </h3>
                <p className="text-gray-300 text-sm">{amenity.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
