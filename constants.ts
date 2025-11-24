import { Service, ValueProposition, CaseStudy, PricingTier, Testimonial, FAQItem, LinkItem } from './types';

// Placeholder for the logo SVG. User should replace this with their actual logo.
export const VEXMO_LOGO_SVG = `
<svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M30 0L0 15L0 45L30 60L60 45L60 15L30 0Z" fill="url(#paint0_linear_1_2)"/>
<path d="M30 15L15 22.5L15 37.5L30 45L45 37.5L45 22.5L30 15Z" fill="white" fill-opacity="0.2"/>
<path d="M30 15L15 22.5L30 30L45 22.5L30 15Z" fill="url(#paint1_linear_1_2)"/>
<path d="M15 22.5L15 37.5L30 45L30 30L15 22.5Z" fill="url(#paint2_linear_1_2)"/>
<path d="M45 22.5L30 30L30 45L45 37.5L45 22.5Z" fill="url(#paint3_linear_1_2)"/>
<defs>
<linearGradient id="paint0_linear_1_2" x1="30" y1="0" x2="30" y2="60" gradientUnits="userSpaceOnUse">
<stop stop-color="#10E6E2"/>
<stop offset="1" stop-color="#006BFF"/>
</linearGradient>
<linearGradient id="paint1_linear_1_2" x1="30" y1="15" x2="30" y2="30" gradientUnits="userSpaceOnUse">
<stop stop-color="#10E6E2"/>
<stop offset="1" stop-color="#006BFF"/>
</linearGradient>
<linearGradient id="paint2_linear_1_2" x1="22.5" y1="22.5" x2="22.5" y2="45" gradientUnits="userSpaceOnUse">
<stop stop-color="#10E6E2"/>
<stop offset="1" stop-color="#006BFF"/>
</linearGradient>
<linearGradient id="paint3_linear_1_2" x1="37.5" y1="22.5" x2="37.5" y2="45" gradientUnits="userSpaceOnUse">
<stop stop-color="#10E6E2"/>
<stop offset="1" stop-color="#006BFF"/>
</linearGradient>
</defs>
</svg>
`;

export const NAV_LINKS: LinkItem[] = [
  { name: 'Services', href: '#services' },
  { name: 'Why Vexmo', href: '#why-vexmo' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'content-strategy',
    title: 'Content Strategy & Copywriting',
    shortDescription: 'Conversion-first copywriting for landing pages, lead magnets, and email flows.',
    kpiBullets: ['Higher conversion rate', 'Improved time on page'],
    caseStudyTeaser: '+30% lead magnet sign-ups for a dental clinic.',
  },
  {
    id: 'social-management',
    title: 'Social Strategy & Management',
    shortDescription: 'Platform-ready content, posting calendar, paid-social ads, community management.',
    kpiBullets: ['Increased engagement', 'More quality leads', 'Follower growth'],
    caseStudyTeaser: '+50% engagement rate for a law firm\'s LinkedIn.',
  },
  {
    id: 'seo-optimization',
    title: 'SEO Optimization & Local Rankings',
    shortDescription: 'Technical SEO, on-page, local schema & review cultivation to bring organic clients.',
    kpiBullets: ['Higher organic traffic', 'Local pack placement', 'Increased visibility'],
    caseStudyTeaser: '#1 local ranking for a specialty medical practice.',
  },
  {
    id: 'marketing-automation',
    title: 'Word Flow Automation',
    shortDescription: 'Automated nurture sequences, appointment reminders, lead scoring, and CRM workflows.',
    kpiBullets: ['Reduced lead response time', 'Higher conversion from leads to clients'],
    caseStudyTeaser: 'Automated follow-up reduced lead response time by 70%.',
  },
  {
    id: 'website-design',
    title: 'Website Design & Conversion Optimization',
    shortDescription: 'Fast, secure, compliant websites built for credibility and conversions (doctor/legal compliance options).',
    kpiBullets: ['Enhanced user experience', 'Improved site speed', 'Higher conversion rates'],
    caseStudyTeaser: 'Redesigned site led to a 25% increase in online appointment bookings.',
  },
  {
    id: 'ads-management',
    title: 'Google & Meta Ads Management',
    shortDescription: 'Targeted campaigns with ROI focus, landing page + funnel setup.',
    kpiBullets: ['Higher ROI on ad spend', 'Reduced cost per lead', 'Expanded reach'],
    caseStudyTeaser: 'Achieved 4x ROI on ad spend for a local accounting firm.',
  },
];

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    title: 'Expertise for Professionals',
    description: 'Deep understanding of regulatory environments and client acquisition for doctors, lawyers, and specialized businesses.',
    icon: 'M13 10V3L4 14V7H11V14L20 3V10H13Z' // Placeholder SVG path for an expertise icon (e.g., a shield or graduation cap)
  },
  {
    title: 'Data-driven Campaigns & Transparent Reporting',
    description: 'Campaigns built on analytics, with clear, regular reports showcasing tangible ROI.',
    icon: 'M16 11V15M12 11V15M8 11V15M12 12C12 12 12 12 12 12C12 12 12 12 12 12C12 12 12 12 12 12C12 12 12 12 12 12C12 12 12 12 12 12C12 12 12 12 12 12V11C12 11 12 11 12 11C12 11 12 11 12 11C12 11 12 11 12 11C12 11 12 11 12 11C12 11 12 11 12 11C12 11 12 11 12 11C12 11 12 11 12 11ZM20 6H4C2.89543 6 2 6.89543 2 8V21C2 22.1046 2.89543 23 4 23H20C21.1046 23 22 22.1046 22 21V8C22 6.89543 21.1046 6 20 6Z' // Placeholder SVG path for a data/chart icon
  },
  {
    title: 'White-glove Account Management & Compliance Awareness',
    description: 'Personalized service with dedicated account managers who understand and navigate industry-specific compliance needs.',
    icon: 'M12 4L12 12M12 12L15 15M12 12L9 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z' // Placeholder SVG path for a support/shield icon
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'law-firm-a',
    image: 'https://picsum.photos/seed/lawfirm/600/400',
    challenge: 'A growing law firm needed to increase its online visibility and attract high-value corporate clients.',
    solution: 'Implemented a comprehensive SEO strategy combined with targeted LinkedIn advertising and content marketing.',
    metric: '+60% Qualified Leads in 6 Months',
  },
  {
    id: 'medical-clinic-b',
    image: 'https://picsum.photos/seed/medicalclinic/600/400',
    challenge: 'A busy medical clinic struggled with patient acquisition and retention due to an outdated website and lack of digital presence.',
    solution: 'Developed a new, mobile-responsive website with integrated online booking, launched Google Ads, and set up automated patient follow-up sequences.',
    metric: '+45% Patient Leads & -20% No-Shows',
  },
  {
    id: 'small-business-c',
    image: 'https://picsum.photos/seed/smallbusiness/600/400',
    challenge: 'A local small business (boutique retailer) wanted to expand its customer base beyond its immediate vicinity.',
    solution: 'Created an e-commerce platform, optimized for local SEO, and ran engaging social media campaigns on Instagram and Facebook.',
    metric: '+75% Online Sales & +30% Local Foot Traffic',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    icon: 'M12 8C12 10.2091 10.2091 12 8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4C10.2091 4 12 5.79086 12 8ZM19 8C19 10.2091 17.2091 12 15 12C12.7909 12 11 10.2091 11 8C11 5.79086 12.7909 4 15 4C17.2091 4 19 5.79086 19 8ZM12 15V20H15L16 20L17 20V15H12ZM12 15L9 15V20H12L12 15Z', // Placeholder for Strategy icon (e.g., brain/gear)
    title: 'Strategy & Discovery',
    description: 'We begin with an in-depth analysis of your business, goals, and target audience to craft a tailored digital marketing strategy.',
    timeline: '1-2 Weeks',
  },
  {
    icon: 'M12 4V20M4 12H20M12 12L15 15M12 12L9 15', // Placeholder for Implementation icon (e.g., tools/build)
    title: 'Implementation & Launch',
    description: 'Our team expertly builds and deploys your campaigns, website, and automation workflows with precision and care.',
    timeline: '3-6 Weeks',
  },
  {
    icon: 'M12 4L12 20M4 12L20 12M12 12L15 9M12 12L9 9', // Placeholder for Growth icon (e.g., arrow up/chart)
    title: 'Growth & Optimization',
    description: 'Continuous monitoring, reporting, and optimization ensure your campaigns perform at their peak, driving sustained growth.',
    timeline: 'Ongoing',
  },
];

export const PRICING_TIERS_MONTHLY: PricingTier[] = [
  {
    name: 'Starter',
    price: '₹25,000',
    frequency: 'monthly',
    features: [
      'Basic Website (3 pages)',
      'Social Media Starter (2 platforms)',
      'Monthly Performance Reporting',
      'Email Support',
    ],
    cta: 'Get Starter',
    ctaLink: '#contact',
  },
  {
    name: 'Growth',
    price: '₹50,000',
    frequency: 'monthly',
    features: [
      'Advanced Website (5 pages + blog)',
      'Google & Meta Ads Management',
      'Comprehensive SEO Optimization',
      'Marketing Automation Setup',
      'Dedicated Account Manager',
    ],
    cta: 'Get Growth',
    ctaLink: '#contact',
  },
  {
    name: 'Premium',
    price: 'Custom Pricing',
    frequency: 'custom',
    features: [
      'Enterprise-level Web Solutions',
      'Advanced AI-driven Automation',
      'Full-scale Digital Strategy',
      '24/7 Priority Support',
      'Custom Funnel Development',
      'SLA Guaranteed',
    ],
    cta: 'Request Custom Quote',
    ctaLink: '#contact',
  },
];

export const PRICING_TIERS_YEARLY: PricingTier[] = [
  {
    name: 'Starter',
    price: '₹22,500', // ~10% discount
    frequency: 'yearly',
    features: [
      'Basic Website (3 pages)',
      'Social Media Starter (2 platforms)',
      'Monthly Performance Reporting',
      'Email Support',
      'SAVE 10% ANNUALLY!',
    ],
    cta: 'Get Starter',
    ctaLink: '#contact',
  },
  {
    name: 'Growth',
    price: '₹45,000', // ~10% discount
    frequency: 'yearly',
    features: [
      'Advanced Website (5 pages + blog)',
      'Google & Meta Ads Management',
      'Comprehensive SEO Optimization',
      'Marketing Automation Setup',
      'Dedicated Account Manager',
      'SAVE 10% ANNUALLY!',
    ],
    cta: 'Get Growth',
    ctaLink: '#contact',
  },
  {
    name: 'Premium',
    price: 'Custom Pricing',
    frequency: 'custom',
    features: [
      'Enterprise-level Web Solutions',
      'Advanced AI-driven Automation',
      'Full-scale Digital Strategy',
      '24/7 Priority Support',
      'Custom Funnel Development',
      'SLA Guaranteed',
    ],
    cta: 'Request Custom Quote',
    ctaLink: '#contact',
  },
];

export const PRICING_FAQS: FAQItem[] = [
  {
    question: 'What factors determine the custom pricing for Premium plans?',
    answer: 'Custom pricing is based on the complexity and scope of your project, including the number of services, integration requirements, scale of operations, and specific performance guarantees (SLAs). We conduct a thorough discovery process to provide an accurate quote.',
  },
  {
    question: 'Are there any long-term contracts?',
    answer: 'Our standard engagement is month-to-month for Starter and Growth plans, offering flexibility. Premium plans may involve longer-term contracts depending on the project scope and agreed-upon SLAs.',
  },
  {
    question: 'How does onboarding work?',
    answer: 'Our onboarding process typically involves a discovery call, a strategy session to align on goals, account setup, and initial campaign deployment. You\'ll be introduced to your dedicated account manager who will guide you every step of the way.',
  },
  {
    question: 'What kind of reporting can I expect?',
    answer: 'We provide detailed monthly performance reports that include key metrics, campaign insights, and strategic recommendations. Premium plans may include weekly or bi-weekly deep-dive sessions.',
  },
  {
    question: 'Do you offer services for specific industries only?',
    answer: 'While we specialize in doctors, lawyers, and professional service providers, our strategies are adaptable. We welcome inquiries from other small business owners and can tailor solutions to meet diverse needs.',
  },
];


export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Vexmo Digital completely transformed our online presence. Our patient inquiries have surged, and their team's professionalism is unmatched.",
    name: 'Dr. Priya Sharma',
    title: 'Chief Physician',
    business: 'City Healthcare Clinic',
    image: 'https://picsum.photos/seed/priyasharma/100/100',
  },
  {
    quote: "As a busy lawyer, I needed a marketing partner I could trust. Vexmo delivered, increasing our qualified lead flow and boosting our firm's credibility.",
    name: 'Anish Gupta',
    title: 'Managing Partner',
    business: 'Gupta & Associates Law',
    image: 'https://picsum.photos/seed/anishgupta/100/100',
  },
  {
    quote: "Their data-driven approach truly works. Our website traffic has doubled, and we're seeing a fantastic ROI on our ad spend. Highly recommend!",
    name: 'Sarah Chen',
    title: 'Owner',
    business: 'Elegance Boutique',
    image: 'https://picsum.photos/seed/sarahchen/100/100',
  },
  {
    quote: "The team at Vexmo is incredibly responsive and knowledgeable. They handled everything from our new website to our social media, allowing us to focus on our core business.",
    name: 'Rajesh Kumar',
    title: 'CEO',
    business: 'Tech Innovations Pvt. Ltd.',
    image: 'https://picsum.photos/seed/rajeshkumar/100/100',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'What are your typical project timelines?',
    answer: 'Project timelines vary based on scope. A new website can take 4-8 weeks, while ongoing SEO and ad campaigns begin showing significant results within 3-6 months. We provide detailed timelines after our initial consultation.',
  },
  {
    question: 'How frequently do you provide reports?',
    answer: 'We provide comprehensive monthly reports for all our clients, detailing campaign performance, key metrics, and strategic insights. Premium clients may receive bi-weekly updates and direct strategy sessions.',
  },
  {
    question: 'Which industries do you serve?',
    answer: 'We specialize in digital marketing for professionals, including doctors, lawyers, dentists, real estate agents, consultants, and other service-based small businesses. Our strategies are tailored to meet unique industry compliance and client acquisition challenges.',
  },
  {
    question: 'Can I cancel my contract anytime?',
    answer: 'Our standard agreements are month-to-month, offering flexibility. For larger projects or custom packages, specific contract terms will be outlined. We believe in earning your business through consistent results.',
  },
  {
    question: 'How do you handle compliance for healthcare and legal ads?',
    answer: 'We have a deep understanding of regulatory compliance (e.g., HIPAA, legal advertising ethics). Our strategies are designed to be effective while strictly adhering to all industry guidelines and best practices, ensuring your marketing is both powerful and compliant.',
  },
  {
    question: 'What is your approach to data privacy?',
    answer: 'Data privacy and security are paramount. We implement robust measures to protect client and customer data, complying with relevant regulations like GDPR and CCPA. All data handling is transparent and secure.',
  },
];

export const SOCIAL_LINKS = {
  linkedIn: 'https://www.linkedin.com/company/vexmodigital',
  whatsappDirect: 'https://wa.me/919876543210', // Replace with actual number
  whatsappAgent: 'https://wa.me/919876543210?text=Hi%20Vexmo,%20I%27d%20like%20to%20discuss%20digital%20marketing%20services.', // Replace with actual number
  email: 'info@vexmodigital.com',
  phone: '+91 98765 43210', // Replace with actual number
  officeAddress: '123 Digital Hub, Cyber City, Gurugram, India', // Replace with actual address
};
