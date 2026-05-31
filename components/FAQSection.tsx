'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionContainer from './SectionContainer';
import SectionHeading from './SectionHeading';
import { faqs } from '@/lib/mockData';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <SectionContainer id="faq" className="bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about your stay"
        />

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <button
                onClick={() =>
                  setExpanded(expanded === faq.id ? null : faq.id)
                }
                className="w-full flex items-center justify-between p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all text-left"
              >
                <p className="font-semibold text-gray-900 pr-8">
                  {faq.question}
                </p>
                <motion.div
                  animate={{
                    rotate: expanded === faq.id ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="text-blue-600" size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {expanded === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-blue-50 border border-t-0 border-gray-200 rounded-b-lg">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-blue-600 rounded-xl text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-2">Did not find your answer?</h3>
          <p className="mb-4">Our team is here to help. Contact us anytime.</p>
          <a
            href="https://wa.me/919596523404"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Chat with us
          </a>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
