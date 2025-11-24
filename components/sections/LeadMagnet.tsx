import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Checkbox from '../ui/Checkbox';

const LeadMagnet: React.FC = () => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && consent) {
      // Simulate API call
      console.log('Lead Magnet Submitted:', { email, consent });
      setSubmitted(true);
      setEmail('');
      setConsent(false);
      // In a real app, you'd send this to a backend/CRM
    } else {
      alert('Please enter your email and agree to the privacy policy.');
    }
  };

  return (
    <section id="lead-magnet" className="py-16 bg-carbon-blue text-white-smoke text-center">
      <div className="container mx-auto px-4 max-w-3xl animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white-smoke mb-4">
          Unlock Your Digital Potential
        </h2>
        <p className="text-xl md:text-2xl text-neon-cyan mb-8">
          Get a Free 10-Point Website Audit for Professionals
        </p>
        <p className="text-dark-text mb-8">
          Discover immediate opportunities to improve your website's performance, SEO, and conversion rates. Our experts will analyze your site and provide actionable insights.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-steel-grey p-6 md:p-8 rounded-card border border-carbon-blue shadow-lg">
            <Input
              type="email"
              placeholder="Enter your professional email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email for free website audit"
              className="mb-4"
            />
            <Checkbox
              label="I agree to the privacy policy and to receive marketing communications."
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            <Button type="submit" size="lg" className="w-full mt-4">
              Get My Free Audit
            </Button>
            {/* Honeypot field for basic spam prevention */}
            <input type="text" name="honeypot" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            {/* reCAPTCHA v3 option - integrate client-side and server-side verification */}
            <p className="text-xs text-dark-text mt-4">This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">Terms of Service</a> apply.</p>
          </form>
        ) : (
          <div className="bg-steel-grey p-6 md:p-8 rounded-card border border-carbon-blue shadow-lg">
            <p className="text-neon-cyan text-xl font-semibold">Thank you for your request!</p>
            <p className="text-platinum-grey mt-4">We've received your request for a free website audit. Our team will review your submission and be in touch shortly to schedule your audit.</p>
            <p className="text-dark-text mt-2">Expect to hear from us within 1-2 business days.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeadMagnet;