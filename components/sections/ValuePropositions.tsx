import React from 'react';
import Card from '../ui/Card';
import { VALUE_PROPOSITIONS } from '../../constants';

const ValuePropositions: React.FC = () => {
  return (
    <section id="why-vexmo" className="py-16 md:py-24 bg-steel-grey text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Why Choose Vexmo Digital?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VALUE_PROPOSITIONS.map((prop, index) => (
            <Card key={index} hoverLift={true} className="text-center animate-fade-in-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="mb-6 flex justify-center items-center">
                <div className="bg-carbon-blue p-4 rounded-full inline-flex text-royal-neon-blue border border-neon-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={prop.icon} />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-heading font-bold text-white-smoke mb-3">
                {prop.title}
              </h3>
              <p className="text-dark-text leading-relaxed">
                {prop.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;