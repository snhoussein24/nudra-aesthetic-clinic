import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BookingSection } from './components/BookingSection';
import { ClinicExperience } from './components/ClinicExperience';
import { DoctorsSection } from './components/DoctorsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LanguageProvider } from './i18n/LanguageContext';
import type { ClinicService, DoctorProfile } from './data/clinicData';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem('nudra-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [highlightKey, setHighlightKey] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('nudra-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (service: ClinicService) => {
      setSelectedService(service);
      setSelectedDoctor(null);
      setHighlightKey((k) => k + 1);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleConsultDoctor = useCallback(
    (doctor: DoctorProfile) => {
      setSelectedDoctor(doctor);
      setHighlightKey((k) => k + 1);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F2F9F8] dark:bg-[#091517] text-[#132629] dark:text-[#EAF4F3] flex flex-col transition-colors duration-200">
        <Navbar
          onBookClick={scrollToBooking}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="flex-1">
          <Hero onBookClick={scrollToBooking} />
          <ServicesSection onSelectService={handleSelectService} />
          <ClinicExperience />
          <DoctorsSection onConsultDoctor={handleConsultDoctor} />
          <BookingSection
            selectedService={selectedService}
            selectedDoctor={selectedDoctor}
            onClearDoctor={() => setSelectedDoctor(null)}
            highlightKey={highlightKey}
          />
          <FaqSection />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
