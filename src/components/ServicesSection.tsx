import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Clock, Droplets, Smile, Sparkles, Stethoscope, Zap } from 'lucide-react';
import {
  FILTER_TABS,
  SERVICES,
  type ClinicService,
  type FilterTab,
  type ServiceCategory,
} from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';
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
  'طب وتجميل الأسنان': {
    tileBg: 'bg-[#E4F4F7] dark:bg-[#132F36]',
    iconColor: 'text-[#0E7490] dark:text-[#5CD0E2]',
    textAccent: 'text-[#0E7490] dark:text-[#5CD0E2]',
    icon: <Smile className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
};

const QUICK_CATEGORIES: ServiceCategory[] = [
  'الجلدية',
  'الليزر',
  'التجميل غير الجراحي',
  'العناية بالبشرة',
  'طب وتجميل الأسنان',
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
              رعاية متكاملة لبشرتك وابتسامتك
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#586E71] dark:text-[#8FB0B2] max-w-md">
            اختر التصنيف لاستعراض أبرز خدمات الجلدية والليزر وتجميل الأسنان، ويمكنك الضغط على
            أي خدمة لتحديدها مباشرة داخل نموذج الحجز أدناه.
          </p>
        </Reveal>

        {/* Reference-inspired pastel service icon tiles ("Our Services" row) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
          {QUICK_CATEGORIES.map((category) => {
            const meta = CATEGORY_STYLE[category];
            const isSelected = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveTab((prev) => (prev === category ? 'الكل' : category))}
                className={`card-elevated card-elevated-hover group flex flex-col items-center justify-center gap-3 rounded-2xl p-4 sm:p-5 border cursor-pointer last:col-span-2 md:last:col-span-1 ${
                  isSelected
                    ? 'bg-white dark:bg-[#142A2E] border-[#168A8B] dark:border-[#2FB3B5]'
                    : 'bg-white dark:bg-[#0F2023] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B]/60 dark:hover:border-[#2FB3B5]/60'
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
                  className="card-elevated card-elevated-hover group relative min-h-[295px] sm:min-h-[315px] border border-[#C8E1E0] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] rounded-2xl overflow-hidden flex flex-col justify-between bg-[#0E3538]"
                >
                  {/* Full-bleed background photo with subtle hover zoom */}
                  <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
                        service.imageClassName ?? 'object-center'
                      }`}
                      fallbackTitle={service.name}
                    />
                    {/* Measured scrim preserving the luminous photo on top and crisp legibility below */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D20]/94 via-[#0B2D31]/74 to-[#0E3A3E]/24 dark:from-[#040C0E]/96 dark:via-[#071A1D]/80 dark:to-[#0A2428]/35 transition-opacity duration-300 group-hover:via-[#0B2D31]/68 dark:group-hover:via-[#071A1D]/74" />
                  </div>

                  {/* Top subtle category indicator */}
                  <div className="relative z-10 p-5 sm:p-6 pb-0 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                      <span
                        className={`w-7 h-7 rounded-lg inline-flex items-center justify-center bg-white/18 backdrop-blur-md border border-white/25 text-white [&_svg]:h-3.5 [&_svg]:w-3.5`}
                      >
                        {catMeta.icon}
                      </span>
                      <span>{service.category}</span>
                    </span>
                  </div>

                  {/* Foreground content anchored over dark gradient bottom */}
                  <div className="relative z-10 p-5 sm:p-6 pt-12 flex flex-col justify-end">
                    <h3 className="text-[18.5px] font-bold text-white leading-snug mb-2 group-hover:text-[#9EF0F0] transition-colors">
                      {service.name}
                    </h3>

                    <p className="text-[14px] leading-[1.7] text-white/85">
                      {service.benefit}
                    </p>

                    {service.note && (
                      <p className="mt-2.5 text-[12.5px] font-medium text-[#7CE5E6]">
                        {service.note}
                      </p>
                    )}

                    <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-white/85 tabular-nums whitespace-nowrap">
                        <Clock
                          className="h-3.5 w-3.5 text-[#7CE5E6]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{service.duration}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8EECEC] hover:text-white transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      >
                        <span>احجز هذه الخدمة</span>
                        <ArrowLeft
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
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
