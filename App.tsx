import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import MobileCta from './components/Layout/MobileCta';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import ValuePropositions from './components/sections/ValuePropositions';
import CaseStudies from './components/sections/CaseStudies';
import HowItWorks from './components/sections/HowItWorks';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import LeadMagnet from './components/sections/LeadMagnet';
import Contact from './components/sections/Contact';
import FAQ from './components/sections/FAQ';
import Modal from './components/ui/Modal';
import { SERVICES, FAQS, TESTIMONIALS, SOCIAL_LINKS } from './constants';
import { Type } from '@google/genai'; // Assuming Type enum for schema structure

const App: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Initialize theme from localStorage or default to 'dark'
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      return savedTheme === 'light' ? 'light' : 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    // Apply theme class to HTML element
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  }, []);

  const openContactModal = useCallback(() => {
    setIsContactModalOpen(true);
  }, []);

  const closeContactModal = useCallback(() => {
    setIsContactModalOpen(false);
  }, []);

  const handlePricingCta = useCallback(() => {
    // Scroll to pricing section if not in modal context
    const pricingElement = document.getElementById('pricing');
    if (pricingElement) {
      window.scrollTo({
        top: pricingElement.getBoundingClientRect().top + window.scrollY - 80, // Adjust for sticky header
        behavior: 'smooth',
      });
    }
  }, []);

  // JSON-LD Structured Data
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Vexmo Digital",
    "image": "https://www.vexmodigital.com/logo.png", // Replace with actual logo URL
    "url": "https://www.vexmodigital.com/",
    "telephone": SOCIAL_LINKS.phone,
    "email": SOCIAL_LINKS.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Digital Hub",
      "addressLocality": "Gurugram",
      "addressRegion": "HR",
      "postalCode": "122001", // Placeholder, replace with actual
      "addressCountry": "IN"
    },
    "hasMap": "https://www.google.com/maps/embed?pb=!1m18!1m12...", // Replace with actual map embed URL
    "openingHours": "Mo-Fr 09:00-18:00",
    "priceRange": "$$$",
    "sameAs": [
      SOCIAL_LINKS.linkedIn,
      SOCIAL_LINKS.whatsappDirect,
      // Add other social media links
    ],
    "serviceType": [
      "Digital Marketing Agency",
      "SEO Consultant",
      "Web Design Company",
      "Social Media Marketing",
      "Marketing Automation"
    ]
  };

  const serviceSchemas = SERVICES.map(service => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "description": service.shortDescription,
    "provider": localBusinessSchema,
    "url": `https://www.vexmodigital.com/#${service.id}`,
    "areaServed": {
      "@type": "Place",
      "name": "India" // Or specific regions
    }
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": TESTIMONIALS.map((testimonial, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Review",
        "reviewBody": testimonial.quote,
        "author": {
          "@type": "Person",
          "name": testimonial.name
        },
        "itemReviewed": {
          "@type": "LocalBusiness",
          "name": "Vexmo Digital"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5" // Assuming all testimonials are 5-star
        },
        "publisher": {
          "@type": "Organization",
          "name": "Vexmo Digital"
        }
      }
    }))
  };


  return (
    <div className={`app-container ${theme} transition-colors duration-500`}>
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchemas) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />

      <Header onBookConsultation={openContactModal} currentTheme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero onBookConsultation={openContactModal} onSeePricing={handlePricingCta} />
        <Services onRequestQuote={openContactModal} />
        <ValuePropositions />
        <CaseStudies />
        <HowItWorks />
        <Pricing onRequestQuote={openContactModal} />
        <Testimonials />
        <LeadMagnet />
        <Contact onFormSubmitted={closeContactModal} />
        <FAQ />
      </main>

      <Footer />

      <MobileCta onBookConsultation={openContactModal} />

      <Modal isOpen={isContactModalOpen} onClose={closeContactModal} title="Book Your Free Consultation">
        <Contact onFormSubmitted={closeContactModal} />
      </Modal>
    </div>
  );
};

export default App;
