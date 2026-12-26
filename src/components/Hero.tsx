import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  CLINIC_INFO,
  METRICS,
  buildWhatsAppUrl,
  type MetricIconKey,
} from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  onBookClick: () => void;
}

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

function MetricIcon({ icon }: { icon: MetricIconKey }) {
  switch (icon) {
    case 'sessions':
      return <Users className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'experience':
      return <Clock className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'devices':
      return <Activity className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'branches':
      return <MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function Hero({ onBookClick }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'السلام عليكم، أرغب في الاستفسار عن خدمات عيادة نُضرة للتجميل والجلدية ومواعيد الحجز المتاحة.'
  );

  return (
    <section
      id="top"
      className="surface-wave-bg relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Decorative sweeping organic wave matching reference background motif */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-40 sm:h-52 opacity-60 dark:opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,192 C280,280 560,90 880,180 C1140,254 1320,145 1440,120 L1440,320 L0,320 Z"
          className="fill-[#DDF2F1] dark:fill-[#112A2E]"
        />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-4"
            >
              الرياض · العليا وحطين والملقا
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_SETTLE }}
              className="text-[clamp(2.1rem,3.9vw,3.45rem)] font-bold leading-[1.24] tracking-[-0.01em] text-[#132629] dark:text-[#EAF4F3] mb-6"
            >
              جمال طبيعي..{' '}
              <span className="text-[#168A8B] dark:text-[#2FB3B5]">
                برعاية طبية موثوقة في قلب الرياض
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_SETTLE }}
              className="text-base sm:text-[17px] leading-[1.82] text-[#586E71] dark:text-[#8FB0B2] max-w-xl mb-8"
            >
              نقدم خططاً علاجية مخصصة في الجلدية والليزر والتجميل غير الجراحي، تجمع بين دقة
              التشخيص الطبي وهدوء التجربة في بيئة تحترم خصوصيتك وراحتك.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_SETTLE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-7 py-3 text-[15px] font-semibold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-[0_10px_24px_rgba(22,138,139,0.22)] dark:shadow-none"
              >
                <span>احجز موعدك الآن</span>
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl border border-[#C6E1E0] dark:border-[#244A50] bg-white dark:bg-[#0F2023] px-6 py-3 text-[15px] font-medium text-[#0E4D51] dark:text-[#EAF4F3] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] hover:bg-[#E7F5F4]/60 dark:hover:bg-[#142A2E] transition-colors duration-200 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_SETTLE }}
              className="mt-8 pt-6 border-t border-[#D8EAE9] dark:border-[#1E3A3F] text-[13px] text-[#586E71] dark:text-[#8FB0B2] flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span>استشارة وتقييم بشرة قبل الإجراء</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>خصوصية تامة في غرف علاج منفصلة</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>السبت - الخميس: 10 ص - 10 م</span>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_SETTLE }}
            className="lg:col-span-6 relative flex items-center"
          >
            {/* Reference-inspired dot matrix pattern behind upper corner */}
            <div
              className="pattern-dots absolute -top-4 -right-3 w-28 h-24 rounded-xl pointer-events-none hidden sm:block"
              aria-hidden="true"
            />

            {/* Reference-inspired soft organic teal backdrop shape */}
            <div
              className="absolute -bottom-4 -left-4 w-56 h-56 rounded-[44%_56%_62%_38%/46%_42%_58%_54%] bg-gradient-to-tr from-[#168A8B]/28 to-[#67C7C5]/22 dark:from-[#2FB3B5]/24 dark:to-[#168A8B]/14 pointer-events-none hidden sm:block"
              aria-hidden="true"
            />

            {/* Subtle medical heartbeat pulse line inspired by hero doctor screen */}
            <svg
              viewBox="0 0 120 40"
              fill="none"
              className="pointer-events-none absolute top-14 -left-5 w-24 h-8 text-[#168A8B]/40 dark:text-[#2FB3B5]/45 hidden sm:block"
              aria-hidden="true"
            >
              <path
                d="M2 22H28L38 8L48 34L58 14L66 26L74 22H118"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative z-10 w-full aspect-[4/3] lg:aspect-auto lg:min-h-[450px] rounded-[28px] overflow-hidden border border-[#D8EAE9] dark:border-[#1E3A3F] bg-[#E5F4F3] dark:bg-[#10292D] shadow-[0_20px_50px_rgba(14,77,81,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <ImageWithFallback
                src={CLINIC_INFO.heroImage}
                alt="طبيب استشاري عربي مبتسم في عيادة نُضرة للتجميل والجلدية"
                className="w-full h-full object-cover object-top"
                fallbackTitle="عيادة نُضرة للتجميل والجلدية"
                loading="eager"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E4D51]/18 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: EASE_SETTLE }}
              className="hidden sm:flex z-20 items-center gap-3 absolute top-7 right-4 bg-white/95 dark:bg-[#0F2023]/95 backdrop-blur-sm border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-2xl px-4 py-3 shadow-[0_10px_28px_rgba(14,77,81,0.1)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E3F3F2] dark:bg-[#173539] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center shrink-0">
                <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13.5px] font-bold text-[#132629] dark:text-[#EAF4F3] leading-tight">
                  أطباء استشاريون
                </p>
                <p className="text-[12px] text-[#586E71] dark:text-[#8FB0B2] mt-0.5">
                  بإشراف مباشر لكل خطة
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: EASE_SETTLE }}
              className="hidden sm:flex z-20 items-center gap-3 absolute bottom-6 left-4 bg-white/95 dark:bg-[#0F2023]/95 backdrop-blur-sm border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-2xl px-4 py-3 shadow-[0_10px_28px_rgba(14,77,81,0.1)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF3FD] dark:bg-[#162C3D] text-[#3B77C4] dark:text-[#6FA8EC] flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13.5px] font-bold text-[#132629] dark:text-[#EAF4F3] leading-tight">
                  أحدث أجهزة الليزر المعتمدة
                </p>
                <p className="text-[12px] text-[#586E71] dark:text-[#8FB0B2] mt-0.5">
                  أنظمة تبريد مريحة وآمنة
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* 4-column metric strip styled like reference profile metric cards */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE_SETTLE }}
          className="relative z-10 mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="أبرز مؤشرات الثقة"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex flex-col items-center lg:items-start text-center lg:text-right shadow-[0_6px_20px_rgba(14,77,81,0.04)] dark:shadow-none"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E6F6F5] dark:bg-[#163438] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center mb-3.5">
                <MetricIcon icon={item.icon} />
              </div>
              <p className="text-xl sm:text-[24px] font-bold text-[#132629] dark:text-[#EAF4F3] tabular-nums leading-tight">
                {item.value}
              </p>
              <p className="text-sm text-[#586E71] dark:text-[#8FB0B2] mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
