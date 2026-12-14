import {
  AboutPageContent,
  ContactPageContent,
  FactItem,
  HeroSlide,
  HomepageContent,
  LegalPageContent,
  Product,
  ProductsPageContent,
  SecondarySlide,
  SiteSettings,
  TeamMember,
  WebsiteUpdate
} from '../types';

type JsonModule<T> = { default?: T } & T;

function extractSlug(filePath: string): string {
  const filename = filePath.split('/').pop() || filePath;
  return filename.replace(/\.json$/i, '');
}

function unwrapJson<T>(mod: JsonModule<T> | undefined): Partial<T> {
  if (!mod || typeof mod !== 'object') return {};
  return ('default' in mod && mod.default ? mod.default : mod) as Partial<T>;
}

export function isWithinSchedule(
  enabled: boolean | undefined,
  startDate?: string,
  endDate?: string,
  now: Date = new Date()
): boolean {
  if (enabled === false) return false;
  const todayStr = now.toISOString().slice(0, 10);

  if (typeof startDate === 'string' && startDate.trim()) {
    const start = startDate.trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(start) && todayStr < start) {
      return false;
    }
  }

  if (typeof endDate === 'string' && endDate.trim()) {
    const end = endDate.trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(end) && todayStr > end) {
      return false;
    }
  }

  return true;
}

export function getSafeUrl(url?: string): { href: string; isInternal: boolean } | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { href: trimmed, isInternal: true };
  }

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'http:' ||
      parsed.protocol === 'https:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return { href: parsed.href, isInternal: false };
    }
  } catch {
    return null;
  }

  return null;
}

export function extractYoutubeVideoId(input?: string): string {
  if (typeof input !== 'string') return '2IS-Ui7yWfM';
  const trimmed = input.trim();
  if (!trimmed) return '2IS-Ui7yWfM';

  // Raw video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id) return id;
    }
    const vParam = url.searchParams.get('v');
    if (vParam) return vParam;
    const match = url.pathname.match(/\/(?:embed|shorts|v)\/([a-zA-Z0-9_-]{11})/);
    if (match?.[1]) return match[1];
  } catch {
    // Fallback to raw string if not a URL
  }

  return trimmed;
}

// ============================================================================
// Raw JSON Modules (Loaded via Vite import.meta.glob from src/content/)
// ============================================================================

const siteModules = import.meta.glob<JsonModule<SiteSettings>>(
  '../content/settings/site.json',
  { eager: true }
);

const homepageModules = import.meta.glob<JsonModule<HomepageContent>>(
  '../content/pages/homepage.json',
  { eager: true }
);

const aboutModules = import.meta.glob<JsonModule<AboutPageContent>>(
  '../content/pages/about.json',
  { eager: true }
);

const productsPageModules = import.meta.glob<JsonModule<ProductsPageContent>>(
  '../content/pages/products-page.json',
  { eager: true }
);

const contactPageModules = import.meta.glob<JsonModule<ContactPageContent>>(
  '../content/pages/contact-page.json',
  { eager: true }
);

const privacyPolicyModules = import.meta.glob<JsonModule<LegalPageContent>>(
  '../content/pages/privacy-policy.json',
  { eager: true }
);

const termsConditionsModules = import.meta.glob<JsonModule<LegalPageContent>>(
  '../content/pages/terms-conditions.json',
  { eager: true }
);

const bannerModules = import.meta.glob<JsonModule<Partial<HeroSlide>>>(
  '../content/banners/*.json',
  { eager: true }
);

const secondaryBannerModules = import.meta.glob<JsonModule<Partial<SecondarySlide>>>(
  '../content/secondary-banners/*.json',
  { eager: true }
);

interface RawProduct {
  title?: string;
  subtitle?: string;
  image?: string;
  fallbackImage?: string;
  badge?: string;
  flavorProfile?: string;
  shortDescription?: string;
  body?: string;
  description?: string;
  benefits?: string[];
  nutritionalHighlights?: string[];
  ingredients?: string;
  netWeight?: string;
  featured?: boolean;
  order?: number;
}

const productModules = import.meta.glob<JsonModule<RawProduct>>(
  '../content/products/*.json',
  { eager: true }
);

interface RawTeamMember {
  name?: string;
  role?: string;
  image?: string;
  bio?: string;
  order?: number;
}

const teamModules = import.meta.glob<JsonModule<RawTeamMember>>(
  '../content/team/*.json',
  { eager: true }
);

interface RawWebsiteUpdate {
  title?: string;
  description?: string;
  image?: string;
  date?: string;
  category?: string;
  buttonText?: string;
  buttonUrl?: string;
  published?: boolean;
}

const updateModules = import.meta.glob<JsonModule<RawWebsiteUpdate>>(
  '../content/updates/*.json',
  { eager: true }
);

// ============================================================================
// Normalized CMS Exports
// ============================================================================

const rawHomepage = unwrapJson(Object.values(homepageModules)[0]);

export const HOMEPAGE_CONTENT: HomepageContent = {
  promoBanner: {
    enabled: rawHomepage.promoBanner?.enabled === true,
    badge: rawHomepage.promoBanner?.badge?.trim() || undefined,
    text: rawHomepage.promoBanner?.text?.trim() || '',
    buttonText: rawHomepage.promoBanner?.buttonText?.trim() || undefined,
    buttonUrl: rawHomepage.promoBanner?.buttonUrl?.trim() || undefined,
    startDate: rawHomepage.promoBanner?.startDate?.trim() || undefined,
    endDate: rawHomepage.promoBanner?.endDate?.trim() || undefined
  },
  updatesSection: {
    visible: rawHomepage.updatesSection?.visible !== false,
    badge: rawHomepage.updatesSection?.badge?.trim() || 'Latest News & Offers',
    heading: rawHomepage.updatesSection?.heading?.trim() || "What's New at Juplu",
    subtitle:
      rawHomepage.updatesSection?.subtitle?.trim() ||
      'Discover our latest products, announcements and updates.'
  },
  productsSection: {
    visible: rawHomepage.productsSection?.visible !== false,
    badge: rawHomepage.productsSection?.badge?.trim() || 'Signature Flavors',
    heading: rawHomepage.productsSection?.heading?.trim() || 'Our Products',
    subtitle:
      rawHomepage.productsSection?.subtitle?.trim() ||
      'Handpicked water lily seeds (Makhana) roasted to crisp perfection and blended with authentic Indian aromatic spices.',
    buttonText: rawHomepage.productsSection?.buttonText?.trim() || 'View Full Flavor Catalog',
    buttonUrl: rawHomepage.productsSection?.buttonUrl?.trim() || '/products'
  },
  factsSection: {
    visible: rawHomepage.factsSection?.visible !== false,
    badge: rawHomepage.factsSection?.badge?.trim() || 'Pure & Wholesome Goodness',
    heading: rawHomepage.factsSection?.heading?.trim() || 'We Always Choose Best For You',
    subtitle:
      rawHomepage.factsSection?.subtitle?.trim() ||
      'From the seed harvest to your doorstep, every single packet of Juplu satisfies the highest health, purity, and hygiene standards.',
    items: Array.isArray(rawHomepage.factsSection?.items)
      ? rawHomepage.factsSection.items
          .filter((item) => item && item.enabled !== false && typeof item.title === 'string' && item.title.trim())
          .map((item, idx) => ({
            id: item.id?.trim() || `fact-${idx + 1}`,
            title: item.title.trim(),
            image: item.image?.trim() || '/img/juplu.png',
            description: item.description?.trim() || undefined,
            enabled: item.enabled !== false
          }))
      : []
  },
  secondaryBannerSection: {
    visible: rawHomepage.secondaryBannerSection?.visible !== false
  },
  gifSection: {
    visible: rawHomepage.gifSection?.visible !== false,
    heading: rawHomepage.gifSection?.heading?.trim() || 'Say NO To Unhealthy Deep-Fried Junk',
    subtitle:
      rawHomepage.gifSection?.subtitle?.trim() ||
      'Switch to smart snacking with zero guilty conscience. Juplu brings pure taste and genuine nourishment.',
    image: rawHomepage.gifSection?.image?.trim() || '/img/NO.gif',
    imageAlt: rawHomepage.gifSection?.imageAlt?.trim() || 'Say NO to junk - Juplu Healthy Snacking'
  },
  videoSection: {
    visible: rawHomepage.videoSection?.visible !== false,
    badge: rawHomepage.videoSection?.badge?.trim() || 'Watch Juplu In Action',
    heading: rawHomepage.videoSection?.heading?.trim() || 'Discover The Juplu Difference',
    subtitle:
      rawHomepage.videoSection?.subtitle?.trim() ||
      'See how our premium Makhana is harvested, roasted, and perfected for crunch lovers.',
    youtubeUrlOrId: rawHomepage.videoSection?.youtubeUrlOrId?.trim() || '2IS-Ui7yWfM'
  },
  contactSection: {
    visible: rawHomepage.contactSection?.visible !== false,
    heading: rawHomepage.contactSection?.heading?.trim() || 'Get in Touch with Juplu',
    subtitle:
      rawHomepage.contactSection?.subtitle?.trim() ||
      'Looking for retail stock, wholesale supply, or customized gift hampers? Reach out to us today.'
  }
};

export const FACTS: FactItem[] = HOMEPAGE_CONTENT.factsSection.items;

const rawSite = unwrapJson(Object.values(siteModules)[0]);

export const SITE_INFO: SiteSettings = {
  name: rawSite.name?.trim() || 'Juplu',
  tagline: rawSite.tagline?.trim() || 'Healthy & Nutrient-Rich Roasted Makhana Snacks',
  logo: rawSite.logo?.trim() || '/img/juplu.png',
  email: rawSite.email?.trim() || 'juplu.business@gmail.com',
  phone: rawSite.phone?.trim() || '+91-9341460719',
  phoneFormatted: rawSite.phoneFormatted?.trim() || '+91 93414 60719',
  whatsappUrl:
    rawSite.whatsappUrl?.trim() ||
    'https://api.whatsapp.com/send?phone=919341460719&text=Hello%20Juplu%20Team!%20I%20would%20like%20to%20know%20more%20about%20your%20products.',
  whatsappButtonLabel: rawSite.whatsappButtonLabel?.trim() || 'WhatsApp Us',
  bulkOrderUrl: rawSite.bulkOrderUrl?.trim() || 'https://forms.gle/g3eT2JWHq4oSV5EZ6',
  youtubeVideoId: extractYoutubeVideoId(HOMEPAGE_CONTENT.videoSection.youtubeUrlOrId),
  address: rawSite.address?.trim() || undefined,
  workingHours: rawSite.workingHours?.trim() || 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  social: {
    facebook: rawSite.social?.facebook?.trim() || '',
    twitter: rawSite.social?.twitter?.trim() || '',
    linkedin: rawSite.social?.linkedin?.trim() || '',
    instagram: rawSite.social?.instagram?.trim() || '',
    youtube: rawSite.social?.youtube?.trim() || '',
    googleProfile: rawSite.social?.googleProfile?.trim() || '',
    distributorForm: rawSite.social?.distributorForm?.trim() || ''
  },
  footer: {
    description:
      rawSite.footer?.description?.trim() ||
      'Juplu crafts premium roasted Makhana (foxnuts) blended with aromatic Indian spices. Nutrient-dense, roasted not fried, and packed with love for healthy snacking anytime.',
    badgeText: rawSite.footer?.badgeText?.trim() || '',
    quickLinksTitle: rawSite.footer?.quickLinksTitle?.trim() || 'Quick Links',
    exploreTitle: rawSite.footer?.exploreTitle?.trim() || 'Explore Juplu',
    connectTitle: rawSite.footer?.connectTitle?.trim() || 'Connect With Us',
    connectDescription:
      rawSite.footer?.connectDescription?.trim() ||
      'Follow our journey on social media for daily wellness tips, snack pairings, and product launches.',
    copyrightText: rawSite.footer?.copyrightText?.trim() || 'Juplu Group. All rights reserved.'
  }
};

export const HERO_SLIDES: HeroSlide[] = Object.entries(bannerModules)
  .map(([filePath, mod]) => {
    const raw = unwrapJson(mod);
    const id = extractSlug(filePath);
    return {
      id,
      title: typeof raw.title === 'string' ? raw.title.trim() : '',
      subtitle: typeof raw.subtitle === 'string' ? raw.subtitle.trim() : '',
      badge: typeof raw.badge === 'string' && raw.badge.trim() ? raw.badge.trim() : undefined,
      image: typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : '/img/1st-banner.jpg',
      mobileImage:
        typeof raw.mobileImage === 'string' && raw.mobileImage.trim()
          ? raw.mobileImage.trim()
          : undefined,
      fallback:
        typeof raw.fallback === 'string' && raw.fallback.trim() ? raw.fallback.trim() : undefined,
      buttonText:
        typeof raw.buttonText === 'string' && raw.buttonText.trim()
          ? raw.buttonText.trim()
          : undefined,
      buttonUrl:
        typeof raw.buttonUrl === 'string' && raw.buttonUrl.trim()
          ? raw.buttonUrl.trim()
          : undefined,
      secondaryButtonText:
        typeof raw.secondaryButtonText === 'string' && raw.secondaryButtonText.trim()
          ? raw.secondaryButtonText.trim()
          : undefined,
      secondaryButtonUrl:
        typeof raw.secondaryButtonUrl === 'string' && raw.secondaryButtonUrl.trim()
          ? raw.secondaryButtonUrl.trim()
          : undefined,
      enabled: raw.enabled !== false,
      order: typeof raw.order === 'number' ? raw.order : 999,
      startDate: typeof raw.startDate === 'string' ? raw.startDate.trim() : undefined,
      endDate: typeof raw.endDate === 'string' ? raw.endDate.trim() : undefined
    };
  })
  .filter((slide) => isWithinSchedule(slide.enabled, slide.startDate, slide.endDate))
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

export const SECONDARY_SLIDES: SecondarySlide[] = Object.entries(secondaryBannerModules)
  .map(([filePath, mod]) => {
    const raw = unwrapJson(mod);
    const id = extractSlug(filePath);
    return {
      id,
      title: typeof raw.title === 'string' ? raw.title.trim() : '',
      subtitle: typeof raw.subtitle === 'string' ? raw.subtitle.trim() : '',
      image: typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : '/img/STUDY BUDDY.jpg',
      mobileImage:
        typeof raw.mobileImage === 'string' && raw.mobileImage.trim()
          ? raw.mobileImage.trim()
          : undefined,
      buttonText:
        typeof raw.buttonText === 'string' && raw.buttonText.trim()
          ? raw.buttonText.trim()
          : undefined,
      buttonUrl:
        typeof raw.buttonUrl === 'string' && raw.buttonUrl.trim()
          ? raw.buttonUrl.trim()
          : undefined,
      enabled: raw.enabled !== false,
      order: typeof raw.order === 'number' ? raw.order : 999,
      startDate: typeof raw.startDate === 'string' ? raw.startDate.trim() : undefined,
      endDate: typeof raw.endDate === 'string' ? raw.endDate.trim() : undefined
    };
  })
  .filter((slide) => isWithinSchedule(slide.enabled, slide.startDate, slide.endDate))
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

export const PRODUCTS: Product[] = Object.entries(productModules)
  .map(([filePath, mod]) => {
    const raw = unwrapJson(mod);
    const id = extractSlug(filePath);
    return {
      id,
      title: typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : 'Juplu Snack',
      subtitle: typeof raw.subtitle === 'string' ? raw.subtitle.trim() : 'Roasted Makhana',
      image: typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : '/img/juplu.png',
      fallbackImage:
        typeof raw.fallbackImage === 'string' && raw.fallbackImage.trim()
          ? raw.fallbackImage.trim()
          : undefined,
      badge: typeof raw.badge === 'string' && raw.badge.trim() ? raw.badge.trim() : undefined,
      flavorProfile: typeof raw.flavorProfile === 'string' ? raw.flavorProfile.trim() : '',
      shortDescription: typeof raw.shortDescription === 'string' ? raw.shortDescription.trim() : '',
      description:
        typeof raw.body === 'string' && raw.body.trim()
          ? raw.body.trim()
          : typeof raw.description === 'string'
            ? raw.description.trim()
            : '',
      benefits: Array.isArray(raw.benefits)
        ? raw.benefits.filter((b): b is string => typeof b === 'string' && b.trim().length > 0)
        : [],
      nutritionalHighlights: Array.isArray(raw.nutritionalHighlights)
        ? raw.nutritionalHighlights.filter(
            (n): n is string => typeof n === 'string' && n.trim().length > 0
          )
        : [],
      ingredients: typeof raw.ingredients === 'string' ? raw.ingredients.trim() : '',
      netWeight:
        typeof raw.netWeight === 'string' && raw.netWeight.trim() ? raw.netWeight.trim() : undefined,
      featured: raw.featured !== false,
      order: typeof raw.order === 'number' ? raw.order : 999
    };
  })
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));

export const TEAM_MEMBERS: TeamMember[] = Object.entries(teamModules)
  .map(([filePath, mod]) => {
    const raw = unwrapJson(mod);
    const id = extractSlug(filePath);
    return {
      id,
      name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : 'Team Member',
      role: typeof raw.role === 'string' ? raw.role.trim() : '',
      image: typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : '/img/juplu.png',
      bio: typeof raw.bio === 'string' && raw.bio.trim() ? raw.bio.trim() : undefined,
      order: typeof raw.order === 'number' ? raw.order : 999
    };
  })
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name));

function parseDateTimestamp(dateStr: string): number {
  if (!dateStr) return 0;
  const ts = Date.parse(dateStr);
  return Number.isNaN(ts) ? 0 : ts;
}

export const ALL_UPDATES: WebsiteUpdate[] = Object.entries(updateModules)
  .map(([filePath, mod]) => {
    const raw = unwrapJson(mod);
    const id = extractSlug(filePath);
    return {
      id,
      title: typeof raw.title === 'string' ? raw.title.trim() : '',
      description: typeof raw.description === 'string' ? raw.description.trim() : '',
      image: typeof raw.image === 'string' && raw.image.trim() ? raw.image.trim() : undefined,
      date: typeof raw.date === 'string' ? raw.date.trim() : '',
      category:
        typeof raw.category === 'string' && raw.category.trim()
          ? raw.category.trim()
          : 'General Updates',
      buttonText:
        typeof raw.buttonText === 'string' && raw.buttonText.trim()
          ? raw.buttonText.trim()
          : undefined,
      buttonUrl:
        typeof raw.buttonUrl === 'string' && raw.buttonUrl.trim()
          ? raw.buttonUrl.trim()
          : undefined,
      published: raw.published === true
    };
  })
  .filter((item) => item.title.length > 0)
  .sort((a, b) => {
    const diff = parseDateTimestamp(b.date) - parseDateTimestamp(a.date);
    return diff !== 0 ? diff : b.id.localeCompare(a.id);
  });

export function getPublishedUpdates(limit = 3): WebsiteUpdate[] {
  return ALL_UPDATES.filter((update) => update.published === true).slice(0, limit);
}

const rawAbout = unwrapJson(Object.values(aboutModules)[0]);

export const ABOUT_CONTENT: AboutPageContent = {
  badge: rawAbout.badge?.trim() || 'Our Mission & Heritage',
  heading: rawAbout.heading?.trim() || 'About Juplu',
  quote:
    rawAbout.quote?.trim() ||
    '"The healthiest, tastiest brings wow in your mind, so, take a taste."',
  storyHeading: rawAbout.storyHeading?.trim() || 'Our Journey & Passion',
  storyBody: rawAbout.storyBody?.trim() || '',
  storyImage: rawAbout.storyImage?.trim() || undefined,
  values: Array.isArray(rawAbout.values) ? rawAbout.values : [],
  teamSection: {
    visible: rawAbout.teamSection?.visible !== false,
    badge: rawAbout.teamSection?.badge?.trim() || 'The Minds Behind Juplu',
    heading: rawAbout.teamSection?.heading?.trim() || 'Team Showcase',
    subtitle:
      rawAbout.teamSection?.subtitle?.trim() ||
      'Meet our passionate team of administrators, product innovators, designers, and creators.'
  },
  ctaSection: {
    visible: rawAbout.ctaSection?.visible !== false,
    heading: rawAbout.ctaSection?.heading?.trim() || 'Ready to Partner or Order in Bulk?',
    description:
      rawAbout.ctaSection?.description?.trim() ||
      'We partner with corporate offices, schools, supermarkets, cafes, and health outlets across India.',
    primaryButtonText: rawAbout.ctaSection?.primaryButtonText?.trim() || 'Fill Bulk Order Form',
    primaryButtonUrl: rawAbout.ctaSection?.primaryButtonUrl?.trim() || SITE_INFO.bulkOrderUrl,
    secondaryButtonText: rawAbout.ctaSection?.secondaryButtonText?.trim() || 'Chat on WhatsApp'
  }
};

const rawProductsPage = unwrapJson(Object.values(productsPageModules)[0]);

export const PRODUCTS_PAGE_CONTENT: ProductsPageContent = {
  badge: rawProductsPage.badge?.trim() || '100% Natural & Nutrient Packed',
  heading: rawProductsPage.heading?.trim() || 'Our Roasted Makhana Range',
  subtitle:
    rawProductsPage.subtitle?.trim() ||
    'Discover our crunchy super-snacks made from handpicked water lily seeds, slow roasted to perfection and dusted with aromatic spice blends.',
  whyChooseSection: {
    visible: rawProductsPage.whyChooseSection?.visible !== false,
    heading:
      rawProductsPage.whyChooseSection?.heading?.trim() ||
      'Why Choose Juplu Makhana Over Traditional Snacks?',
    subtitle:
      rawProductsPage.whyChooseSection?.subtitle?.trim() ||
      'A nutritional comparison of how our slow-roasted foxnuts elevate your everyday diet.',
    cards: Array.isArray(rawProductsPage.whyChooseSection?.cards)
      ? rawProductsPage.whyChooseSection.cards
      : []
  },
  wholesaleBanner: {
    visible: rawProductsPage.wholesaleBanner?.visible !== false,
    heading:
      rawProductsPage.wholesaleBanner?.heading?.trim() ||
      'Distribute or Stock Juplu in Your Store?',
    description:
      rawProductsPage.wholesaleBanner?.description?.trim() ||
      'We offer attractive wholesale margins, reliable supply consistency, and custom retailer displays.',
    buttonText: rawProductsPage.wholesaleBanner?.buttonText?.trim() || 'Bulk Inquiry Form',
    buttonUrl: rawProductsPage.wholesaleBanner?.buttonUrl?.trim() || SITE_INFO.bulkOrderUrl
  }
};

const rawContactPage = unwrapJson(Object.values(contactPageModules)[0]);

export const CONTACT_PAGE_CONTENT: ContactPageContent = {
  badge: rawContactPage.badge?.trim() || 'We Are Here To Help',
  heading: rawContactPage.heading?.trim() || 'Contact Us',
  subtitle:
    rawContactPage.subtitle?.trim() ||
    'Have questions regarding our products, distribution, bulk orders, or feedback? Get in touch with our team today.',
  infoHeading: rawContactPage.infoHeading?.trim() || 'Get in Touch',
  infoDescription:
    rawContactPage.infoDescription?.trim() ||
    'For any queries or concerns, please email us, call us, or simply send a WhatsApp message anytime.',
  whatsappSublabel:
    rawContactPage.whatsappSublabel?.trim() || 'Instant response during business hours',
  emailSublabel: rawContactPage.emailSublabel?.trim() || 'Replies within 24 hours',
  bulkOrderTitle: rawContactPage.bulkOrderTitle?.trim() || 'Google Form Portal',
  bulkOrderSublabel:
    rawContactPage.bulkOrderSublabel?.trim() || 'Direct institutional and corporate quotes',
  workingHoursLabel: rawContactPage.workingHoursLabel?.trim() || 'Working Hours',
  formHeading: rawContactPage.formHeading?.trim() || 'Send Us a Message',
  formSubtitle:
    rawContactPage.formSubtitle?.trim() ||
    'Fill in the form below and our team will get back to you promptly.'
};

const rawPrivacy = unwrapJson(Object.values(privacyPolicyModules)[0]);

export const PRIVACY_POLICY_CONTENT: LegalPageContent = {
  badge: rawPrivacy.badge?.trim() || 'Legal & Transparency',
  heading: rawPrivacy.heading?.trim() || 'Privacy Policy for Juplu',
  lastUpdated: rawPrivacy.lastUpdated?.trim() || undefined,
  body: rawPrivacy.body?.trim() || ''
};

const rawTerms = unwrapJson(Object.values(termsConditionsModules)[0]);

export const TERMS_CONDITIONS_CONTENT: LegalPageContent = {
  badge: rawTerms.badge?.trim() || 'Terms of Service',
  heading: rawTerms.heading?.trim() || 'Terms & Conditions',
  subtitle:
    rawTerms.subtitle?.trim() ||
    'Welcome to Juplu! Please review these terms governing use of our website and products.',
  body: rawTerms.body?.trim() || ''
};
