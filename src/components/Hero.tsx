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
import { CountUpMetric } from './CountUpMetric';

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
    'السلام عليكم، أرغب في الاستفسار عن خدمات عيادة نُضرة للتجميل والجلدية وتجميل الأسنان ومواعيد الحجز المتاحة.'
  );

  return (
    <section
      id="top"
      className="surface-wave-bg relative overflow-hidden pt-6 pb-12 sm:pt-9 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Decorative sweeping organic wave matching reference background motif */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-44 sm:h-56 opacity-60 dark:opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,192 C280,280 560,90 880,180 C1140,254 1320,145 1440,120 L1440,320 L0,320 Z"
          className="fill-[#DDF2F1] dark:fill-[#112A2E]"
        />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Stacked (image above text) on mobile/tablet, side-by-side split on laptop/desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* TEXT COLUMN: Below doctor on mobile (order-2), start/right side on laptop RTL (lg:order-1) */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center text-center lg:text-right">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-3 lg:mb-4"
            >
              الرياض · العليا وحطين والملقا
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_SETTLE }}
              className="text-[clamp(2rem,3.9vw,3.4rem)] font-bold leading-[1.24] tracking-[-0.01em] text-[#132629] dark:text-[#EAF4F3] mb-5 lg:mb-6"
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
              className="text-base sm:text-[17px] leading-[1.82] text-[#586E71] dark:text-[#8FB0B2] max-w-xl mx-auto lg:mx-0 mb-7 lg:mb-8"
            >
              نقدم خططاً علاجية مخصصة في الجلدية والليزر والتجميل غير الجراحي وطب وتجميل
              الأسنان، تجمع بين دقة التشخيص الطبي وهدوء التجربة في بيئة تحترم خصوصيتك وراحتك.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_SETTLE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-7 py-3 text-[15px] font-semibold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-[0_10px_24px_rgba(22, 138, 139,0.22)] dark:shadow-none"
              >
                <span>احجز موعدك الآن</span>
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl border border-[#C6E1E0] dark:border-[#244A50] bg-white dark:bg-[#0F2023] px-6 py-3 text-[15px] font-medium text-[#0E4D51] dark:text-[#EAF4F3] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] hover:bg-[#EAF4F3]/60 dark:hover:bg-[#142A2E] transition-colors duration-200 whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#168A8B] dark:text-[#2FB3B5]"
                  aria-hidden="true"
                />
                <span>تواصل عبر واتساب</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_SETTLE }}
              className="mt-7 lg:mt-8 pt-5 lg:pt-6 border-t border-[#D8EAE9] dark:border-[#1E3A3F] text-[13px] text-[#586E71] dark:text-[#8FB0B2] flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5"
            >
              <span>استشارة طبية وتقييم قبل الإجراء</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>خصوصية تامة في غرف علاج منفصلة</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>السبت - الخميس: 10 ص - 10 م</span>
            </motion.p>
          </div>

          {/* FRAMELESS CUTOUT DOCTOR STAGE: Above text on mobile (order-1), left on laptop RTL (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_SETTLE }}
            className="order-1 lg:order-2 lg:col-span-6 relative flex items-end justify-center pt-4 lg:pt-2 min-h-[320px] sm:min-h-[400px] lg:min-h-[490px]"
          >
            {/* Reference-style open organic graphic composition — zero rectangular frame or box */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              {/* Soft mint/teal gradient orb behind the doctor (right side) */}
              <div className="absolute right-[10%] sm:right-[14%] top-[10%] w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] lg:w-[300px] lg:h-[300px] rounded-full bg-gradient-to-br from-[#8AD4D1]/55 via-[#BFE9E7]/40 to-transparent dark:from-[#2FB3B5]/26 dark:via-[#168A8B]/14 dark:to-transparent" />

              {/* Signature DocConnect organic teal curved blob behind left shoulder */}
              <div className="absolute left-[10%] sm:left-[15%] bottom-[12%] w-[180px] h-[210px] sm:w-[235px] sm:h-[265px] lg:w-[260px] lg:h-[290px] rounded-[58%_42%_48%_52%/42%_54%_46%_58%] bg-gradient-to-tr from-[#168A8B] via-[#1B999A] to-[#4AC2C0] opacity-85 dark:from-[#168A8B]/80 dark:via-[#1FA3A5]/65 dark:to-[#2FB3B5]/45 rotate-[-10deg]" />

              {/* Crisp beauty-medical vector graphics floating cleanly in open air */}
              <svg
                viewBox="0 0 560 490"
                fill="none"
                className="absolute inset-0 w-full h-full max-w-[560px] mx-auto"
              >
                {/* Delicate dashed orbital beauty ring */}
                <circle
                  cx="280"
                  cy="265"
                  r="182"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="6 8"
                  className="text-[#168A8B]/30 dark:text-[#2FB3B5]/30"
                />

                {/* Minimal white/teal ECG pulse wave over the right translucent orb */}
                <path
                  d="M368 188 H402 L412 168 L423 208 L436 150 L448 198 L458 182 L470 188 H514"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#168A8B]/70 dark:text-[#6CE0E2]/75"
                />

                {/* Subtle molecular hydration hexagons (beauty-science motif) */}
                <g
                  transform="translate(22, 108)"
                  opacity="0.52"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-[#168A8B] dark:text-[#2FB3B5]"
                >
                  <polygon points="30,18 52,5 74,18 74,44 52,57 30,44" />
                  <polygon points="74,44 96,31 118,44 118,70 96,83 74,70" />
                  <circle cx="52" cy="5" r="2.8" fill="currentColor" />
                  <circle cx="118" cy="44" r="2.8" fill="currentColor" />
                </g>

                {/* Floating botanical lotus radiance outline on right bottom */}
                <g
                  transform="translate(448, 250)"
                  opacity="0.55"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#168A8B] dark:text-[#2FB3B5]"
                >
                  <path d="M22 0C22 0 10 15 10 26C10 33 15 38 22 41C29 38 34 33 34 26C34 15 22 0 22 0Z" />
                  <path d="M22 40C13 37 6 30 6 19C14 20 19 26 22 35" />
                  <path d="M22 40C31 37 38 30 38 19C30 20 25 26 22 35" />
                </g>

                {/* Playful minimal floating teal accent dots matching DocConnect hero */}
                <circle cx="420" cy="74" r="7" className="fill-[#2FB3B5]/85 dark:fill-[#2FB3B5]/70" />
                <circle cx="136" cy="410" r="6" className="fill-[#168A8B]/80 dark:fill-[#2FB3B5]/65" />
                <circle cx="486" cy="148" r="4" className="fill-[#168A8B]/45 dark:fill-[#2FB3B5]/50" />

                {/* Subtle four-point radiance sparkles */}
                <path
                  d="M112 212 L115 221 L124 224 L115 227 L112 236 L109 227 L100 224 L109 221 Z"
                  className="fill-[#168A8B]/50 dark:fill-[#6CE0E2]/55"
                />
              </svg>

              {/* Floating clean dot-matrix pattern */}
              <div className="pattern-dots absolute top-[10%] left-[12%] sm:left-[15%] w-20 h-16 opacity-80" />
              <div className="pattern-dots absolute bottom-[12%] right-[10%] sm:right-[14%] w-16 h-14 opacity-60 hidden sm:block" />
            </div>

            {/* True transparent PNG cutout smiling Arab doctor — ZERO frame, ZERO box */}
            <div className="relative z-10 w-[265px] sm:w-[325px] lg:w-[365px] select-none flex items-end justify-center">
              <ImageWithFallback
                src={CLINIC_INFO.heroImage}
                alt="طبيب استشاري عربي مبتسم في عيادة نُضرة للتجميل والجلدية"
                className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(14, 77, 81,0.14)] dark:drop-shadow-[0_22px_38px_rgba(0,0,0,0.45)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                fallbackTitle="عيادة نُضرة للتجميل والجلدية"
                loading="eager"
              />
            </div>

            {/* Floating trust cards seated gracefully outside the portrait silhouette */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: EASE_SETTLE }}
              className="hidden sm:flex z-20 items-center gap-3 absolute top-[16%] right-0 lg:-right-2 bg-white/95 dark:bg-[#0F2023]/95 backdrop-blur-sm border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-2xl px-4 py-3 shadow-[0_10px_28px_rgba(14, 77, 81,0.1)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E3F3F2] dark:bg-[#173539] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center shrink-0">
                <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="text-right">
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
              className="hidden sm:flex z-20 items-center gap-3 absolute bottom-[10%] left-0 lg:-left-2 bg-white/95 dark:bg-[#0F2023]/95 backdrop-blur-sm border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-2xl px-4 py-3 shadow-[0_10px_28px_rgba(14, 77, 81,0.1)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EBF3FD] dark:bg-[#162C3D] text-[#3B77C4] dark:text-[#6FA8EC] flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="text-right">
                <p className="text-[13.5px] font-bold text-[#132629] dark:text-[#EAF4F3] leading-tight">
                  أجهزة طبية معتمدة
                </p>
                <p className="text-[12px] text-[#586E71] dark:text-[#8FB0B2] mt-0.5">
                  تقنيات حديثة وآمنة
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
          className="relative z-10 mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          aria-label="أبرز مؤشرات الثقة"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="card-elevated card-elevated-hover bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B]/60 dark:hover:border-[#2FB3B5]/60 rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex flex-col items-center lg:items-start text-center lg:text-right"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E6F6F5] dark:bg-[#163438] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center mb-3.5">
                <MetricIcon icon={item.icon} />
              </div>
              <p className="text-xl sm:text-[25px] font-bold text-[#132629] dark:text-[#EAF4F3] tabular-nums leading-tight">
                <CountUpMetric value={item.value} />
              </p>
              <p className="text-sm text-[#586E71] dark:text-[#8FB0B2] mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
