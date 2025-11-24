import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { SERVICES } from '../../constants';

interface ServicesProps {
  onRequestQuote: () => void;
}

const Services: React.FC<ServicesProps> = ({ onRequestQuote }) => {
  return (
    <section id="services" className="py-16 md:py-24 bg-midnight-black text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Our Expert Digital Marketing Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <Card key={service.id} hoverLift={true} className="animate-fade-in-slide-up bg-steel-grey border-carbon-blue group">
              <h3 className="text-2xl font-heading font-bold text-white-smoke mb-4 group-hover:text-neon-cyan transition-colors duration-200">
                {service.title}
              </h3>
              <p className="text-dark-text mb-6 min-h-[60px]">{service.shortDescription}</p>

              <div className="mb-6">
                <h4 className="font-semibold text-platinum-grey mb-2">Key Benefits:</h4>
                <ul className="list-disc list-inside text-dark-text space-y-1">
                  {service.kpiBullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-royal-neon-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {service.caseStudyTeaser && (
                <div className="border-t border-carbon-blue pt-4 mt-6">
                  <p className="text-sm italic text-platinum-grey">
                    Case Study Insight: <span className="text-neon-cyan font-medium">{service.caseStudyTeaser}</span>
                  </p>
                </div>
              )}

              <div className="mt-8 flex justify-end">
                <Button onClick={onRequestQuote} variant="primary" size="sm">
                  Request a Quote
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;