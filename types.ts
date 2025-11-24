export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  kpiBullets: string[];
  caseStudyTeaser?: string;
}

export interface ValueProposition {
  title: string;
  description: string;
  icon: string; // Tailwind icon class or SVG string
}

export interface CaseStudy {
  id: string;
  image: string;
  challenge: string;
  solution: string;
  metric: string;
}

export interface PricingTier {
  name: string;
  price: string;
  frequency: 'monthly' | 'yearly' | 'custom';
  features: string[];
  cta: string;
  ctaLink: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  business: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  businessName: string;
  industry: 'Doctor' | 'Lawyer' | 'Small Business' | 'Other';
  email: string;
  phone: string;
  website?: string;
  message: string;
  preferredContactMethod: 'Call' | 'WhatsApp' | 'Email';
  preferredTime: string;
}

export interface LinkItem {
  name: string;
  href: string;
}

export type Theme = 'dark' | 'light';
