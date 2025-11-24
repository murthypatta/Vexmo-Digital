import React from 'react';
import Button from '../ui/Button';
import { VEXMO_LOGO_SVG } from '../../constants';

interface HeroProps {
  onBookConsultation: () => void;
  onSeePricing: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookConsultation, onSeePricing }) => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-midnight-black to-carbon-blue text-white-smoke px-4 py-20 lg:py-0">
      <div className="absolute inset-0 z-0 opacity-10">
        <img
          src="https://picsum.photos/seed/professionals/1920/1080"
          alt="Professionals collaborating in a modern office"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="container mx-auto z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-col justify-center text-center lg:text-left animate-fade-in-slide-up" style={{animationFillMode: 'forwards', animationDelay: '0.2s'}}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight mb-6 text-white-smoke drop-shadow-lg">
            Digital Growth.<br />Delivered.
          </h1>
          <p className="text-lg md:text-xl text-platinum-grey mb-8 max-w-2xl mx-auto lg:mx-0">
            Targeted websites, SEO, ads and automation for doctors, lawyers and service businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button onClick={onBookConsultation} size="lg" className="shadow-lg">
              Book Free Consultation
            </Button>
            <Button onClick={onSeePricing} variant="outline" size="lg" className="shadow-lg">
              See Pricing
            </Button>
          </div>
          {/* Microtrust Row */}
          <div className="mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-6 text-dark-text text-sm md:text-base">
            <span className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.275a1.125 1.125 0 011.233 1.233L20 19.5c0 .762-.762 1.5-1.5 1.5h-15C2.762 21 2 20.238 2 19.5l.007-13.088a1.125 1.125 0 011.233-1.233L5.5 4h13c.762 0 1.5.762 1.5 1.5v12.007z" /></svg>
              Trusted by Professionals
            </span>
            <span className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3 3 7-7M5 12a7 7 0 1114 0 7 7 0 01-14 0z" /></svg>
              Data-driven Strategies
            </span>
            <span className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3 1.343 3 3v2a3 3 0 00-3-3m0 0l.001 0M12 4a3 3 0 00-3 3v2a3 3 0 006 0V7a3 3 0 00-3-3z" /></svg>
              White-glove Support
            </span>
          </div>
        </div>

        {/* Right Column: Logo Shield (Placeholder) */}
        <div className="hidden lg:flex justify-center items-center relative animate-fade-in-slide-left" style={{animationFillMode: 'forwards', animationDelay: '0.4s'}}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div dangerouslySetInnerHTML={{ __html: VEXMO_LOGO_SVG }} className="w-96 h-96 opacity-10" />
          </div>
          <img
            src="https://picsum.photos/seed/heroillustration/800/600"
            alt="Digital marketing professionals working on strategy"
            className="w-full max-w-md xl:max-w-lg rounded-card shadow-xl object-cover border-2 border-carbon-blue"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;