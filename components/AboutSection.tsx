'use client';

import { motion } from 'framer-motion';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { useSiteContent } from '@/lib/useStoredData';

export default function AboutSection() {
  const [content] = useSiteContent();
  const features = [
    {
      title: 'Comfort & Luxury',
      description: 'Premium rooms and luxury tent stays with modern amenities',
    },
    {
      title: 'Pristine Cleanliness',
      description: 'Immaculate rooms maintained to the highest standards',
    },
    {
      title: 'Local Hospitality',
      description: 'Warm, personalized service reflecting authentic Kupwara culture',
    },
    {
      title: 'Mountain Views',
      description: 'Stunning vistas of the Kupwara valley from every location',
    },
  ];

  return (
    <SectionContainer id="about" className="bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Why Choose Kupwara Stay?"
          subtitle="Experience the perfect blend of comfort, nature, and hospitality"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {content.aboutTitle}
            </h3>
            <p className="text-gray-600 text-lg mb-4">
              {content.aboutBody}
            </p>
            <p className="text-gray-600 text-lg">
              {content.aboutSecondary}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  );
}
