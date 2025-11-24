import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { ContactFormData } from '../../types';
import { SOCIAL_LINKS } from '../../constants';

interface ContactProps {
  onFormSubmitted: () => void;
}

const Contact: React.FC<ContactProps> = ({ onFormSubmitted }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    businessName: '',
    industry: 'Other',
    email: '',
    phone: '',
    website: '',
    message: '',
    preferredContactMethod: 'Email',
    preferredTime: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const industryOptions = [
    { value: 'Doctor', label: 'Doctor' },
    { value: 'Lawyer', label: 'Lawyer' },
    { value: 'Small Business', label: 'Small Business' },
    { value: 'Other', label: 'Other' },
  ];

  const preferredContactMethodOptions = [
    { value: 'Call', label: 'Call' },
    { value: 'WhatsApp', label: 'WhatsApp' },
    { value: 'Email', label: 'Email' },
  ];

  const preferredTimeOptions = [
    { value: 'Morning', label: 'Morning (9 AM - 12 PM IST)' },
    { value: 'Afternoon', label: 'Afternoon (12 PM - 3 PM IST)' },
    { value: 'Evening', label: 'Evening (3 PM - 6 PM IST)' },
    { value: 'Anytime', label: 'Anytime' },
  ];

  const validate = () => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.businessName) newErrors.businessName = 'Business Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    else if (!/^\+?\d{10,15}$/.test(formData.phone)) newErrors.phone = 'Phone number is invalid';
    if (!formData.message) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // Clear error on change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setFormSuccess(false);

    try {
      // Simulate API call to a backend service for form submission
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay
      console.log('Contact form submitted:', formData);
      setFormSuccess(true);
      setFormData({
        name: '',
        businessName: '',
        industry: 'Other',
        email: '',
        phone: '',
        website: '',
        message: '',
        preferredContactMethod: 'Email',
        preferredTime: '',
      });
      onFormSubmitted(); // Callback to parent (e.g., close modal or show global message)
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Failed to send message. Please try again.');
      setFormSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-carbon-blue text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Ready to Grow Your Business?
        </h2>
        <p className="text-lg md:text-xl text-center text-platinum-grey mb-12 max-w-2xl mx-auto animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
          Let’s discuss your goals — a short, no-obligation call can make all the difference.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="animate-fade-in-slide-right" style={{animationDelay: '0.1s'}}>
            <h3 className="text-3xl font-heading font-bold text-white-smoke mb-6">
              Send us a Message
            </h3>
            {formSuccess ? (
              <div className="bg-neon-cyan text-midnight-black p-6 rounded-card text-center">
                <p className="text-xl font-semibold mb-2">Thank You!</p>
                <p>Your message has been successfully sent. We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-steel-grey p-6 md:p-8 rounded-card border border-carbon-blue shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                  />
                  <Input
                    label="Business Name"
                    name="businessName"
                    type="text"
                    placeholder="Your Company Inc."
                    value={formData.businessName}
                    onChange={handleChange}
                    error={errors.businessName}
                    required
                  />
                </div>
                <Select
                  label="Industry"
                  name="industry"
                  options={industryOptions}
                  value={formData.industry}
                  onChange={handleChange}
                  error={errors.industry}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                  />
                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    required
                  />
                </div>
                <Input
                  label="Your Website (Optional)"
                  name="website"
                  type="url"
                  placeholder="https://www.yourwebsite.com"
                  value={formData.website}
                  onChange={handleChange}
                  error={errors.website}
                />
                <div className="mb-4">
                  <label htmlFor="message" className="block text-white-smoke text-sm font-bold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project goals and how we can help..."
                    className={`shadow appearance-none border rounded-button w-full py-3 px-4 text-white-smoke leading-tight focus:outline-none focus:ring-2 focus:ring-offset-2 bg-midnight-black border-carbon-blue focus:ring-royal-neon-blue ${errors.message ? 'border-red-500' : ''}`}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Preferred Contact Method"
                    name="preferredContactMethod"
                    options={preferredContactMethodOptions}
                    value={formData.preferredContactMethod}
                    onChange={handleChange}
                  />
                  <Select
                    label="Preferred Time for Call/Chat"
                    name="preferredTime"
                    options={preferredTimeOptions}
                    value={formData.preferredTime}
                    onChange={handleChange}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full mt-6" isLoading={isSubmitting}>
                  Request a Callback
                </Button>
                {/* Honeypot field */}
                <input type="text" name="honeypot" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                {/* reCAPTCHA v3 option */}
                <p className="text-xs text-dark-text mt-4">This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">Terms of Service</a> apply.</p>
              </form>
            )}
          </div>

          {/* Alternate Contact Methods & Map */}
          <div className="animate-fade-in-slide-left" style={{animationDelay: '0.2s'}}>
            <h3 className="text-3xl font-heading font-bold text-white-smoke mb-6">
              Reach Us Directly
            </h3>
            <div className="space-y-6 text-platinum-grey">
              <p className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-neon-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" /></svg>
                <a href={`tel:${SOCIAL_LINKS.phone}`} className="hover:text-neon-cyan">{SOCIAL_LINKS.phone}</a>
              </p>
              <p className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-neon-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-1 13H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v13a2 2 0 01-2 2z" /></svg>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-neon-cyan">{SOCIAL_LINKS.email}</a>
              </p>
              <p className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-neon-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8H7m10 0l-4 4m4-4l-4-4m-6 4v1h10v-1m-3 5h3v1h-3z" /></svg>
                <a href={SOCIAL_LINKS.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan">LinkedIn Page</a>
              </p>
              <p className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-neon-cyan flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.827 12H5m0 0l4.72-4.72M5 12l4.72 4.72" /></svg>
                <a href={SOCIAL_LINKS.whatsappAgent} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan">WhatsApp Chat</a>
              </p>
            </div>

            {/* Map Embed Placeholder */}
            <div className="mt-12">
              <h3 className="text-2xl font-heading font-bold text-white-smoke mb-4">Our Location</h3>
              <div className="bg-steel-grey rounded-card overflow-hidden aspect-video border border-carbon-blue shadow-lg">
                {/* Replace with actual Google Maps embed iframe */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1577.8396264903513!2d77.08560381669486!3d28.460064977413695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d193d5f30689b%3A0xf6f6f6f6f6f6f6f6!2sCyber%20Hub!5e0!3m2!1sen!2sin!4v1678901234567!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vexmo Digital Office Location"
                ></iframe>
              </div>
              <p className="text-sm text-dark-text mt-4 text-center">{SOCIAL_LINKS.officeAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;