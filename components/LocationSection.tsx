'use client';

import { motion } from 'framer-motion';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import { useSiteContent } from '@/lib/useStoredData';

export default function LocationSection() {
  const [contactInfo] = useSiteContent();
  return (
    <SectionContainer id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Visit Us in Kupwara"
          subtitle="Easy to reach from major cities in Kashmir"
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden shadow-lg h-96"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3292.0523584166903!2d76.08!3d34.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d7a8e3f8f8f8f%3A0x0!2sKupwara%2C%20Jammu%20and%20Kashmir!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Get in Touch
              </h3>
              <p className="text-gray-300 text-lg mb-8">
                We are located in the heart of Kupwara valley, easily accessible
                from Srinagar and other major cities. For directions and
                assistance, feel free to contact us.
              </p>
            </div>

            {/* Contact Details */}
            {[
              {
                icon: Phone,
                title: 'Phone',
                value: contactInfo.phone,
                href: `tel:${contactInfo.phone}`,
              },
              {
                icon: Mail,
                title: 'Email',
                value: contactInfo.email,
                href: `mailto:${contactInfo.email}`,
              },
              {
                icon: MapPin,
                title: 'Address',
                value: contactInfo.address,
                href: '#',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex gap-4"
                >
                  <div className="p-3 bg-blue-600 rounded-lg h-fit">
                    <Icon className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{item.title}</p>
                    <Link
                      href={item.href}
                      className="text-white font-semibold hover:text-blue-400 transition-colors"
                    >
                      {item.value}
                    </Link>
                  </div>
                </motion.div>
              );
            })}

            {/* WhatsApp CTA */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Chat on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  );
}
