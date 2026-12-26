import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/clinicData';
import { Reveal } from './Reveal';

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="surface-wave-bg py-16 sm:py-24"
    >
      <div className="max-w-[900px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
            الأسئلة الشائعة
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3]">
            إجابات واضحة قبل زيارتك الأولى
          </h2>
        </Reveal>

        <div className="bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-[24px] divide-y divide-[#D8EAE9] dark:divide-[#1E3A3F] overflow-hidden shadow-[0_8px_24px_rgba(14,77,81,0.04)] dark:shadow-none">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-right hover:bg-[#F5FBFB] dark:hover:bg-[#142A2E] transition-colors cursor-pointer"
                >
                  <span className="text-[16px] sm:text-[17px] font-bold text-[#132629] dark:text-[#EAF4F3] leading-snug">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#168A8B] dark:bg-[#2FB3B5] border-[#168A8B] dark:border-[#2FB3B5] text-white dark:text-[#072022]'
                        : 'bg-[#F5FBFB] dark:bg-[#142A2E] border-[#D8EAE9] dark:border-[#1E3A3F] text-[#168A8B] dark:text-[#2FB3B5]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={2} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_SETTLE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 sm:px-8 pb-6 text-[15px] leading-[1.85] text-[#586E71] dark:text-[#8FB0B2] max-w-2xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
