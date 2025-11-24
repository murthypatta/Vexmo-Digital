import React from 'react';
import Card from '../ui/Card';
import { HOW_IT_WORKS_STEPS } from '../../constants';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-carbon-blue text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Our Simple Process for Your Digital Success
        </h2>

        <div className="relative flex flex-col md:flex-row justify-between items-center md:items-stretch gap-8">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <React.Fragment key={index}>
              <Card className="flex flex-col items-center text-center p-6 md:p-8 flex-1 animate-fade-in-slide-up bg-steel-grey border-carbon-blue" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="mb-6 flex justify-center items-center">
                  <div className="bg-midnight-black p-4 rounded-full inline-flex text-neon-cyan border border-royal-neon-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={step.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold text-white-smoke mb-3">
                  {step.title}
                </h3>
                <p className="text-dark-text mb-4 leading-relaxed flex-grow">
                  {step.description}
                </p>
                <p className="text-sm font-semibold text-platinum-grey mt-auto">
                  Estimated Timeline: <span className="text-neon-cyan">{step.timeline}</span>
                </p>
              </Card>
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="relative w-full md:w-auto flex justify-center items-center py-4 md:py-0 md:px-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-royal-neon-blue hidden md:block animate-fade-in-slide-right" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{animationDelay: `${index * 0.1 + 0.05}s`}}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.827 12H5m0 0l4.72-4.72M5 12l4.72 4.72" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-royal-neon-blue md:hidden animate-fade-in-slide-down" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{animationDelay: `${index * 0.1 + 0.05}s`}}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v12.827m0 0l-4.72-4.72M12 17.827l4.72-4.72" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;