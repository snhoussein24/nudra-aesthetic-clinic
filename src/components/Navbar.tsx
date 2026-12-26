import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CLINIC_INFO } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'الخدمات', href: '#services' },
  { label: 'الأطباء', href: '#doctors' },
  { label: 'تجربة العيادة', href: '#experience' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
  { label: 'آراء العملاء', href: '#testimonials' },
];

interface NavbarProps {
  onBookClick: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ onBookClick, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      <div className="bg-[#0E4D51] dark:bg-[#0D2B2E] text-[#EAF8F7] text-center px-4 py-2 text-[13px] font-normal tracking-wide border-b border-transparent dark:border-[#1E3A3F]">
        <p className="max-w-5xl mx-auto">{CLINIC_INFO.demoBannerText}</p>
      </div>

      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0B191C]/95 backdrop-blur-md border-[#D8EAE9] dark:border-[#1E3A3F]'
            : 'bg-[#F5FBFB]/90 dark:bg-[#091517]/90 backdrop-blur-sm border-[#D8EAE9]/70 dark:border-[#1E3A3F]/70'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#132629] dark:text-[#EAF4F3] focus-visible:rounded-sm"
            aria-label="العودة إلى بداية الصفحة - عيادة نُضرة"
          >
            <BrandLogo size={32} />
            <span className="text-xl font-bold tracking-tight text-[#0E4D51] dark:text-[#EAF4F3]">
              {CLINIC_INFO.brandAr}
            </span>
            <span className="text-[#168A8B]/50 dark:text-[#2FB3B5]/50 font-light" aria-hidden="true">
              |
            </span>
            <span className="font-latin text-lg font-medium tracking-wide text-[#586E71] dark:text-[#8FB0B2]" dir="ltr">
              {CLINIC_INFO.brandEn}
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#586E71] dark:text-[#8FB0B2]"
            aria-label="التنقل الرئيسي"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#168A8B] dark:hover:text-[#2FB3B5] transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#168A8B] dark:after:bg-[#2FB3B5] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
              title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#0F2023] text-[#132629] dark:text-[#EAF4F3] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] hover:text-[#168A8B] dark:hover:text-[#2FB3B5] transition-colors duration-200 cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-4.5 w-4.5" strokeWidth={1.8} />
              ) : (
                <Moon className="h-4.5 w-4.5" strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={handleNavBook}
              className="hidden md:inline-flex items-center justify-center rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(22, 138, 139,0.2)] dark:shadow-none"
            >
              احجز استشارتك
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#0F2023] text-[#0E4D51] dark:text-[#EAF4F3] cursor-pointer"
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#0F2023] px-5 pt-4 pb-6"
            >
              <nav className="flex flex-col gap-1" aria-label="قائمة الجوال">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 text-base font-medium text-[#132629] dark:text-[#EAF4F3] border-b border-[#D8EAE9]/70 dark:border-[#1E3A3F] hover:text-[#168A8B] dark:hover:text-[#2FB3B5] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleNavBook}
                  className="mt-4 w-full min-h-[48px] rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-5 py-3 text-base font-semibold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors cursor-pointer"
                >
                  احجز استشارتك
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
