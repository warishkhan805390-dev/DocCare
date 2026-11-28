export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  targetSection: string;
  actionType: 'booking' | 'scroll-doctors' | 'scroll-pharmacy' | 'packages';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: 'Cardiology' | 'Neurology' | 'General Medicine' | 'Dermatology';
  experienceYears: number;
  rating: string;
  reviewCount: number;
  fee: number;
  nextAvailable: string;
  hospital: string;
  bio: string;
  image: string;
  slots: string[];
}

export interface PharmacyCategory {
  id: string;
  label: string;
  iconName: 'grid' | 'pill' | 'heart' | 'shield' | 'stethoscope' | 'sparkles';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  packSize: string;
  description: string;
  image: string;
  inStock: boolean;
}

export interface Testimonial {
  id: string;
  patientName: string;
  context: string;
  quote: string;
  outcome: string;
}

export interface HealthArticle {
  id: string;
  category: string;
  readTime: string;
  publishedDate: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  image: string;
}

export interface CarePackage {
  id: string;
  name: string;
  price: number;
  billing: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export const SERVICE_CARDS: ServiceCategory[] = [
  {
    id: 'video-consult',
    title: 'Video Consultation',
    subtitle: 'Connect with verified doctors in 15 mins',
    image: '/src/assets/images/hero_telehealth_doctor_1795799218845.jpg',
    targetSection: '#doctors',
    actionType: 'booking',
  },
  {
    id: 'clinic-visit',
    title: 'Clinic Appointment',
    subtitle: 'Reserve priority in-person checkups',
    image: '/src/assets/images/hero_specialist_inset_1795799219516.jpg',
    targetSection: '#doctors',
    actionType: 'scroll-doctors',
  },
  {
    id: 'pharmacy-store',
    title: 'Medicines & Wellness',
    subtitle: 'Same-day delivery of certified prescriptions',
    image: '/src/assets/images/service_pharmacy_flatlay_1795799218626.jpg',
    targetSection: '#pharmacy',
    actionType: 'scroll-pharmacy',
  },
  {
    id: 'lab-diagnostics',
    title: 'Lab & Health Packages',
    subtitle: 'Home sample pickup & digital reports',
    image: '/src/assets/images/service_stethoscope_lab_1795799219852.jpg',
    targetSection: '#about',
    actionType: 'packages',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-marcus-bennett',
    name: 'Dr. Marcus Bennett',
    specialty: 'Cardiology',
    experienceYears: 16,
    rating: '4.9',
    reviewCount: 284,
    fee: 45,
    nextAvailable: 'Today, 2:30 PM',
    hospital: 'Boston Heart & Vascular Center',
    bio: 'Board-certified preventive cardiologist specializing in hypertension management, lipid optimization, and remote ECG follow-ups.',
    image: '/src/assets/images/doctor_marcus_1795799219834.jpg',
    slots: ['Today, 2:30 PM', 'Today, 4:15 PM', 'Tomorrow, 10:00 AM', 'Tomorrow, 1:30 PM'],
  },
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    specialty: 'Neurology',
    experienceYears: 12,
    rating: '4.9',
    reviewCount: 196,
    fee: 50,
    nextAvailable: 'Today, 3:45 PM',
    hospital: 'Metro Neuro Care Institute',
    bio: 'Specialist in migraine prevention, sleep architecture, and chronic nerve pain care via structured virtual follow-up plans.',
    image: '/src/assets/images/doctor_elena_1795799220633.jpg',
    slots: ['Today, 3:45 PM', 'Today, 5:30 PM', 'Tomorrow, 9:30 AM', 'Tomorrow, 2:00 PM'],
  },
  {
    id: 'dr-arjun-sharma',
    name: 'Dr. Arjun Sharma',
    specialty: 'General Medicine',
    experienceYears: 11,
    rating: '4.8',
    reviewCount: 412,
    fee: 30,
    nextAvailable: 'Today, 1:15 PM',
    hospital: 'DocCare Primary Telehealth',
    bio: 'Primary care physician focused on acute symptom triage, seasonal illnesses, metabolic screening, and family preventive care.',
    image: '/src/assets/images/doctor_aris_1795799221154.jpg',
    slots: ['Today, 1:15 PM', 'Today, 2:00 PM', 'Today, 4:45 PM', 'Tomorrow, 11:00 AM'],
  },
  {
    id: 'dr-sophia-jenkins',
    name: 'Dr. Sophia Jenkins',
    specialty: 'Dermatology',
    experienceYears: 9,
    rating: '4.9',
    reviewCount: 229,
    fee: 40,
    nextAvailable: 'Tomorrow, 10:30 AM',
    hospital: 'ClearSkin Clinical Practice',
    bio: 'Clinical dermatologist treating acne, eczema, rosacea, and targeted skincare regimens through high-resolution video assessments.',
    image: '/src/assets/images/doctor_priya_1795799221232.jpg',
    slots: ['Tomorrow, 10:30 AM', 'Tomorrow, 12:15 PM', 'Tomorrow, 3:30 PM', 'Fri, 11:00 AM'],
  },
];

export const PHARMACY_CATEGORIES: PharmacyCategory[] = [
  { id: 'all', label: 'All Items', iconName: 'grid' },
  { id: 'vitamins', label: 'Vitamins', iconName: 'pill' },
  { id: 'heart-health', label: 'Heart Health', iconName: 'heart' },
  { id: 'immunity', label: 'Immunity', iconName: 'shield' },
  { id: 'diagnostics', label: 'Diagnostics', iconName: 'stethoscope' },
  { id: 'skin-care', label: 'Skin & Daily', iconName: 'sparkles' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'vitality-multivitamin',
    name: 'Vitality Rx Daily Multivitamin',
    category: 'Vitamins',
    categoryId: 'vitamins',
    price: 24.0,
    originalPrice: 30.0,
    packSize: '60 Capsules · 60-Day Supply',
    description:
      'Complete daily micronutrient complex with Vitamin D3, B-Complex, Zinc, and natural antioxidants formulated for energy and immune support.',
    image: '/src/assets/images/pharmacy_vitamin_bottle_1795799221597.jpg',
    inStock: true,
  },
  {
    id: 'omega-3-fish-oil',
    name: 'Omega-3 High Potency Softgels',
    category: 'Heart Health',
    categoryId: 'heart-health',
    price: 29.5,
    originalPrice: 36.0,
    packSize: '60 Softgels · 1000mg EPA/DHA',
    description:
      'Purified wild-caught fish oil delivering concentrated EPA and DHA fatty acids to support cardiovascular, joint, and cognitive function.',
    image: '/src/assets/images/pharmacy_omega_capsules_1795799222494.jpg',
    inStock: true,
  },
  {
    id: 'aurora-renewal-pack',
    name: 'Aurora Daily Wellness Pack',
    category: 'Immunity',
    categoryId: 'immunity',
    price: 38.0,
    originalPrice: 48.0,
    packSize: '28 Daily Sachets + Drops',
    description:
      'Doctor-curated monthly recovery pack pairing probiotic capsules, Vitamin C drops, and electrolyte minerals for daily resilience.',
    image: '/src/assets/images/service_pharmacy_flatlay_1795799218626.jpg',
    inStock: true,
  },
  {
    id: 'clinical-vitals-kit',
    name: 'Home Diagnostic Checkup Kit',
    category: 'Diagnostics',
    categoryId: 'diagnostics',
    price: 54.0,
    packSize: '1 Clinical Kit · Digital Chart',
    description:
      'Essential at-home vitals kit with clinical acoustic stethoscope, digital thermometer, and structured blood pressure tracking log.',
    image: '/src/assets/images/service_stethoscope_lab_1795799219852.jpg',
    inStock: true,
  },
  {
    id: 'derma-barrier-drops',
    name: 'Aurora Botanical Renewal Drops',
    category: 'Skin & Daily',
    categoryId: 'skin-care',
    price: 32.0,
    packSize: '30 ml · Amber Dropper',
    description:
      'Dermatologist-tested concentrated niacinamide and ceramide serum designed to calm sensitive skin and restore barrier hydration.',
    image: '/src/assets/images/service_pharmacy_flatlay_1795799218626.jpg',
    inStock: true,
  },
  {
    id: 'cardio-coq10-plus',
    name: 'Vitality Cardio Vitamin D3 + K2',
    category: 'Heart Health',
    categoryId: 'heart-health',
    price: 26.0,
    packSize: '60 Capsules · Vegan Formula',
    description:
      'Targeted bone and arterial wellness formula pairing bioavailable Vitamin D3 with MK-7 Vitamin K2 for optimal calcium absorption.',
    image: '/src/assets/images/pharmacy_vitamin_bottle_1795799221597.jpg',
    inStock: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Hannah Gallagher',
    context: 'Video Pediatric Visit · Austin, TX',
    quote:
      'Our daughter spiked a fever late on a Sunday evening. Within 12 minutes we were on a clear video call with Dr. Sharma, who walked us through every symptom and sent the prescription directly to our local pharmacy.',
    outcome: 'Consulted in 12 mins · Avoided urgent care wait',
  },
  {
    id: 't2',
    patientName: 'David Kowalski',
    context: 'Cardiology Follow-Up · Chicago, IL',
    quote:
      'After switching to DocCare for my quarterly blood pressure reviews, Dr. Bennett adjusted my regimen and recommended Omega-3 support. My morning readings stabilized within three weeks without taking half a day off work.',
    outcome: 'BP stabilized in 21 days · Zero clinic commute',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'telehealth-prep',
    category: 'Preventive Care',
    readTime: '4 min read',
    publishedDate: 'November 18, 2026',
    title: 'How to Prepare for Your First Video Doctor Consultation',
    excerpt:
      'A practical 5-step checklist covering lighting, vital readings, and medication lists so your 15-minute visit gets clear answers.',
    author: 'Dr. Arjun Sharma, MD',
    image: '/src/assets/images/hero_telehealth_doctor_1795799218845.jpg',
    content: [
      'Online video consultations let you speak face-to-face with a board-certified physician without clinic waiting rooms. Preparing three minutes before your call makes the diagnosis noticeably faster and more thorough.',
      'First, choose a quiet room with soft front-facing light so your doctor can clearly inspect skin tone, throat symptoms, or swelling. Have a current list of prescriptions, allergies, and recent home vitals—such as temperature or blood pressure—ready beside you.',
      'Write down your top two questions beforehand, along with when symptoms started and what has relieved or worsened them. After the call, your physician uploads a structured care summary and e-prescription straight to your DocCare profile.',
    ],
  },
  {
    id: 'heart-vitals-guide',
    category: 'Heart Health',
    readTime: '5 min read',
    publishedDate: 'November 12, 2026',
    title: 'Understanding Daily Blood Pressure & Heart Rate Trends',
    excerpt:
      'Why a single elevated reading rarely tells the full story—and how consistent morning tracking helps your cardiologist.',
    author: 'Dr. Marcus Bennett, MD',
    image: '/src/assets/images/service_stethoscope_lab_1795799219852.jpg',
    content: [
      'Blood pressure fluctuates naturally throughout the day based on hydration, caffeine intake, stress, and sleep quality. Tracking a 7-day morning baseline gives far better clinical insight than one isolated reading in a busy clinic.',
      'Sit quietly for five minutes with both feet flat on the floor and your arm supported at heart level before taking a reading. Avoid coffee or vigorous exercise for 30 minutes prior.',
      'Share your weekly average during your video check-in so your specialist can fine-tune nutrition, daily Omega-3 intake, or medication dosage safely.',
    ],
  },
  {
    id: 'family-immunity-habits',
    category: 'Family Wellness',
    readTime: '3 min read',
    publishedDate: 'November 04, 2026',
    title: 'Seasonal Immunity Habits for Busy Parents & Kids',
    excerpt:
      'Evidence-backed sleep schedules, hydration routines, and key daily micronutrients that help households stay resilient year-round.',
    author: 'Dr. Sophia Jenkins, MD',
    image: '/src/assets/images/about_care_family_1795799220399.jpg',
    content: [
      'Consistent sleep remains the single strongest predictor of immune readiness for both children and working adults. Aiming for a steady bedtime window supports overnight cellular repair.',
      'Pair whole-food meals with targeted essentials when seasonal sunlight drops—particularly Vitamin D3 and balanced B vitamins—after confirming dosages during a quick pediatric or primary care checkup.',
      'Keeping a stocked home thermometer and hydration kit ensures small symptoms are managed early with calm clinical guidance.',
    ],
  },
];

export const CARE_PACKAGES: CarePackage[] = [
  {
    id: 'basic-checkup',
    name: 'Essential Health Checkup',
    price: 49,
    billing: 'Per Visit / One-Time',
    summary: 'Ideal for routine annual screening and rapid primary care guidance.',
    features: [
      '1 HD Video Consultation with General Physician',
      'Complete Blood Count & Lipid Lab Order',
      'Digital Care Summary & E-Prescription',
      '10% off Pharmacy Wellness Orders',
    ],
  },
  {
    id: 'family-care-plus',
    name: 'Family Care Plus',
    price: 89,
    billing: 'Per Month · Up to 4 Members',
    summary: 'Unlimited video primary care and priority specialist scheduling for households.',
    recommended: true,
    features: [
      'Unlimited 24/7 Video General Consultations',
      '2 Specialist Visits Included Monthly',
      'Same-Day Free Pharmacy Medicine Delivery',
      'Annual Home Diagnostic Sample Collection',
    ],
  },
  {
    id: 'chronic-cardio',
    name: 'Heart & Metabolic Care',
    price: 69,
    billing: 'Per Month · Specialist Plan',
    summary: 'Structured ongoing support for blood pressure, cholesterol, and nutrition.',
    features: [
      'Monthly Cardiology Video Follow-Up',
      'Quarterly Lab Panel & Biomarker Review',
      'Customized Supplement & Medication Plan',
      'Direct Care Team Messaging',
    ],
  },
];
