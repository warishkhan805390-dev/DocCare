import {
  ArrowRight,
  Check,
  HeartPulse,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  Pill,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Video,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ArticleModal, PackagesModal, ProductModal } from './components/InfoModals';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import {
  DOCTORS,
  Doctor,
  HEALTH_ARTICLES,
  HealthArticle,
  PHARMACY_CATEGORIES,
  PRODUCTS,
  PharmacyCategory,
  Product,
  SERVICE_CARDS,
  TESTIMONIALS,
} from './data/healthcareData';

const SPECIALTY_FILTERS = ['All', 'Cardiology', 'Neurology', 'General Medicine', 'Dermatology'] as const;

function CategoryIcon({ name, className }: { name: PharmacyCategory['iconName']; className?: string }) {
  switch (name) {
    case 'pill':
      return <Pill className={className} />;
    case 'heart':
      return <HeartPulse className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'stethoscope':
      return <Stethoscope className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    default:
      return <LayoutGrid className={className} />;
  }
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('All');
  const [pharmacyCategory, setPharmacyCategory] = useState<string>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [packagesOpen, setPackagesOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const openBooking = (doctor: Doctor | null = null) => {
    setBookingDoctor(doctor);
    setBookingOpen(true);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim());
    if (!valid) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  const filteredDoctors =
    specialtyFilter === 'All'
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.specialty === specialtyFilter);

  const filteredProducts =
    pharmacyCategory === 'all'
      ? PRODUCTS.slice(0, 4)
      : PRODUCTS.filter((p) => p.categoryId === pharmacyCategory);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onOpenBooking={() => openBooking(null)} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-[clamp(2.125rem,4.2vw,3.35rem)] font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                Consultation With Our{' '}
                <span className="text-[#1B6CE5]">Veteran Doctors</span> By Video Call
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Connect directly with board-certified physicians in minutes from anywhere. Receive clear diagnoses, digital prescriptions, and same-day pharmacy delivery.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] active:scale-[0.99] text-white font-semibold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Video className="w-4 h-4" />
                  <span>Get Started</span>
                </button>
                <a
                  href="#doctors"
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm sm:text-base font-semibold text-slate-700 hover:text-[#1B6CE5] transition-colors whitespace-nowrap"
                >
                  <span>Browse Doctors</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span>24/7 Video Care</span>
                <span aria-hidden="true">·</span>
                <span>500+ Verified Specialists</span>
                <span aria-hidden="true">·</span>
                <span>Digital Prescriptions</span>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <div className="lg:col-span-6">
              <div className="relative pl-6 sm:pl-14 pb-6 sm:pb-8">
                <div className="rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 aspect-[4/3] shadow-sm">
                  <SafeImage
                    src="/src/assets/images/hero_telehealth_doctor_1795799218845.jpg"
                    alt="Doctor conducting an online video consultation at clinic desk"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Secondary arched specialist portrait matching reference layout */}
                <div className="absolute left-0 bottom-0 w-28 h-36 sm:w-40 sm:h-52 rounded-full overflow-hidden border-4 border-white bg-slate-100 shadow-lg">
                  <SafeImage
                    src="/src/assets/images/hero_specialist_inset_1795799219516.jpg"
                    alt="Hospital surgical specialist in medical scrubs"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT ARE YOU LOOKING FOR? */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              What Are You Looking For?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Choose immediate virtual care, in-clinic appointments, or doorstep wellness essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  if (card.actionType === 'booking') {
                    openBooking(null);
                  } else if (card.actionType === 'packages') {
                    setPackagesOpen(true);
                  } else {
                    const target = document.querySelector(card.targetSection);
                    target?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group text-left rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1B6CE5] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">{card.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 3. ABOUT US SPLIT SECTION */}
        <section id="about" className="bg-slate-50/80 border-y border-slate-100 py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Asymmetric Care Collage + Tabular Metrics */}
              <div className="lg:col-span-6 space-y-5">
                <div className="grid grid-cols-12 gap-4 items-stretch">
                  <div className="col-span-7 rounded-2xl overflow-hidden bg-white border border-slate-200 aspect-[4/3]">
                    <SafeImage
                      src="/src/assets/images/about_care_family_1795799220399.jpg"
                      alt="Pediatrician consulting happily with mother and young child"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 rounded-2xl overflow-hidden bg-white border border-slate-200 aspect-[3/4]">
                    <SafeImage
                      src="/src/assets/images/doctor_marcus_1795799219834.jpg"
                      alt="Senior cardiologist at DocCare"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Clean 3-column clinical metrics row */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#1B6CE5] tabular-nums">
                      20+
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">Years Experience</div>
                  </div>
                  <div className="border-l border-slate-200 pl-3 sm:pl-4">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                      500+
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">Expert Doctors</div>
                  </div>
                  <div className="border-l border-slate-200 pl-3 sm:pl-4">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                      98.4%
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">Patient Satisfaction</div>
                  </div>
                </div>
              </div>

              {/* Right: Narrative & CTA */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-sm font-semibold text-[#1B6CE5]">About Us</p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-snug [text-wrap:balance]">
                  We Provide The Best Health Care Service in Affordable Price
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  DocCare brings together primary physicians, cardiology and neurology specialists, diagnostic labs, and certified pharmacies in one connected patient experience—eliminating long waiting rooms and unpredictable bills.
                </p>

                <ul className="space-y-3 pt-1">
                  {[
                    'Verified board-certified physicians available 7 days a week',
                    'Upfront transparent consultation fees starting at $30',
                    'Digital prescriptions and lab reports stored securely in one place',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                      <Check className="w-5 h-5 text-[#1B6CE5] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPackagesOpen(true)}
                    className="px-6 py-3 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Explore Care Packages
                  </button>
                  <button
                    type="button"
                    onClick={() => openBooking(null)}
                    className="px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book Instant Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. OUR TOP RATED DOCTORS */}
        <section id="doctors" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Our Top Rated Doctors
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Select a specialist for video consultation or priority clinic visit.
              </p>
            </div>

            {/* Interactive Specialty Filter Controls */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
              {SPECIALTY_FILTERS.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSpecialtyFilter(spec)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    specialtyFilter === spec
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDoctors.map((doctor) => (
              <article
                key={doctor.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-200 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={doctor.image}
                      alt={`${doctor.name}, ${doctor.specialty}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">{doctor.name}</h3>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                      <span className="font-medium text-[#1B6CE5]">{doctor.specialty}</span>
                      <span aria-hidden="true">·</span>
                      <span>{doctor.experienceYears} yrs exp</span>
                      <span aria-hidden="true">·</span>
                      <span>{doctor.rating} ({doctor.reviewCount})</span>
                    </div>
                    <p className="text-xs text-slate-600 pt-1">
                      Next available: <span className="font-semibold text-slate-800">{doctor.nextAvailable}</span>
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    ${doctor.fee}{' '}
                    <span className="text-xs font-normal text-slate-500">/ visit</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking(doctor)}
                    className="px-4 py-2 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book Visit
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. PHARMACY STOREFRONT: CATEGORIES + PROMO BANNER + TRENDING PRODUCTS */}
        <section id="pharmacy" className="bg-slate-50/70 border-y border-slate-100 py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Shop By Categories Header + Cart Trigger */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    Shop By Categories
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Pharmacist-verified vitamins, daily care, and diagnostic kits.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#1B6CE5] text-sm font-semibold text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ShoppingBag className="w-4 h-4 text-[#1B6CE5]" />
                  <span>Pharmacy Bag</span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1B6CE5] text-xs font-bold tabular-nums">
                    {totalCartCount}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {PHARMACY_CATEGORIES.map((cat) => {
                  const active = pharmacyCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setPharmacyCategory(cat.id)}
                      className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? 'border-[#1B6CE5] bg-blue-50/70 text-[#1B6CE5]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <CategoryIcon
                        name={cat.iconName}
                        className={`w-6 h-6 ${active ? 'text-[#1B6CE5]' : 'text-slate-500'}`}
                      />
                      <span className="text-xs font-semibold whitespace-nowrap">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Promotional Wellness Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#EFF6FF] via-[#E8F1FF] to-[#DCEBFF] border border-blue-200/70 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-3">
                <p className="text-xs font-semibold text-[#1B6CE5]">Weekly Pharmacy Savings</p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 leading-snug [text-wrap:balance]">
                  Save up to 25% on Daily Multivitamins & Heart Wellness Kits
                </h3>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                  Free same-day local delivery on pharmacy orders over $50 with Cash or Card on Delivery.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setPharmacyCategory('all')}
                    className="px-5 py-2.5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Shop All Essentials
                  </button>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center md:justify-end">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden bg-white border border-blue-100 shadow-sm">
                  <SafeImage
                    src="/src/assets/images/pharmacy_vitamin_bottle_1795799221597.jpg"
                    alt="Vitality Rx Daily Multivitamin Bottle"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Trending This Week Products */}
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Trending This Week
                </h3>
                {pharmacyCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setPharmacyCategory('all')}
                    className="text-xs font-semibold text-[#1B6CE5] hover:underline cursor-pointer"
                  >
                    Show all items
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => {
                  const justAdded = recentlyAddedId === product.id;
                  return (
                    <article
                      key={product.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-200 hover:shadow-md transition-all duration-200"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="block w-full aspect-square bg-slate-100 overflow-hidden cursor-pointer text-left"
                        >
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                        <div className="p-4 sm:p-5 space-y-1.5">
                          <div className="text-xs text-slate-500">{product.category}</div>
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="text-left block w-full cursor-pointer"
                          >
                            <h4 className="text-base font-bold text-slate-900 hover:text-[#1B6CE5] transition-colors line-clamp-1">
                              {product.name}
                            </h4>
                          </button>
                          <p className="text-xs text-slate-500">{product.packSize}</p>
                        </div>
                      </div>

                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-1.5 tabular-nums">
                          <span className="text-base font-bold text-slate-900">
                            ${product.price.toFixed(2)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-slate-400 line-through">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            justAdded
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-900 hover:bg-[#1B6CE5] text-white'
                          }`}
                        >
                          {justAdded ? 'Added' : 'Add to Bag'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. KIND WORDS FROM OUR HAPPY CUSTOMERS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Kind Words From Our Happy Customers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Verified outcomes from recent video consultations and pharmacy orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <p className="text-base text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.patientName}</div>
                    <div className="text-xs text-slate-500">{item.context}</div>
                  </div>
                  <div className="text-xs font-semibold text-[#1B6CE5]">{item.outcome}</div>
                </div>
              </blockquote>
            ))}
          </div>
        </section>

        {/* 7. ESSENTIAL TIPS FOR YOU (HEALTH ARTICLES) */}
        <section id="articles" className="bg-slate-50/70 border-t border-slate-100 py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Essential Tips For You
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                  Doctor-reviewed guides for everyday preventive health.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HEALTH_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-200 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#1B6CE5]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6CE5] hover:text-[#1557BD] cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <a href="#home" className="inline-flex items-center gap-2 text-xl font-bold text-white">
                <span>
                  Doc<span className="text-blue-400">Care</span>
                </span>
              </a>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                24/7 online video consultations with board-certified doctors, transparent care packages, and certified doorstep pharmacy delivery.
              </p>
              <div className="space-y-2 text-xs text-slate-400 pt-1">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span>+1 (800) 555-0194</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>care@doccare-health.example</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>450 Medical Plaza, Boston, MA</span>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">Quick Links</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#doctors" className="hover:text-white transition-colors">
                    Our Doctors
                  </a>
                </li>
                <li>
                  <a href="#pharmacy" className="hover:text-white transition-colors">
                    Pharmacy Shop
                  </a>
                </li>
                <li>
                  <a href="#articles" className="hover:text-white transition-colors">
                    Health Tips
                  </a>
                </li>
              </ul>
            </div>

            {/* Care Services */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">Care Services</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => openBooking(null)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Video Consultation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPackagesOpen(true)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Care Packages
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Pharmacy Bag
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-sm font-bold text-white">Weekly Health Digest</h3>
              <p className="text-sm text-slate-400">
                Receive practical preventive care guides and seasonal wellness updates.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for health digest"
                  className="flex-1 rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              {newsletterStatus === 'error' && (
                <p className="text-xs text-red-400">Please enter a valid email address.</p>
              )}
              {newsletterStatus === 'subscribed' && (
                <p className="text-xs text-emerald-400">
                  Subscribed. You will receive our next weekly wellness issue.
                </p>
              )}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} DocCare Telehealth & Pharmacy. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-slate-300 transition-colors">
                Patient Privacy
              </a>
              <a href="#services" className="hover:text-slate-300 transition-colors">
                Terms of Care
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers (100% Client-Side, No Backend) */}
      <BookingModal
        isOpen={bookingOpen}
        initialDoctor={bookingDoctor}
        onClose={() => setBookingOpen(false)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookConsult={() => openBooking(null)}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <PackagesModal
        isOpen={packagesOpen}
        onClose={() => setPackagesOpen(false)}
        onSelectPlan={() => openBooking(null)}
      />
    </div>
  );
}
