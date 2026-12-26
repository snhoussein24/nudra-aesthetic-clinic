export type ServiceCategory =
  | 'الجلدية'
  | 'الليزر'
  | 'التجميل غير الجراحي'
  | 'العناية بالبشرة';

export type FilterTab = 'الكل' | ServiceCategory;

export type BranchName = 'العليا' | 'حطين' | 'الملقا';

export type PreferredTime = 'صباحاً' | 'مساءً';

export interface ClinicService {
  id: string;
  name: string;
  category: ServiceCategory;
  benefit: string;
  duration: string;
  note?: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  specialty: string;
  credentials: string;
  experience: string;
  image: string;
  imageAlt: string;
  branch: string;
}

export type MetricIconKey = 'sessions' | 'experience' | 'devices' | 'branches';

export interface MetricItem {
  value: string;
  label: string;
  icon: MetricIconKey;
}

export interface TimeSlotOption {
  value: string;
  period: PreferredTime;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  service: string;
  branch: BranchName;
  rating: 5;
  comment: string;
  dateLabel: string;
}

export const CLINIC_INFO = {
  brandAr: 'نُضرة',
  brandEn: 'Nudra Clinic',
  fullTitleAr: 'عيادة نُضرة للتجميل والجلدية',
  demoBannerText: 'نسخة عرض تجريبية — قابلة للتخصيص باسم وهوية عيادتكم',
  whatsappNumber: '966500000000',
  displayPhone: '9200 10480',
  workingHours: 'السبت - الخميس: 10 ص - 10 م',
  fridayNote: 'الجمعة: مغلق',
  email: 'care@nudraclinic.sa',
  heroImage: '/src/assets/images/hero_arabic_doctor_cutout.png',
  suiteImage: '/src/assets/images/clinic_suite_experience_1798213073442.jpg',
};

export const METRICS: MetricItem[] = [
  { value: '+12,000', label: 'جلسة ناجحة', icon: 'sessions' },
  { value: '+15 سنة', label: 'خبرة طبية', icon: 'experience' },
  { value: 'FDA & SFDA', label: 'أجهزة معتمدة عالمياً', icon: 'devices' },
  { value: 'العليا · حطين', label: 'فروعنا في الرياض', icon: 'branches' },
];

export const AVAILABLE_SLOTS: TimeSlotOption[] = [
  { value: '10:00 ص', period: 'صباحاً' },
  { value: '11:30 ص', period: 'صباحاً' },
  { value: '01:00 م', period: 'صباحاً' },
  { value: '03:30 م', period: 'مساءً' },
  { value: '05:30 م', period: 'مساءً' },
  { value: '07:30 م', period: 'مساءً' },
  { value: '09:00 م', period: 'مساءً' },
];

export const FILTER_TABS: FilterTab[] = [
  'الكل',
  'الجلدية',
  'الليزر',
  'التجميل غير الجراحي',
  'العناية بالبشرة',
];

export const BRANCHES: { name: BranchName; address: string; hours: string }[] = [
  {
    name: 'العليا',
    address: 'طريق الملك فهد، حي العليا، الرياض',
    hours: 'السبت - الخميس: 10 ص - 10 م',
  },
  {
    name: 'حطين',
    address: 'بوليفارد الأعمال، حي حطين، الرياض',
    hours: 'السبت - الخميس: 10 ص - 10 م',
  },
  {
    name: 'الملقا',
    address: 'طريق أنس بن مالك، حي الملقا، الرياض',
    hours: 'السبت - الخميس: 10 ص - 10 م',
  },
];

export const SERVICES: ClinicService[] = [
  {
    id: 'derm-consult',
    name: 'استشارة جلدية شاملة وفحص البشرة',
    category: 'الجلدية',
    benefit: 'تقييم طبي دقيق لمشكلات البشرة والشعر باستخدام التصوير التشخيصي الحديث.',
    duration: '30 دقيقة',
    note: 'يشمل خطة علاجية مكتوبة',
    image: '/src/assets/images/svc_skin_analysis_1798279226974.jpg',
    imageAlt: 'أجهزة فحص وتشخيص البشرة الحديثة على مكتب استشارة جلدية هادئ',
  },
  {
    id: 'derm-pigmentation',
    name: 'برامج علاج التصبغات والكلف',
    category: 'الجلدية',
    benefit: 'بروتوكولات طبية متدرجة لتوحيد لون البشرة وتخفيف آثار الشمس بأمان.',
    duration: '40 دقيقة',
    image: '/src/assets/images/svc_pigmentation_serum_1798279229218.jpg',
    imageAlt: 'سيرومات طبية مخصصة لعلاج التصبغات وتوحيد لون البشرة على سطح رخامي',
  },
  {
    id: 'derm-acne-scars',
    name: 'علاج آثار حب الشباب والندبات',
    category: 'الجلدية',
    benefit: 'خطة مخصصة لتحسين ملمس البشرة وتحفيز التجدد الطبيعي للطبقات العميقة.',
    duration: '45 دقيقة',
    image: '/src/assets/images/clinic_suite_experience_1798213073442.jpg',
    imageAlt: 'غرفة علاج جلدية متقدمة مخصصة لبرامج تجديد البشرة وعلاج الندبات',
    imageClassName: 'object-left',
  },
  {
    id: 'laser-hair-removal',
    name: 'إزالة الشعر بالليزر البارد',
    category: 'الليزر',
    benefit: 'أجهزة مزدوجة الطول الموجي مناسبة لمختلف درجات البشرة مع تبريد مريح.',
    duration: '30 دقيقة',
    note: 'تقييم قبل أول جلسة',
    image: '/src/assets/images/svc_laser_handpiece_1798279229908.jpg',
    imageAlt: 'مقبض ليزر طبي حديث برأس تبريد ياقوتي مريح للبشرة',
  },
  {
    id: 'laser-carbon',
    name: 'التقشير الكربوني بالليزر',
    category: 'الليزر',
    benefit: 'ينعش مظهر المسام ويمنح البشرة صفاءً متجانساً دون فترة تعافي طويلة.',
    duration: '25 دقيقة',
    image: '/src/assets/images/svc_carbon_laser_1798279229781.jpg',
    imageAlt: 'جهاز ليزر لتجديد البشرة بضوء أزرق هادئ داخل جناح طبي فاخر',
  },
  {
    id: 'laser-fractional',
    name: 'الفراكشنال ليزر لتجديد البشرة',
    category: 'الليزر',
    benefit: 'تحسين نعومة البشرة وتقليل الخطوط الدقيقة وفق ضبط يناسب نوع جلدك.',
    duration: '45 دقيقة',
    image: '/src/assets/images/svc_laser_handpiece_1798279229908.jpg',
    imageAlt: 'عدسة جهاز الليزر الطبي الدقيقة المستخدمة في تجديد نسيج البشرة',
    imageClassName: 'object-right scale-110',
  },
  {
    id: 'aes-fillers',
    name: 'الفيلر التجميلي المتوازن',
    category: 'التجميل غير الجراحي',
    benefit: 'إبراز الملامح الطبيعية وتعويض الحجم بلطف وبنتائج غير مبالغ فيها.',
    duration: '35 دقيقة',
    note: 'بإشراف طبيب استشاري',
    image: '/src/assets/images/svc_aesthetic_vials_1798279230144.jpg',
    imageAlt: 'أمبولات تجميلية معقمة مرتبة بعناية على صينية طبية بيضاء',
  },
  {
    id: 'aes-botox',
    name: 'حقن إرخاء الخطوط التعبيرية',
    category: 'التجميل غير الجراحي',
    benefit: 'مظهر أكثر راحة وحيوية للجبهة ومحيط العين مع الحفاظ على تعابير الوجه.',
    duration: '20 دقيقة',
    image: '/src/assets/images/svc_aesthetic_vials_1798279230144.jpg',
    imageAlt: 'مستحضرات الحقن التجميلي المعتمدة داخل بيئة عيادة معقمة',
    imageClassName: 'object-left scale-110',
  },
  {
    id: 'aes-skin-boosters',
    name: 'إبر النضارة وتحفيز الكولاجين',
    category: 'التجميل غير الجراحي',
    benefit: 'ترطيب عميق ومرونة ملحوظة للبشرة المرهقة بجرعات دقيقة وآمنة.',
    duration: '30 دقيقة',
    image: '/src/assets/images/svc_pigmentation_serum_1798279229218.jpg',
    imageAlt: 'قطرات نضارة وترطيب عميق صافية لتحفيز الكولاجين في البشرة',
    imageClassName: 'object-right scale-110',
  },
  {
    id: 'care-hydrafacial',
    name: 'التنظيف العميق والهيدرافيشل الطبي',
    category: 'العناية بالبشرة',
    benefit: 'تنقية لطيفة للمسام وتغذية البشرة بسيرومات طبية مرطبة ومهدئة.',
    duration: '45 دقيقة',
    image: '/src/assets/images/svc_hydrafacial_glow_1798279228419.jpg',
    imageAlt: 'مستلزمات الهيدرافيشل الطبي مع وعاء ماء نقي ومناشف قطنية فاخرة',
  },
  {
    id: 'care-cold-peel',
    name: 'التقشير البارد الآمن',
    category: 'العناية بالبشرة',
    benefit: 'تجديد هادئ لسطح البشرة مناسب للأجواء الحارة والبشرات الحساسة.',
    duration: '30 دقيقة',
    image: '/src/assets/images/svc_hydrafacial_glow_1798279228419.jpg',
    imageAlt: 'عبوة محلول بارد مرطب لتجديد البشرة الحساسة بلطف',
    imageClassName: 'object-left scale-110',
  },
  {
    id: 'care-mesotherapy',
    name: 'الميزوثيرابي المغذي للبشرة والشعر',
    category: 'العناية بالبشرة',
    benefit: 'تزويد الفروة أو البشرة بمركبات فيتامينية مختارة لدعم الحيوية والإشراق.',
    duration: '35 دقيقة',
    image: '/src/assets/images/svc_skin_analysis_1798279226974.jpg',
    imageAlt: 'جلسة تقييم وعناية طبية متكاملة لدعم حيوية البشرة والشعر',
    imageClassName: 'object-right scale-110',
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'معايير تعقيم وسلامة طبية صارمة',
    description:
      'نطبق بروتوكولات تعقيم معتمدة بين كل جلسة وأخرى، مع استخدام مستهلكات طبية فردية وأجهزة مفحوصة دورياً لضمان راحة بالك.',
  },
  {
    number: '02',
    title: 'خصوصية تامة ومساحات هادئة',
    description:
      'غرف علاج منفصلة بالكامل وأجنحة انتظار صممت بعناية لتمنحك تجربة مريحة بعيداً عن الازدحام والضوضاء.',
  },
  {
    number: '03',
    title: 'خطط علاجية مخصصة لبشرتك',
    description:
      'لا نعتمد القوالب الجاهزة؛ كل برنامج يبدأ بفحص طبي يراعي طبيعة البشرة، نمط الحياة، وتدرج النتائج على المدى المتوسط.',
  },
  {
    number: '04',
    title: 'توقعات واقعية وشفافية كاملة',
    description:
      'نشرح لك مراحل الجلسات والنتائج المتوقعة ومدة التعافي بوضوح تام قبل البدء، دون وعود مبالغ فيها أو إجراءات غير ضرورية.',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-noura',
    name: 'د. نورة العتيبي',
    title: 'استشارية الأمراض الجلدية والتجميل',
    specialty: 'الأمراض الجلدية وعلاج التصبغات',
    credentials: 'البورد السعودي للأمراض الجلدية · زمالة الجلدية التجميلية',
    experience: 'خبرة 14 عاماً',
    image: '/src/assets/images/doctor_noura_1798213075945.jpg',
    imageAlt: 'صورة الدكتورة نورة العتيبي استشارية الأمراض الجلدية والتجميل',
    branch: 'فرع العليا',
  },
  {
    id: 'dr-faisal',
    name: 'د. فيصل الدوسري',
    title: 'استشاري الجلدية وجراحة الليزر',
    specialty: 'تقنيات الليزر وعلاج الندبات',
    credentials: 'البورد الأوروبي والأمريكي في تطبيقات الليزر الطبي',
    experience: 'خبرة 16 عاماً',
    image: '/src/assets/images/doctor_faisal_1798213077235.jpg',
    imageAlt: 'صورة الدكتور فيصل الدوسري استشاري الجلدية والليزر',
    branch: 'فرع حطين',
  },
  {
    id: 'dr-reem',
    name: 'د. ريم السديري',
    title: 'أخصائية الطب التجميلي غير الجراحي',
    specialty: 'الحقن التجميلي وإبر النضارة',
    credentials: 'ماجستير الطب التجميلي — جامعة الملك سعود · عضوية ISAPS',
    experience: 'خبرة 10 أعوام',
    image: '/src/assets/images/doctor_reem_1798213075333.jpg',
    imageAlt: 'صورة الدكتورة ريم السديري أخصائية الطب التجميلي غير الجراحي',
    branch: 'فرع العليا وحطين',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-pain',
    question: 'هل الجلسات مؤلمة؟',
    answer:
      'نحرص على أن تكون التجربة مريحة قدر الإمكان. معظم جلسات العناية والليزر يصاحبها أنظمة تبريد مدمجة تقلل الإحساس بالحرارة، وفي إجراءات الحقن أو التقشير العميق نستخدم كريم تخدير موضعي طبي قبل الجلسة بوقت كافٍ.',
  },
  {
    id: 'faq-results',
    question: 'متى تظهر النتائج؟',
    answer:
      'تختلف المدة حسب نوع الإجراء وطبيعة البشرة؛ بعض العلاجات مثل تنظيف البشرة وإبر النضارة يظهر أثرها المبدئي خلال أيام قليلة، بينما تتضح نتائج الليزر وبرامج التصبغات وتحفيز الكولاجين بشكل تدريجي عبر عدة أسابيع أو جلسات متتابعة.',
  },
  {
    id: 'faq-skin-check',
    question: 'هل يوجد فحص بشرة قبل الليزر؟',
    answer:
      'نعم، تبدأ الزيارة الأولى دائماً بتقييم مختصر لنوع البشرة ولونها وحساسيتها وتاريخ التعرض للشمس أو الأدوية، وذلك لاختيار الإعدادات والطول الموجي الأنسب وضمان أعلى مستوى من الأمان والفاعلية.',
  },
  {
    id: 'faq-reschedule',
    question: 'ما هي سياسة تعديل المواعيد؟',
    answer:
      'يمكنك تعديل موعدك أو إعادة جدولته بسهولة دون أي رسوم عبر التواصل مع فريق الاستقبال على واتساب قبل الموعد بـ 24 ساعة على الأقل، حتى يتسنى لنا تنسيق الوقت البديل المناسب لك.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'سارة الحربي',
    initials: 'س',
    service: 'إزالة الشعر بالليزر البارد',
    branch: 'العليا',
    rating: 5,
    comment:
      'التجربة فاقت توقعاتي من حيث الهدوء والخصوصية. جهاز التبريد مريح جداً والفريق يشرح كل خطوة بوضوح واهتمام قبل الجلسة.',
    dateLabel: 'قبل أسبوعين',
  },
  {
    id: 'rev-2',
    name: 'محمد القحطاني',
    initials: 'م',
    service: 'استشارة جلدية وفحص البشرة',
    branch: 'حطين',
    rating: 5,
    comment:
      'دقة التشخيص عند د. فيصل ممتازة، وما فيه أي استعجال أو توصيات غير ضرورية. خرجت بخطة علاجية واضحة وواقعية ومطمئنة.',
    dateLabel: 'قبل شهر',
  },
  {
    id: 'rev-3',
    name: 'نوف الدوسري',
    initials: 'ن',
    service: 'الهيدرافيشل الطبي',
    branch: 'الملقا',
    rating: 5,
    comment:
      'بشرتي حساسة وكنت مترددة، لكن النتيجة كانت نضارة فورية وملمس ناعم بدون أي تهيج. النظافة والتعقيم في العيادة يشعرانك براحة تامة.',
    dateLabel: 'قبل 3 أسابيع',
  },
  {
    id: 'rev-4',
    name: 'لينا الشمري',
    initials: 'ل',
    service: 'الفيلر التجميلي المتوازن',
    branch: 'العليا',
    rating: 5,
    comment:
      'أكثر شيء أعجبني هو النتيجة الطبيعية غير المبالغ فيها. د. ريم استمعت لرغبتي بعناية ونصحتني بما يناسب ملامحي بكل صدق.',
    dateLabel: 'قبل شهر',
  },
  {
    id: 'rev-5',
    name: 'عبد الله المطيري',
    initials: 'ع',
    service: 'علاج آثار حب الشباب',
    branch: 'حطين',
    rating: 5,
    comment:
      'بعد التزامي ببرنامج الجلسات لاحظت فرقاً واضحاً في نعومة البشرة وتوحيد لونها. المواعيد دقيقة والاستقبال في منتهى الرقي.',
    dateLabel: 'قبل شهرين',
  },
  {
    id: 'rev-6',
    name: 'رغد الشهري',
    initials: 'ر',
    service: 'علاج التصبغات والكلف',
    branch: 'العليا',
    rating: 5,
    comment:
      'متابعة د. نورة المستمرة أحدثت فرقاً كبيراً بعد معاناة طويلة مع آثار الشمس. أسلوبها الراقي وحرصها على سلامة البشرة يميّزان العيادة فعلاً.',
    dateLabel: 'قبل 6 أسابيع',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
