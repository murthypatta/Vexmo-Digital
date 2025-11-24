import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Accordion from '../ui/Accordion';
import { PRICING_TIERS_MONTHLY, PRICING_TIERS_YEARLY, PRICING_FAQS } from '../../constants';

interface PricingProps {
  onRequestQuote: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onRequestQuote }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const pricingTiers = billingCycle === 'monthly' ? PRICING_TIERS_MONTHLY : PRICING_TIERS_YEARLY;

  const handleCtaClick = (ctaLink: string) => {
    if (ctaLink === '#contact') {
      onRequestQuote();
    } else {
      // Handle other potential links if any
      window.location.hash = ctaLink;
    }
  };

  return (
    <section id="pricing" className="py-16 md:py-24 bg-midnight-black text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Flexible Plans for Every Professional
        </h2>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12 animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
          <div className="inline-flex bg-steel-grey rounded-card p-1 border border-carbon-blue">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`py-2 px-6 rounded-button text-sm md:text-base font-semibold transition-all duration-300 ${
                billingCycle === 'monthly' ? 'bg-neon-cyan text-midnight-black' : 'text-platinum-grey hover:bg-carbon-blue'
              }`}
              aria-pressed={billingCycle === 'monthly'}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`py-2 px-6 rounded-button text-sm md:text-base font-semibold transition-all duration-300 relative ${
                billingCycle === 'yearly' ? 'bg-neon-cyan text-midnight-black' : 'text-platinum-grey hover:bg-carbon-blue'
              }`}
              aria-pressed={billingCycle === 'yearly'}
            >
              Yearly <span className="absolute -top-3 right-0 bg-royal-neon-blue text-white-smoke text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">Save 10%</span>
            </button>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {pricingTiers.map((tier, index) => (
            <Card key={tier.name} hoverLift={true} className={`flex flex-col animate-fade-in-slide-up ${index === 1 ? 'border-neon-cyan scale-105' : ''}`} style={{animationDelay: `${index * 0.1 + 0.1}s`}}>
              <h3 className="text-3xl font-heading font-bold text-white-smoke mb-3">
                {tier.name}
              </h3>
              <p className="text-dark-text mb-6 min-h-[40px]">
                {tier.name === 'Starter' && 'Ideal for new businesses establishing a digital footprint.'}
                {tier.name === 'Growth' && 'Perfect for professionals aiming for significant client acquisition.'}
                {tier.name === 'Premium' && 'Custom strategies for market leaders requiring bespoke solutions.'}
              </p>

              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-heading font-bold text-neon-cyan">
                  {tier.price}
                </span>
                {tier.frequency !== 'custom' && (
                  <span className="ml-2 text-platinum-grey text-lg">/{tier.frequency === 'monthly' ? 'month' : 'year'}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-dark-text">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-royal-neon-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handleCtaClick(tier.ctaLink)}
                variant={tier.name === 'Growth' ? 'primary' : 'secondary'}
                size="lg"
                className="w-full mt-auto"
              >
                {tier.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* Pricing FAQs */}
        <div className="max-w-3xl mx-auto animate-fade-in-slide-up" style={{animationDelay: '0.4s'}}>
          <h3 className="text-3xl font-heading font-bold text-white-smoke text-center mb-8">
            Frequently Asked Questions about Pricing
          </h3>
          <Accordion items={PRICING_FAQS} />
        </div>
      </div>
    </section>
  );
};

export default Pricing;