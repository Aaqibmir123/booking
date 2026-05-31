'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { type GalleryImage } from '@/lib/mockData';
import { useGallery } from '@/lib/useStoredData';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function GallerySection() {
  const [galleryImages] = useGallery();
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <SectionContainer id="gallery" className="bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Gallery"
          subtitle="Experience the beauty of Kupwara Stay through our collection"
        />

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className={`relative cursor-pointer overflow-hidden rounded-lg h-64 ${
                idx % 4 === 0 ? 'md:col-span-1 lg:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(image)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:brightness-110 transition-all"
              />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="text-white text-center"
                >
                  <p className="font-semibold text-lg capitalize">
                    {image.category}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full h-96 rounded-xl overflow-hidden"
              >
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors backdrop-blur"
                >
                  <X className="text-white" size={24} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionContainer>
  );
}
