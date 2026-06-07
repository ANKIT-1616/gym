export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  iconName: string; // Used to look up Lucide icons
  tag: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatarUrl: string;
  verified: boolean;
}

export interface Advantage {
  title: string;
  description: string;
  iconName: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular: boolean;
  features: string[];
  gradient: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'facilities' | 'training' | 'lifestyle';
  image: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Programs', href: '#programs' },
  { label: 'Experience', href: '#experience' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Memberships', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export const STATS: StatItem[] = [
  { value: 500, suffix: '+', label: 'Active Members', iconName: 'Users' },
  { value: 1000, suffix: '+', label: 'Transformations', iconName: 'Flame' },
  { value: 4.8, suffix: '★', label: 'Google Rating (Pushkar)', iconName: 'Star' },
  { value: 10, suffix: '+ Years', label: 'Fitness Excellence', iconName: 'Award' },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Elite Equipment',
    description: 'Train with premium strength machines, custom heavy olympic platforms, and calibrated weight plates selected for biomechanical perfection.',
    iconName: 'Dumbbell',
    gradient: 'from-orange-600/20 via-orange-900/10 to-transparent',
    borderColor: 'group-hover:border-orange-500/50',
  },
  {
    title: 'Expert Training',
    description: 'Accelerate your progress with certified trainers dedicated to precision form, customized programs, and scientific nutritional guidance.',
    iconName: 'Award',
    gradient: 'from-amber-600/20 via-amber-900/10 to-transparent',
    borderColor: 'group-hover:border-amber-500/50',
  },
  {
    title: 'Real Results',
    description: 'Transform your body and mind. Our tracking systems, structural challenges, and supportive atmosphere guarantee peak personal evolution.',
    iconName: 'TrendingUp',
    gradient: 'from-red-600/20 via-red-900/10 to-transparent',
    borderColor: 'group-hover:border-red-500/50',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    subtitle: 'Compound power development',
    description: 'Master compound movements like squats, deadlifts, and presses. Build absolute raw power and dense structural muscle under professional safety supervision.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
    iconName: 'Dumbbell',
    tag: 'Athletic Power',
  },
  {
    id: 'weightlifting',
    title: 'Weight Lifting',
    subtitle: 'Hypertrophy & definition',
    description: 'Targeted bodybuilding splits and heavy free weight sessions designed to shape aesthetic symmetry, promote lean mass gains, and master mechanical load.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    iconName: 'Activity',
    tag: 'Aesthetic Focus',
  },
  {
    id: 'fatloss',
    title: 'Fat Loss Programs',
    subtitle: 'High energy metabolic conditioning',
    description: 'Accelerate your metabolic rate, shed stubborn fat, and maintain vital muscle mass with custom-designed nutrition plans coupled with modern HIIT protocols.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    iconName: 'Flame',
    tag: 'Metabolism Boost',
  },
  {
    id: 'functional',
    title: 'Functional Fitness',
    subtitle: 'Real-world elite performance',
    description: 'Enhance your daily execution, core reactivity, balance, and athletic agility utilizing kettlebells, suspension units, and dedicated hybrid-training turf.',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
    iconName: 'Zap',
    tag: 'High Performance',
  },
  {
    id: 'cardio',
    title: 'Cardio Conditioning',
    subtitle: 'Vascular endurance & capacity',
    description: 'Improve VO2 Max, elevate cardiovascular durability, and power your endurance with high-end rowers, assault bikes, and smart commercial treadmills.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    iconName: 'Heart',
    tag: 'Vascular Endurance',
  },
  {
    id: 'mobility',
    title: 'Mobility & Recovery',
    subtitle: 'Joint durability & decompression',
    description: 'Protect your joints, expand active ranges of motion, and recover faster with targeted decompression, active stretching, and myofascial release guidance.',
    image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?q=80&w=600&auto=format&fit=crop',
    iconName: 'Compass',
    tag: 'Structural Care',
  },
];

export const THE_EXPERIENCE = [
  'Spacious Workout Area with high-velocity air-cooling',
  'Quality Equipment engineered for biomechanical excellence',
  'Professional Guidance from champion-level personal trainers',
  'Friendly Community of passionate, like-minded fitness enthusiasts',
  'Affordable Membership packages with fully transparent terms',
  'Goal-Oriented Training tailored to your specific physical destiny',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Ankit Gharu',
    role: 'Pushkar Champion Lifter',
    content: 'This is an amazing gym. The environment is absolutely electric and keeps you motivated every single day. The community acts as an active catalyst for raw strength.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    verified: true,
  },
  {
    id: 'test-2',
    name: 'Vijay Sen',
    role: 'Transformative Elite Athlete',
    content: 'Unquestionably the best place for fitness in Pushkar. High-performance design meets raw heavy lifting plates. It has everything you need to break past plateaus.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop',
    verified: true,
  },
  {
    id: 'test-3',
    name: 'Sarah Coleman',
    role: 'Traveler & Functional Trainer',
    content: 'As a traveler visiting Pushkar, finding a gym of this caliber was a dream. Phenomenal layout, top-tier free weights, and the owner is incredibly supportive and welcoming!',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    verified: true,
  },
  {
    id: 'test-4',
    name: 'Mahendra Singh',
    role: 'Powerlifter',
    content: 'Outstanding compound platforms, dense professional bumper plates, and high quality heavy-duty bars. All facilities are premium, clean, and the community is like a family.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    verified: true,
  }
];

export const MEMBERSHIPS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'BASIC ACCESS',
    price: '₹1,500',
    period: 'month',
    description: 'Perfect for self-driven individuals seeking prime iron and structural compound platforms.',
    popular: false,
    features: [
      'Full Gym Access to Premium Cardio & Dumbbell Rails',
      'Free Weight & Power Rack Access',
      'Full Locker, Restroom, and High-Velocity Cooling Access',
      'Flexible Entry Hours (6:00 AM - 10:00 PM)',
      'Complimentary Onboarding Form Assessment Checking Custom Lift Baselines',
    ],
    gradient: 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700',
  },
  {
    id: 'pro',
    name: 'PRO ELITE',
    price: '₹3,000',
    period: 'month',
    description: 'Our most popular tier. Full fitness dominance combining iron, guidance, and tracking.',
    popular: true,
    features: [
      'All BASIC Tier Access + High Performance Turf',
      '1-on-1 Dedicated Trainer Onboarding & Quarterly Programming Checkups',
      'Monthly Bio-impedance Fat Assessment & Body Composition Tracking',
      'Priority Access to Special Guest Strength Masterclasses',
      'Personal Locker Reserve Option + Premium Workout Towel Service',
    ],
    gradient: 'border-primary bg-gradient-to-b from-orange-950/20 to-zinc-950/60 shadow-lg shadow-orange-950/20 ring-1 ring-primary/30',
  },
  {
    id: 'elite',
    name: 'VIP PERSONAL LIFT',
    price: '₹6,500',
    period: 'month',
    description: 'The pinnacle of customization. Zero compromise under personal active steering.',
    popular: false,
    features: [
      'All PRO Tier Access with Unlimited Gym Entry Hours',
      'Dedicated Champion-Level Coach (Private Schedule 12 sessions/month)',
      'Fully Custom Scientific Diet Plan Syncing Daily Macros & Local Ingredients',
      'WhatsApp Coach Support with Video Form Breakdown within 12 hours',
      'Complimentary Custom Power House Gym Original Athlete Gym Tee',
    ],
    gradient: 'border-amber-500/60 bg-zinc-950/40 hover:border-amber-500 shadow-xl shadow-amber-950/10 hover:shadow-amber-500/5',
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Elite Power Rack Setup',
    category: 'facilities',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'gal-2',
    title: 'Precision Heavy Dumbbell Line',
    category: 'facilities',
    image: 'https://images.unsplash.com/photo-1637666062717-1c6bcab4a4ed?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'gal-3',
    title: 'Heavy Olympic Deadlift Plat',
    category: 'training',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'gal-4',
    title: 'Athlete Kettlebell Focus',
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'gal-5',
    title: 'Active Bar Path Performance',
    category: 'training',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'gal-6',
    title: 'Premium Studio Environment',
    category: 'facilities',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop'
  }
];
