import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRANCHES, CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'الخدمات الطبية', href: '#services' },
  { label: 'الفريق الطبي', href: '#doctors' },
  { label: 'تجربة العيادة', href: '#experience' },
  { label: 'حجز استشارة', href: '#booking' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
  { label: 'آراء العملاء', href: '#testimonials' },
];

export function Footer() {
  const floatingWaUrl = buildWhatsAppUrl(
    'السلام عليكم، أود الاستفسار وحجز موعد في عيادة نُضرة للتجميل والجلدية وتجميل الأسنان.'
  );

  return (
    <>
      <footer className="relative overflow-hidden bg-[#0E4D51] dark:bg-[#061012] text-[#EAF8F7] pt-14 pb-10 border-t border-transparent dark:border-[#1E3A3F]">
        <div
          className="pattern-dots absolute top-8 left-8 w-36 h-28 opacity-35 pointer-events-none hidden md:block"
          aria-hidden="true"
        />

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5 mb-4">
                <BrandLogo variant="footer" size={30} />
                <span className="text-2xl font-bold text-white">{CLINIC_INFO.brandAr}</span>
                <span className="text-[#5CCFD1] font-light" aria-hidden="true">
                  |
                </span>
                <span className="font-latin text-xl font-medium text-white/80" dir="ltr">
                  {CLINIC_INFO.brandEn}
                </span>
              </div>
              <p className="text-[14.5px] leading-[1.8] text-[#D4ECEB] max-w-sm">
                رعاية طبية موثوقة في الجلدية والليزر والتجميل غير الجراحي وطب وتجميل الأسنان،
                بتجربة هادئة تحترم الخصوصية والجمال الطبيعي في الرياض.
              </p>

              <div className="mt-6 space-y-2.5 text-[14px] text-[#EAF8F7]">
                <p className="inline-flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.workingHours}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.displayPhone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.email}</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-[#6CE0E2] mb-4">فروعنا في الرياض</h3>
              <ul className="space-y-4">
                {BRANCHES.map((branch) => (
                  <li key={branch.name} className="flex items-start gap-2.5 text-[14px]">
                    <MapPin
                      className="h-4 w-4 text-[#5CCFD1] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">حي {branch.name}</p>
                      <p className="text-[#C8E4E3] mt-0.5">{branch.address}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-[#6CE0E2] mb-4">روابط سريعة</h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-[14.5px]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#D4ECEB] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-white/15">
                <a
                  href={floatingWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-5 py-2.5 text-[14px] font-semibold text-white dark:text-[#061A1C] hover:bg-[#1B999A] dark:hover:bg-[#3FC3C5] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>تحدث معنا عبر واتساب</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#C8E4E3]/80">
            <p>© 2026 {CLINIC_INFO.fullTitleAr}. جميع الحقوق محفوظة.</p>
            <p>نموذج عرض تجريبي قابل لإعادة الهوية والتخصيص الكامل</p>
          </div>
        </div>
      </footer>

      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="التواصل السريع عبر واتساب"
        title="تواصل عبر واتساب"
        className="fixed bottom-5 left-5 z-40 w-[52px] h-[52px] rounded-full bg-[#168A8B] dark:bg-[#2FB3B5] text-white dark:text-[#072022] border-2 border-white/80 dark:border-[#091517] shadow-[0_10px_28px_rgba(14, 77, 81,0.34)] flex items-center justify-center hover:bg-[#117172] dark:hover:bg-[#3FC3C5] hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="h-5.5 w-5.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </>
  );
}
