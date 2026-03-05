export interface Branding {
  name: string;
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export interface Navigation {
  links: NavigationLink[];
}

export interface HeroData {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage?: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesData {
  title: string;
  items: FeatureItem[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar?: string;
}

export interface TestimonialsData {
  title: string;
  items: Testimonial[];
}

export interface PricingPlan {
  name: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  featured: boolean;
}

export interface PricingData {
  title: string;
  plans: PricingPlan[];
}

export interface CtaData {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
}

export interface FooterData {
  copyright: string;
  links: NavigationLink[];
}

export type SectionType =
  | 'hero'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'cta'
  | 'footer';

export interface Section {
  type: SectionType;
  visible: boolean;
  sortOrder: number;
  data: HeroData | FeaturesData | TestimonialsData | PricingData | CtaData | FooterData;
}

export type TemplateId = 'default' | 'premium' | 'minimal' | 'legal';

export interface TenantConfig {
  id: string;
  subdomain: string;
  templateId: TemplateId;
  branding: Branding;
  navigation: Navigation;
  sections: Section[];
}
