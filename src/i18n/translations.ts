import type {
  BranchName,
  ClinicService,
  DoctorProfile,
  ExperiencePillar,
  FaqItem,
  FilterTab,
  MetricItem,
  PreferredTime,
  ServiceCategory,
  TestimonialItem,
} from '../data/clinicData';

export type Lang = 'ar' | 'en';

export const CATEGORY_EN: Record<ServiceCategory, string> = {
  الجلدية: 'Dermatology',
  الليزر: 'Laser',
  'التجميل غير الجراحي': 'Non-Surgical Aesthetics',
  'العناية بالبشرة': 'Skincare',
  'طب وتجميل الأسنان': 'Cosmetic Dentistry',
};

export const FILTER_TAB_EN: Record<FilterTab, string> = {
  الكل: 'All',
  ...CATEGORY_EN,
};

export const BRANCH_EN: Record<BranchName, { name: string; address: string; hours: string }> = {
  العليا: {
    name: 'Al Olaya',
    address: 'King Fahd Rd, Al Olaya District, Riyadh',
    hours: 'Sat – Thu: 10 AM – 10 PM',
  },
  حطين: {
    name: 'Hittin',
    address: 'Business Boulevard, Hittin District, Riyadh',
    hours: 'Sat – Thu: 10 AM – 10 PM',
  },
  الملقا: {
    name: 'Al Malqa',
    address: 'Anas Ibn Malik Rd, Al Malqa District, Riyadh',
    hours: 'Sat – Thu: 10 AM – 10 PM',
  },
};

export const PERIOD_EN: Record<PreferredTime, { label: string; hint: string }> = {
  صباحاً: { label: 'Morning', hint: '10:00 AM – 2:30 PM' },
  مساءً: { label: 'Evening', hint: '3:00 PM – 9:30 PM' },
};

export const SLOT_EN: Record<string, string> = {
  '10:00 ص': '10:00 AM',
  '11:30 ص': '11:30 AM',
  '01:00 م': '01:00 PM',
  '03:30 م': '03:30 PM',
  '05:30 م': '05:30 PM',
  '07:30 م': '07:30 PM',
  '09:00 م': '09:00 PM',
};

export const METRICS_EN: Record<MetricItem['icon'], { value: string; label: string }> = {
  sessions: { value: '+12,000', label: 'Successful sessions' },
  experience: { value: '+15 yrs', label: 'Medical expertise' },
  devices: { value: 'FDA & SFDA', label: 'Certified devices' },
  branches: { value: 'Olaya · Hittin', label: 'Branches in Riyadh' },
};

export const SERVICES_EN: Record<
  string,
  { name: string; benefit: string; duration: string; note?: string; imageAlt: string }
> = {
  'derm-consult': {
    name: 'Comprehensive Dermatology & Skin Analysis',
    benefit: 'Precise medical evaluation for skin and hair concerns using modern diagnostic imaging.',
    duration: '30 min',
    note: 'Includes a written treatment plan',
    imageAlt: 'Modern skin diagnostic imaging tools inside a calm consultation room',
  },
  'derm-pigmentation': {
    name: 'Pigmentation & Melasma Programs',
    benefit: 'Gradual medical protocols to unify skin tone and safely reduce sun damage.',
    duration: '40 min',
    imageAlt: 'Medical serums formulated to treat pigmentation and brighten skin tone',
  },
  'derm-acne-scars': {
    name: 'Acne Scars & Skin Resurfacing',
    benefit: 'Tailored plans to refine skin texture and stimulate natural deep regeneration.',
    duration: '45 min',
    imageAlt: 'Advanced dermatology suite designed for scar treatment and skin renewal',
  },
  'laser-hair-removal': {
    name: 'Cool Laser Hair Removal',
    benefit: 'Dual-wavelength devices suited to various skin tones with integrated comfort cooling.',
    duration: '30 min',
    note: 'Skin check before first session',
    imageAlt: 'Modern medical laser handpiece with sapphire cooling tip',
  },
  'laser-carbon': {
    name: 'Carbon Laser Peel',
    benefit: 'Refreshes pores and promotes an even, clear glow with minimal downtime.',
    duration: '25 min',
    imageAlt: 'Skin rejuvenation laser illuminated in calm teal ambient lighting',
  },
  'laser-fractional': {
    name: 'Fractional Laser Skin Renewal',
    benefit: 'Smooths skin texture and softens fine lines with settings tailored to your skin.',
    duration: '45 min',
    imageAlt: 'Precision medical laser optics used for fractional resurfacing',
  },
  'aes-fillers': {
    name: 'Balanced Dermal Fillers',
    benefit: 'Refines natural contours and restores subtle volume without overdone results.',
    duration: '35 min',
    note: 'Performed by a consultant physician',
    imageAlt: 'Sterile aesthetic vials neatly arranged on a clinical marble tray',
  },
  'aes-botox': {
    name: 'Expression Line Relaxation',
    benefit: 'Creates a rested, refreshed look around the forehead and eyes while keeping natural movement.',
    duration: '20 min',
    imageAlt: 'Approved cosmetic injectable vials in a sterile medical environment',
  },
  'aes-skin-boosters': {
    name: 'Skin Boosters & Collagen Stimulation',
    benefit: 'Deep hydration and restored elasticity for tired skin with precise, safe micro-dosing.',
    duration: '30 min',
    imageAlt: 'Clear hydrating radiance drops for deep skin collagen stimulation',
  },
  'care-hydrafacial': {
    name: 'Deep Cleansing & Medical HydraFacial',
    benefit: 'Gentle pore purification infused with calming, deeply hydrating clinical serums.',
    duration: '45 min',
    imageAlt: 'Medical HydraFacial essentials with pure water bowl and crisp towels',
  },
  'care-cold-peel': {
    name: 'Gentle Cold Peel',
    benefit: 'Calm surface renewal suited for warm climates and sensitive skin types.',
    duration: '30 min',
    imageAlt: 'Cooling hydrating peel solution for delicate skin renewal',
  },
  'care-mesotherapy': {
    name: 'Nourishing Mesotherapy for Skin & Hair',
    benefit: 'Delivers targeted vitamin complexes to support skin glow and scalp vitality.',
    duration: '35 min',
    imageAlt: 'Integrated medical care session for skin and hair vitality',
  },
  'dental-whitening': {
    name: 'Cool LED Teeth Whitening',
    benefit: 'Safe in-clinic brightening in one visit with protective gel to minimize sensitivity.',
    duration: '45 min',
    note: 'Includes enamel assessment',
    imageAlt: 'Modern cool LED teeth whitening light inside a serene dental suite',
  },
  'dental-veneers': {
    name: 'Porcelain Veneers & Smile Design',
    benefit: 'Ultra-thin ceramic veneers tailored for harmonious, natural-looking tooth shape and shade.',
    duration: '60 min',
    note: 'Digital preview prior to placement',
    imageAlt: 'Translucent ceramic porcelain veneers arranged on white marble',
  },
  'dental-aligners': {
    name: 'Clear Orthodontic Aligners',
    benefit: 'Removable invisible trays that gently align teeth without visible metal braces.',
    duration: '40 min',
    note: '3D digital dental scan',
    imageAlt: 'Crystal-clear orthodontic aligner resting on pale travertine stone',
  },
  'dental-cleaning': {
    name: 'Scaling, Polishing & Gum Care',
    benefit: 'Removes surface stains and tartar buildup using gentle ultrasonic technology.',
    duration: '30 min',
    imageAlt: 'Modern ultrasonic dental scaler beside a glass of clear water',
  },
  'dental-implants': {
    name: 'Dental Implants & Ceramic Crowns',
    benefit: 'Replaces missing teeth with durable titanium implants and lifelike porcelain crowns.',
    duration: '60 min',
    note: 'Consultant-led digital planning',
    imageAlt: 'Precision titanium abutment beside a translucent ceramic crown',
  },
  'dental-checkup': {
    name: 'Comprehensive Oral & Gum Exam',
    benefit: 'Full clinical assessment of teeth, gums, and bite with a clear preventive or care plan.',
    duration: '30 min',
    imageAlt: 'Modern luxury dental treatment suite with natural daylight in Riyadh',
  },
};

export const EXPERIENCE_PILLARS_EN: Record<string, { title: string; description: string }> = {
  '01': {
    title: 'Strict Sterilization & Safety Standards',
    description:
      'We follow certified sterilization protocols between every session, using single-use medical consumables and regularly inspected equipment for your peace of mind.',
  },
  '02': {
    title: 'Complete Privacy & Calm Suites',
    description:
      'Fully private treatment rooms and thoughtfully designed lounges give you a quiet, restful visit away from crowded clinic waiting areas.',
  },
  '03': {
    title: 'Personalized Treatment Plans',
    description:
      'No one-size-fits-all templates; every program starts with a medical assessment tailored to your skin or smile, lifestyle, and gradual long-term results.',
  },
  '04': {
    title: 'Realistic Expectations & Full Transparency',
    description:
      'We clearly walk you through every stage, expected outcome, and recovery timeline before beginning—without exaggerated promises or unnecessary procedures.',
  },
};

export const DOCTORS_EN: Record<
  string,
  { name: string; title: string; specialty: string; credentials: string; experience: string; branch: string; imageAlt: string }
> = {
  'dr-noura': {
    name: 'Dr. Noura Al-Otaibi',
    title: 'Consultant Dermatologist & Aesthetics',
    specialty: 'Clinical dermatology & pigmentation care',
    credentials: 'Saudi Board in Dermatology · Cosmetic Dermatology Fellowship',
    experience: '14 yrs exp.',
    branch: 'Al Olaya',
    imageAlt: 'Portrait of Dr. Noura Al-Otaibi, Consultant Dermatologist',
  },
  'dr-faisal': {
    name: 'Dr. Faisal Al-Dosari',
    title: 'Consultant Dermatology & Laser',
    specialty: 'Laser technology & scar revision',
    credentials: 'European & American Boards in Medical Laser Applications',
    experience: '16 yrs exp.',
    branch: 'Hittin',
    imageAlt: 'Portrait of Dr. Faisal Al-Dosari, Dermatology & Laser Consultant',
  },
  'dr-reem': {
    name: 'Dr. Reem Al-Sudairi',
    title: 'Non-Surgical Aesthetics Specialist',
    specialty: 'Aesthetic injectables & skin boosters',
    credentials: 'MSc Aesthetic Medicine — King Saud University · ISAPS Member',
    experience: '10 yrs exp.',
    branch: 'Olaya & Hittin',
    imageAlt: 'Portrait of Dr. Reem Al-Sudairi, Aesthetic Medicine Specialist',
  },
  'dr-tariq': {
    name: 'Dr. Tariq Al-Ghamdi',
    title: 'Consultant Cosmetic Dentist',
    specialty: 'Whitening, veneers & dental implants',
    credentials: 'UK Fellowship in Cosmetic & Implant Dentistry · Saudi Prosthodontic Board',
    experience: '13 yrs exp.',
    branch: 'Malqa & Olaya',
    imageAlt: 'Portrait of Dr. Tariq Al-Ghamdi, Consultant Cosmetic Dentist',
  },
};

export const FAQS_EN: Record<string, { question: string; answer: string }> = {
  'faq-pain': {
    question: 'Are the sessions painful?',
    answer:
      'We keep every visit as comfortable as possible. Most skincare and laser sessions include integrated cooling systems to soften warmth, and for injectables or deeper peels we apply medical topical numbing cream well ahead of the procedure.',
  },
  'faq-results': {
    question: 'When will I see results?',
    answer:
      'Timing varies by treatment and skin type; deep cleansing and skin boosters often show a fresh initial glow within days, while laser, pigmentation, and collagen-stimulating programs develop gradually over several weeks or sessions.',
  },
  'faq-skin-check': {
    question: 'Is there a skin check before laser treatment?',
    answer:
      'Yes. Your first visit always begins with a focused check of skin type, tone, sensitivity, sun exposure history, and current medications so we select the safest, most effective settings and wavelengths.',
  },
  'faq-reschedule': {
    question: 'What is your rescheduling policy?',
    answer:
      'You can easily move or reschedule your appointment at no charge by messaging our reception team on WhatsApp at least 24 hours in advance.',
  },
  'faq-dental-whitening': {
    question: 'Does teeth whitening cause sensitivity or harm enamel?',
    answer:
      'Whitening is performed under direct medical supervision using calibrated concentrations, protective gum barriers, and a soothing post-session gel. Enamel thickness and gum health are checked beforehand to ensure suitability.',
  },
  'faq-dental-smile': {
    question: 'Can I preview my smile design before getting veneers?',
    answer:
      'Yes. We use digital imaging and a trial mock-up so you can preview and approve the proposed tooth shape, length, and shade before any permanent step.',
  },
};

export const TESTIMONIALS_EN: Record<
  string,
  { name: string; initials: string; service: string; branch: string; comment: string; dateLabel: string }
> = {
  'rev-1': {
    name: 'Sarah Al-Harbi',
    initials: 'S',
    service: 'Cool Laser Hair Removal',
    branch: 'Al Olaya',
    comment:
      'The experience exceeded my expectations in calm and privacy. The cooling laser is very comfortable and the team explains every step with genuine care.',
    dateLabel: '2 weeks ago',
  },
  'rev-2': {
    name: 'Mohammed Al-Qahtani',
    initials: 'M',
    service: 'Dermatology Consultation',
    branch: 'Hittin',
    comment:
      'Dr. Faisal gave an accurate diagnosis with zero rushing or unnecessary add-ons. I left with a clear, realistic, and reassuring care plan.',
    dateLabel: '1 month ago',
  },
  'rev-3': {
    name: 'Nouf Al-Dosari',
    initials: 'N',
    service: 'Medical HydraFacial',
    branch: 'Al Malqa',
    comment:
      'I have sensitive skin and felt hesitant, yet I got immediate radiance and smooth texture without irritation. Spotless hygiene throughout the clinic.',
    dateLabel: '3 weeks ago',
  },
  'rev-4': {
    name: 'Lina Al-Shammari',
    initials: 'L',
    service: 'Balanced Dermal Fillers',
    branch: 'Al Olaya',
    comment:
      'What stood out most was how natural the result looked. Dr. Reem listened thoughtfully and honestly recommended what suited my features.',
    dateLabel: '1 month ago',
  },
  'rev-5': {
    name: 'Abdullah Al-Mutairi',
    initials: 'A',
    service: 'Acne Scar Treatment',
    branch: 'Hittin',
    comment:
      'After following my session plan, I noticed a clear improvement in skin smoothness and even tone. Punctual appointments and refined hospitality.',
    dateLabel: '2 months ago',
  },
  'rev-6': {
    name: 'Raghad Al-Shehri',
    initials: 'R',
    service: 'Pigmentation & Melasma Care',
    branch: 'Al Olaya',
    comment:
      'Dr. Noura’s attentive follow-up made a huge difference after years of sun marks. Her calm manner and focus on skin safety truly set this clinic apart.',
    dateLabel: '6 weeks ago',
  },
  'rev-7': {
    name: 'Faisal Al-Ajmi',
    initials: 'F',
    service: 'Cool LED Teeth Whitening',
    branch: 'Al Malqa',
    comment:
      'Bright, very natural results after just one visit with zero uncomfortable sensitivity. Dr. Tariq explained maintenance tips clearly and kindly.',
    dateLabel: '1 week ago',
  },
  'rev-8': {
    name: 'Al-Anoud Al-Zahrani',
    initials: 'A',
    service: 'Veneers & Smile Design',
    branch: 'Al Olaya',
    comment:
      'Previewing my smile design beforehand gave me complete confidence. The shape and shade match my face harmoniously without looking artificial.',
    dateLabel: '3 weeks ago',
  },
  'rev-9': {
    name: 'Bader Al-Subaie',
    initials: 'B',
    service: 'Dental Cleaning & Gum Care',
    branch: 'Hittin',
    comment:
      'Easily the calmest, most detail-oriented dental clinic I have visited. The cleaning was completely gentle in a serene, modern suite.',
    dateLabel: '1 month ago',
  },
};

export const UI_COPY = {
  ar: {
    pageTitle: 'عيادة نُضرة للتجميل والجلدية | Nudra Aesthetic Clinic',
    demoBanner: 'نسخة عرض تجريبية — قابلة للتخصيص باسم وهوية عيادتكم',
    brandAr: 'نُضرة',
    brandEn: 'Nudra Clinic',
    brandFull: 'عيادة نُضرة للتجميل والجلدية',
    nav: {
      services: 'الخدمات',
      doctors: 'الأطباء',
      experience: 'تجربة العيادة',
      faq: 'الأسئلة الشائعة',
      testimonials: 'آراء العملاء',
      bookCta: 'احجز استشارتك',
      homeAria: 'العودة إلى بداية الصفحة - عيادة نُضرة',
      mainNavAria: 'التنقل الرئيسي',
      mobileNavAria: 'قائمة الجوال',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      toLight: 'التبديل إلى الوضع الفاتح',
      toDark: 'التبديل إلى الوضع الداكن',
      lightTitle: 'الوضع الفاتح',
      darkTitle: 'الوضع الداكن',
      switchLangLabel: 'EN',
      switchLangAria: 'Switch language to English',
    },
    hero: {
      location: 'الرياض · العليا وحطين والملقا',
      titleStart: 'جمال طبيعي..',
      titleHighlight: 'برعاية طبية موثوقة في قلب الرياض',
      description:
        'نقدم خططاً علاجية مخصصة في الجلدية والليزر والتجميل غير الجراحي وطب وتجميل الأسنان، تجمع بين دقة التشخيص الطبي وهدوء التجربة في بيئة تحترم خصوصيتك وراحتك.',
      bookBtn: 'احجز موعدك الآن',
      waBtn: 'تواصل عبر واتساب',
      trust1: 'استشارة طبية وتقييم قبل الإجراء',
      trust2: 'خصوصية تامة في غرف علاج منفصلة',
      trust3: 'السبت - الخميس: 10 ص - 10 م',
      videoAria: 'فيديو تعريفي بعيادة نُضرة للتجميل والجلدية وتجميل الأسنان',
      metricsAria: 'أبرز مؤشرات الثقة',
      waMessage:
        'السلام عليكم، أرغب في الاستفسار عن خدمات عيادة نُضرة للتجميل والجلدية وتجميل الأسنان ومواعيد الحجز المتاحة.',
    },
    services: {
      eyebrow: 'الخدمات الطبية',
      title: 'رعاية متكاملة لبشرتك وابتسامتك',
      subtitle:
        'اختر التصنيف لاستعراض أبرز خدمات الجلدية والليزر وتجميل الأسنان، ويمكنك الضغط على أي خدمة لتحديدها مباشرة داخل نموذج الحجز أدناه.',
      tablistAria: 'تصنيف خدمات العيادة',
      bookService: 'احجز هذه الخدمة',
    },
    experience: {
      eyebrow: 'لماذا نُضرة',
      title: 'تجربة علاجية هادئة تضع سلامتك وخصوصيتك أولاً',
      subtitle:
        'صُممت أجنحة العيادة لتبتعد عن صخب العيادات التقليدية، وتجمع بين دقة البيئة الطبية المعقمة وراحة المساحات الخاصة في كل خطوة من زيارتك.',
      suiteAlt: 'جناح علاج خاص ومعقم داخل عيادة نُضرة للتجميل والجلدية',
      suiteFallback: 'جناح علاج خاص — عيادة نُضرة',
    },
    doctors: {
      eyebrow: 'الفريق الطبي',
      title: 'نخبة من الاستشاريين والأخصائيين بخبرة موثوقة',
      subtitle:
        'يشرف على كل خطة علاجية طبيب مختص مرخص، لضمان التقييم الدقيق واختيار الإجراء الأنسب لكل حالة.',
      licensedAria: 'طبيب مرخص',
      consultBtn: 'طلب استشارة طبية',
    },
    booking: {
      eyebrow: 'حجز موعد',
      title: 'احجز استشارتك خلال أقل من دقيقة',
      subtitle:
        'اختر الفرع والخدمة والوقت الأنسب لك، وسيتواصل معك فريق الاستقبال عبر واتساب أو الاتصال لتأكيد الموعد النهائي وفق التوافر.',
      branchPrefix: 'فرع',
      districtPrefix: 'حي',
      workingHours: 'السبت - الخميس: 10 ص - 10 م',
      selectedDoctorPrefix: 'تم تحديد طلب استشارة مع',
      selectedServicePrefix: 'تم اختيار الخدمة تلقائياً:',
      clearSelection: 'إزالة التحديد',
      chooseBranch: 'اختر الفرع',
      categoryLabel: 'تصنيف الخدمة',
      serviceLabel: 'الخدمة المطلوبة',
      periodLabel: 'الفترة المفضلة',
      slotsLabel: 'الأوقات المقترحة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: سارة عبدالله المحمد',
      nameError: 'يرجى كتابة الاسم الكامل للتواصل.',
      phoneLabel: 'رقم الجوال السعودي',
      phoneError: 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 ومكوّن من 10 أرقام.',
      submitBtn: 'تأكيد طلب الحجز',
      disclaimer:
        'نموذج عرض تفاعلي — لن يتم تحصيل أي رسوم إلكترونية أو حفظ بيانات شخصية على خوادم خارجية.',
      modalCloseAria: 'إغلاق نافذة التأكيد',
      modalTitle: 'تم استلام طلب حجزك بنجاح',
      modalSubtitle:
        'يمكنك إرسال ملخص الطلب مباشرة عبر واتساب لتسريع تأكيد الموعد مع فريق الاستقبال.',
      summaryRef: 'رقم الطلب',
      summaryName: 'الاسم',
      summaryPhone: 'رقم الجوال',
      summaryBranch: 'الفرع',
      summaryService: 'الخدمة',
      summaryDoctor: 'الطبيب المفضل',
      summaryTime: 'الوقت المفضل',
      waSendBtn: 'إرسال التأكيد عبر واتساب',
      newBookingBtn: 'حجز جديد',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'إجابات واضحة قبل زيارتك الأولى',
    },
    testimonials: {
      eyebrow: 'آراء عملائنا',
      title: 'كلمات نفخر بها من زوار عيادة نُضرة',
      ratingCaption: 'تقييم كامل من 5 نجوم',
      avgAria: 'متوسط التقييم 5 من 5 نجوم',
      verifiedAria: 'تجربة موثقة',
      branchPrefix: 'فرع',
      quoteOpen: '“',
      quoteClose: '”',
      ratingAria: (n: number) => `تقييم ${n} من 5 نجوم`,
    },
    footer: {
      blurb:
        'رعاية طبية موثوقة في الجلدية والليزر والتجميل غير الجراحي وطب وتجميل الأسنان، بتجربة هادئة تحترم الخصوصية والجمال الطبيعي في الرياض.',
      branchesHeading: 'فروعنا في الرياض',
      districtPrefix: 'حي',
      linksHeading: 'روابط سريعة',
      linkServices: 'الخدمات الطبية',
      linkDoctors: 'الفريق الطبي',
      linkExperience: 'تجربة العيادة',
      linkBooking: 'حجز استشارة',
      linkFaq: 'الأسئلة الشائعة',
      linkTestimonials: 'آراء العملاء',
      waCta: 'تحدث معنا عبر واتساب',
      floatingWaAria: 'التواصل السريع عبر واتساب',
      floatingWaTitle: 'تواصل عبر واتساب',
      copyright: '© 2026 عيادة نُضرة للتجميل والجلدية. جميع الحقوق محفوظة.',
      demoNote: 'نموذج عرض تجريبي قابل لإعادة الهوية والتخصيص الكامل',
      waMessage:
        'السلام عليكم، أود الاستفسار وحجز موعد في عيادة نُضرة للتجميل والجلدية وتجميل الأسنان.',
    },
  },
  en: {
    pageTitle: 'Nudra Aesthetic Clinic | Dermatology, Laser & Dentistry',
    demoBanner: 'Interactive showcase demo — customizable with your clinic name and branding',
    brandAr: 'Nudra',
    brandEn: 'نُضرة',
    brandFull: 'Nudra Aesthetic Clinic',
    nav: {
      services: 'Services',
      doctors: 'Doctors',
      experience: 'Experience',
      faq: 'FAQ',
      testimonials: 'Reviews',
      bookCta: 'Book Consultation',
      homeAria: 'Back to top — Nudra Clinic',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile menu',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      lightTitle: 'Light mode',
      darkTitle: 'Dark mode',
      switchLangLabel: 'عربي',
      switchLangAria: 'التبديل إلى اللغة العربية',
    },
    hero: {
      location: 'Riyadh · Al Olaya, Hittin & Al Malqa',
      titleStart: 'Natural beauty,',
      titleHighlight: 'guided by trusted medical care in Riyadh',
      description:
        'Personalized treatment plans in dermatology, laser, non-surgical aesthetics, and cosmetic dentistry—combining diagnostic precision with a serene, private experience.',
      bookBtn: 'Book Your Appointment',
      waBtn: 'Chat on WhatsApp',
      trust1: 'Medical consultation prior to every treatment',
      trust2: 'Full privacy in dedicated suites',
      trust3: 'Sat – Thu: 10 AM – 10 PM',
      videoAria: 'Introductory video for Nudra Dermatology, Aesthetics & Dental Clinic',
      metricsAria: 'Key trust indicators',
      waMessage:
        'Hello, I would like to inquire about services and available appointments at Nudra Aesthetic & Dental Clinic.',
    },
    services: {
      eyebrow: 'Medical Services',
      title: 'Integrated care for your skin and smile',
      subtitle:
        'Choose a category to explore our dermatology, laser, and dental treatments. Tap any service to pre-select it directly in the booking form below.',
      tablistAria: 'Clinic service categories',
      bookService: 'Book this service',
    },
    experience: {
      eyebrow: 'Why Nudra',
      title: 'A calm clinical experience centered on safety and privacy',
      subtitle:
        'Our suites move beyond busy traditional clinics, uniting strict clinical sterilization with restful private spaces at every step of your visit.',
      suiteAlt: 'Private sterilized treatment suite inside Nudra Aesthetic Clinic',
      suiteFallback: 'Private Treatment Suite — Nudra Clinic',
    },
    doctors: {
      eyebrow: 'Medical Team',
      title: 'Board-certified consultants and trusted specialists',
      subtitle:
        'Every treatment plan is supervised by a licensed specialist to ensure accurate evaluation and the right procedure for you.',
      licensedAria: 'Licensed physician',
      consultBtn: 'Request Consultation',
    },
    booking: {
      eyebrow: 'Book an Appointment',
      title: 'Book your consultation in under a minute',
      subtitle:
        'Select your branch, treatment, and preferred time. Our reception team will reach out via WhatsApp or phone to confirm final availability.',
      branchPrefix: 'Branch:',
      districtPrefix: '',
      workingHours: 'Sat – Thu: 10 AM – 10 PM',
      selectedDoctorPrefix: 'Consultation selected with',
      selectedServicePrefix: 'Service pre-selected:',
      clearSelection: 'Clear',
      chooseBranch: 'Choose Branch',
      categoryLabel: 'Service Category',
      serviceLabel: 'Requested Service',
      periodLabel: 'Preferred Period',
      slotsLabel: 'Suggested Time Slots',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Sarah Abdullah Al-Harbi',
      nameError: 'Please enter your full name so we can reach you.',
      phoneLabel: 'Saudi Mobile Number',
      phoneError: 'Please enter a valid 10-digit Saudi mobile number starting with 05.',
      submitBtn: 'Confirm Booking Request',
      disclaimer:
        'Interactive demo form — no online payment is charged and no personal data is stored on external servers.',
      modalCloseAria: 'Close confirmation dialog',
      modalTitle: 'Your booking request has been received',
      modalSubtitle:
        'Send your request summary directly via WhatsApp to speed up confirmation with our reception team.',
      summaryRef: 'Reference',
      summaryName: 'Name',
      summaryPhone: 'Mobile',
      summaryBranch: 'Branch',
      summaryService: 'Service',
      summaryDoctor: 'Preferred Doctor',
      summaryTime: 'Preferred Time',
      waSendBtn: 'Send Confirmation on WhatsApp',
      newBookingBtn: 'New Booking',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Clear answers before your first visit',
    },
    testimonials: {
      eyebrow: 'Patient Reviews',
      title: 'Kind words from Nudra Clinic visitors',
      ratingCaption: 'Perfect 5-star rating',
      avgAria: 'Average rating 5 out of 5 stars',
      verifiedAria: 'Verified experience',
      branchPrefix: '',
      quoteOpen: '“',
      quoteClose: '”',
      ratingAria: (n: number) => `Rated ${n} out of 5 stars`,
    },
    footer: {
      blurb:
        'Trusted medical care in dermatology, laser, non-surgical aesthetics, and cosmetic dentistry—delivered in a calm, private setting in Riyadh.',
      branchesHeading: 'Branches in Riyadh',
      districtPrefix: '',
      linksHeading: 'Quick Links',
      linkServices: 'Medical Services',
      linkDoctors: 'Medical Team',
      linkExperience: 'Clinic Experience',
      linkBooking: 'Book Consultation',
      linkFaq: 'FAQ',
      linkTestimonials: 'Patient Reviews',
      waCta: 'Chat with us on WhatsApp',
      floatingWaAria: 'Quick chat on WhatsApp',
      floatingWaTitle: 'Chat on WhatsApp',
      copyright: '© 2026 Nudra Aesthetic Clinic. All rights reserved.',
      demoNote: 'Interactive demo ready for full brand customization',
      waMessage:
        'Hello, I would like to inquire and book an appointment at Nudra Aesthetic & Dental Clinic.',
    },
  },
} as const;

export function getCategoryLabel(cat: ServiceCategory, lang: Lang): string {
  return lang === 'en' ? CATEGORY_EN[cat] : cat;
}

export function getFilterTabLabel(tab: FilterTab, lang: Lang): string {
  return lang === 'en' ? FILTER_TAB_EN[tab] : tab;
}

export function getBranchInfo(branch: { name: BranchName; address: string; hours: string }, lang: Lang) {
  return lang === 'en' ? BRANCH_EN[branch.name] : branch;
}

export function getBranchName(name: BranchName, lang: Lang): string {
  return lang === 'en' ? BRANCH_EN[name].name : name;
}

export function getPeriodLabel(period: PreferredTime, lang: Lang): { label: string; hint: string } {
  if (lang === 'en') return PERIOD_EN[period];
  return period === 'صباحاً'
    ? { label: 'صباحاً', hint: '10:00 ص – 2:30 م' }
    : { label: 'مساءً', hint: '3:00 م – 9:30 م' };
}

export function getSlotLabel(slot: string, lang: Lang): string {
  return lang === 'en' ? (SLOT_EN[slot] ?? slot) : slot;
}

export function getLocalizedMetric(item: MetricItem, lang: Lang) {
  return lang === 'en' ? METRICS_EN[item.icon] : { value: item.value, label: item.label };
}

export function getLocalizedService(service: ClinicService, lang: Lang) {
  if (lang === 'ar') return service;
  const en = SERVICES_EN[service.id];
  return en ? { ...service, ...en } : service;
}

export function getLocalizedDoctor(doctor: DoctorProfile, lang: Lang) {
  if (lang === 'ar') return doctor;
  const en = DOCTORS_EN[doctor.id];
  return en ? { ...doctor, ...en } : doctor;
}

export function getLocalizedPillar(pillar: ExperiencePillar, lang: Lang) {
  if (lang === 'ar') return pillar;
  const en = EXPERIENCE_PILLARS_EN[pillar.number];
  return en ? { ...pillar, ...en } : pillar;
}

export function getLocalizedFaq(faq: FaqItem, lang: Lang) {
  if (lang === 'ar') return faq;
  const en = FAQS_EN[faq.id];
  return en ? { ...faq, ...en } : faq;
}

export function getLocalizedTestimonial(item: TestimonialItem, lang: Lang) {
  if (lang === 'ar') return item;
  const en = TESTIMONIALS_EN[item.id];
  return en ? { ...item, ...en } : item;
}
