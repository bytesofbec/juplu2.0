export interface Product {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fallbackImage?: string;
  badge?: string;
  flavorProfile: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  nutritionalHighlights: string[];
  ingredients: string;
  netWeight?: string;
  featured?: boolean;
  order?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  order?: number;
}

export interface FactItem {
  id: string;
  title: string;
  image: string;
  description?: string;
  enabled?: boolean;
}

export type UpdateCategory =
  | 'New Product'
  | 'Announcement'
  | 'Offers'
  | 'General Updates';

export interface WebsiteUpdate {
  id: string;
  title: string;
  description: string;
  image?: string;
  date: string;
  category: UpdateCategory | string;
  buttonText?: string;
  buttonUrl?: string;
  published: boolean;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  image: string;
  mobileImage?: string;
  fallback?: string;
  buttonText?: string;
  buttonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
  enabled: boolean;
  order: number;
  startDate?: string;
  endDate?: string;
}

export interface SecondarySlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  mobileImage?: string;
  buttonText?: string;
  buttonUrl?: string;
  enabled: boolean;
  order: number;
  startDate?: string;
  endDate?: string;
}

export interface HomepageContent {
  promoBanner: {
    enabled: boolean;
    badge?: string;
    text: string;
    buttonText?: string;
    buttonUrl?: string;
    startDate?: string;
    endDate?: string;
  };
  updatesSection: {
    visible: boolean;
    badge: string;
    heading: string;
    subtitle: string;
  };
  productsSection: {
    visible: boolean;
    badge: string;
    heading: string;
    subtitle: string;
    buttonText: string;
    buttonUrl: string;
  };
  factsSection: {
    visible: boolean;
    badge: string;
    heading: string;
    subtitle: string;
    items: FactItem[];
  };
  secondaryBannerSection: {
    visible: boolean;
  };
  gifSection: {
    visible: boolean;
    heading: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  videoSection: {
    visible: boolean;
    badge: string;
    heading: string;
    subtitle: string;
    youtubeUrlOrId: string;
  };
  contactSection: {
    visible: boolean;
    heading: string;
    subtitle: string;
  };
}

export interface AboutValueItem {
  title: string;
  subtitle: string;
  icon: 'Heart' | 'Award' | 'Users' | 'Sparkles' | 'ShieldCheck' | string;
}

export interface AboutPageContent {
  badge: string;
  heading: string;
  quote: string;
  storyHeading: string;
  storyBody: string;
  storyImage?: string;
  values: AboutValueItem[];
  teamSection: {
    visible: boolean;
    badge: string;
    heading: string;
    subtitle: string;
  };
  ctaSection: {
    visible: boolean;
    heading: string;
    description: string;
    primaryButtonText: string;
    primaryButtonUrl: string;
    secondaryButtonText: string;
  };
}

export interface ProductsPageContent {
  badge: string;
  heading: string;
  subtitle: string;
  whyChooseSection: {
    visible: boolean;
    heading: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
      icon: 'Zap' | 'Heart' | 'ShieldCheck' | 'Sparkles' | string;
    }[];
  };
  wholesaleBanner: {
    visible: boolean;
    heading: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface ContactPageContent {
  badge: string;
  heading: string;
  subtitle: string;
  infoHeading: string;
  infoDescription: string;
  whatsappSublabel: string;
  emailSublabel: string;
  bulkOrderTitle: string;
  bulkOrderSublabel: string;
  workingHoursLabel: string;
  formHeading: string;
  formSubtitle: string;
}

export interface LegalPageContent {
  badge: string;
  heading: string;
  subtitle?: string;
  lastUpdated?: string;
  body: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  logo: string;
  email: string;
  phone: string;
  phoneFormatted: string;
  whatsappUrl: string;
  whatsappButtonLabel: string;
  bulkOrderUrl: string;
  youtubeVideoId: string;
  address?: string;
  workingHours: string;
  social: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
    youtube: string;
    googleProfile: string;
    distributorForm: string;
  };
  footer: {
    description: string;
    badgeText: string;
    quickLinksTitle: string;
    exploreTitle: string;
    connectTitle: string;
    connectDescription: string;
    copyrightText: string;
  };
}
