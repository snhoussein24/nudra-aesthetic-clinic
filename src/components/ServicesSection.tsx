import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Clock, Droplets, Sparkles, Stethoscope, Zap } from 'lucide-react';
import {
  FILTER_TABS,
  SERVICES,
  type ClinicService,
  type FilterTab,
  type ServiceCategory,
} from '../data/clinicData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ClinicService) => void;
}

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_STYLE: Record<
  ServiceCategory,
  {
    tileBg: string;
    iconColor: string;
    textAccent: string;
    icon: ReactNode;
  }
> = {
  الجلدية: {
    tileBg: 'bg-[#E6F6F5] dark:bg-[#143235]',
    iconColor: 'text-[#168A8B] dark:text-[#2FB3B5]',
    textAccent: 'text-[#168A8B] dark:text-[#2FB3B5]',
    icon: <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  الليزر: {
    tileBg: 'bg-[#F2EEFA] dark:bg-[#272039]',
    iconColor: 'text-[#7C5CBF] dark:text-[#B39AE8]',
    textAccent: 'text-[#6C4EAD] dark:text-[#B39AE8]',
    icon: <Zap className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  'التجميل غير الجراحي': {
    tileBg: 'bg-[#FDF3E7] dark:bg-[#332618]',
    iconColor: 'text-[#C97E2C] dark:text-[#E5A960]',
    textAccent: 'text-[#AE6A20] dark:text-[#E5A960]',
    icon: <Sparkles className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  'العناية بالبشرة': {
    tileBg: 'bg-[#EBF3FD] dark:bg-[#18293D]',
    iconColor: 'text-[#3B77C4] dark:text-[#74A9EC]',
    textAccent: 'text-[#2E64AA] dark:text-[#74A9EC]',
    icon: <Droplets className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
};

const QUICK_CATEGORIES: ServiceCategory[] = [
  'الجلدية',
  'الليزر',
  'التجميل غير الجراحي',
  'العناية بالبشرة',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('الكل');

  const filteredServices =
    activeTab === 'الكل'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeTab);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F7FCFC] dark:bg-[#0B191C] border-t border-[#D8EAE9] dark:border-[#1E3A3F]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
              الخدمات الطبية
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3]">
              رعاية متكاملة مصممة حسب احتياج بشرتك
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#586E71] dark:text-[#8FB0B2] max-w-md">
            اختر التصنيف لاستعراض أبرز الجلسات، ويمكنك الضغط على أي خدمة لتحديدها مباشرة داخل
            نموذج الحجز أدناه.
          </p>
        </Reveal>

        {/* Reference-inspired 4 pastel service icon tiles ("Our Services" row) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
          {QUICK_CATEGORIES.map((category) => {
            const meta = CATEGORY_STYLE[category];
            const isSelected = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveTab((prev) => (prev === category ? 'الكل' : category))}
                className={`group flex flex-col items-center justify-center gap-3 rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-[#142A2E] border-[#168A8B] dark:border-[#2FB3B5] shadow-[0_8px_24px_rgba(22,138,139,0.1)] dark:shadow-none'
                    : 'bg-white/90 dark:bg-[#0F2023] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B]/60 dark:hover:border-[#2FB3B5]/60'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${meta.tileBg} ${meta.iconColor}`}
                >
                  {meta.icon}
                </span>
                <span className="text-[14px] sm:text-[15px] font-semibold text-[#132629] dark:text-[#EAF4F3] text-center leading-snug">
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean underline tabs inspired by reference profile tabs (About | Services | Reviews) */}
        <div
          className="flex items-center gap-6 overflow-x-auto border-b border-[#D8EAE9] dark:border-[#1E3A3F] mb-9 -mx-5 px-5 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="تصنيف خدمات العيادة"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3.5 text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#168A8B] dark:text-[#2FB3B5]'
                    : 'text-[#586E71] dark:text-[#8FB0B2] hover:text-[#132629] dark:hover:text-[#EAF4F3]'
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <motion.span
                    layoutId="serviceTabUnderline"
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                    className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-[#168A8B] dark:bg-[#2FB3B5]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const catMeta = CATEGORY_STYLE[service.category];
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: EASE_SETTLE,
                  }}
                  className="group bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(14,77,81,0.08)] dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.3)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${catMeta.tileBg} ${catMeta.iconColor}`}
                      >
                        {catMeta.icon}
                      </span>

                      <div className="flex items-center gap-2 text-[12px] text-[#586E71] dark:text-[#8FB0B2] pt-1">
                        <span className={`font-semibold ${catMeta.textAccent}`}>
                          {service.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#132629] dark:text-[#EAF4F3] leading-snug mb-2 group-hover:text-[#168A8B] dark:group-hover:text-[#2FB3B5] transition-colors">
                      {service.name}
                    </h3>

                    <p className="text-[14.5px] leading-[1.72] text-[#586E71] dark:text-[#8FB0B2]">
                      {service.benefit}
                    </p>

                    {service.note && (
                      <p className="mt-3 text-[12.5px] font-medium text-[#168A8B] dark:text-[#2FB3B5]">
                        {service.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D8EAE9]/80 dark:border-[#1E3A3F] flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[#586E71] dark:text-[#8FB0B2] tabular-nums whitespace-nowrap">
                      <Clock
                        className="h-3.5 w-3.5 text-[#168A8B] dark:text-[#2FB3B5]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{service.duration}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#168A8B] dark:text-[#2FB3B5] hover:text-[#0E4D51] dark:hover:text-[#EAF4F3] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                    >
                      <span>احجز هذه الخدمة</span>
                      <ArrowLeft
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
