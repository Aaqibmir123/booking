'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { useReviews } from '@/lib/useStoredData';

export default function ReviewsSection() {
  const [reviews] = useReviews();

  return (
    <SectionContainer id="reviews" className="bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Guest Reviews"
          subtitle="See what our guests have to say about their experience"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-lg border border-emerald-100 bg-gradient-to-br from-emerald-50 to-slate-50 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="mb-6 text-gray-700 italic">{review.text}</p>

              <div className="flex items-center gap-3">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          {[
            { number: '500+', label: 'Happy Guests' },
            { number: '4.8/5', label: 'Average Rating' },
            { number: '100%', label: 'Would Recommend' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <p className="mb-2 text-4xl font-bold text-emerald-700">
                {stat.number}
              </p>
              <p className="font-semibold text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
