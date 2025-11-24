import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import { TESTIMONIALS } from '../../constants';

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000); // Change testimonial every 7 seconds
    return () => clearInterval(timer);
  }, []);

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-steel-grey text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          What Our Clients Say
        </h2>

        <div className="relative max-w-3xl mx-auto animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
          <Card className="p-8 md:p-10 text-center bg-carbon-blue border-neon-cyan">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-700 ease-in-out ${
                  index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 border-2 border-neon-cyan object-cover"
                  loading="lazy"
                />
                <p className="text-xl md:text-2xl italic text-platinum-grey mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <p className="font-semibold text-white-smoke text-lg">{testimonial.name}</p>
                <p className="text-dark-text text-sm">{testimonial.title}, {testimonial.business}</p>
              </div>
            ))}
          </Card>

          {/* Testimonial navigation dots */}
          <div className="absolute -bottom-10 left-0 right-0 flex justify-center space-x-2">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                  currentTestimonial === index ? 'bg-neon-cyan' : 'bg-midnight-black hover:bg-royal-neon-blue'
                }`}
                onClick={() => goToTestimonial(index)}
                aria-label={`Show testimonial ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>

        {/* Trust Badges Placeholder */}
        <div className="mt-20 text-center animate-fade-in-slide-up" style={{animationDelay: '0.2s'}}>
          <h3 className="text-2xl font-heading font-bold text-white-smoke mb-6">
            Our Commitments & Partnerships
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <img src="https://picsum.photos/seed/compliance1/120/60" alt="Compliance Badge 1" className="h-10 opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
            <img src="https://picsum.photos/seed/compliance2/120/60" alt="Google Partner" className="h-10 opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
            <img src="https://picsum.photos/seed/compliance3/120/60" alt="Years of Experience" className="h-10 opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
            <img src="https://picsum.photos/seed/compliance4/120/60" alt="Data Security Certified" className="h-10 opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;