import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faq';

export default function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 relative bg-[#EFF7FF]/50 dark:bg-[#0A0A0F]/50 transition-colors duration-250"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center md:text-left"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#2563EB] dark:text-violet-400 block mb-2 font-mono">
            07 — FAQ
          </span>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-bold font-heading text-[#172033] dark:text-[#F5F5F7]"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#526174] dark:text-[#A1A1AA] mt-2 max-w-2xl">
            Concise factual answers about Remsha Gopi, her education, technical focus, projects, and how to connect.
          </p>
        </motion.div>

        {/* Accessible Accordion List */}
        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-button-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-2xl border bg-white dark:bg-[#111118] transition-all duration-300 shadow-sm dark:shadow-none ${
                  isOpen
                    ? 'border-[#4F8CFF]/50 dark:border-violet-500/50 shadow-card-light dark:shadow-card-dark'
                    : 'border-[#D9E8F5] dark:border-[#1F1F2E] hover:border-[#4F8CFF]/40 dark:hover:border-violet-500/40'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#4F8CFF] dark:focus:ring-violet-500 rounded-2xl"
                  >
                    <span className="text-base sm:text-lg font-semibold font-heading text-[#172033] dark:text-[#F5F5F7]">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 shrink-0 text-[#2563EB] dark:text-violet-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#526174] dark:text-[#A1A1AA] leading-relaxed border-t border-[#D9E8F5]/60 dark:border-[#1F1F2E]/60">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
