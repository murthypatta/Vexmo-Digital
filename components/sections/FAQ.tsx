import React from 'react';
import Accordion from '../ui/Accordion';
import { FAQS } from '../../constants';

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-midnight-black text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
};

export default FAQ;