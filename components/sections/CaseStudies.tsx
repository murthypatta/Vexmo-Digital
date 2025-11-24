import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import AnimatedCounter from '../ui/AnimatedCounter';
import { CASE_STUDIES } from '../../constants';

const CaseStudies: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CASE_STUDIES.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="case-studies" className="py-16 md:py-24 bg-midnight-black text-white-smoke">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center mb-12 lg:mb-16">
          Proven Results, Real Growth
        </h2>

        {/* Animated Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
          <div className="animate-fade-in-slide-up" style={{animationDelay: '0s'}}>
            <p className="text-5xl md:text-6xl font-heading font-bold text-neon-cyan">
              <AnimatedCounter end={100} suffix="+" />
            </p>
            <p className="text-platinum-grey mt-2">Satisfied Clients</p>
          </div>
          <div className="animate-fade-in-slide-up" style={{animationDelay: '0.1s'}}>
            <p className="text-5xl md:text-6xl font-heading font-bold text-royal-neon-blue">
              <AnimatedCounter end={50000} prefix="+" />
            </p>
            <p className="text-platinum-grey mt-2">Qualified Leads Delivered</p>
          </div>
          <div className="animate-fade-in-slide-up" style={{animationDelay: '0.2s'}}>
            <p className="text-5xl md:text-6xl font-heading font-bold text-neon-cyan">
              <AnimatedCounter end={3.5} prefix="x" decimalPlaces={1} />
            </p>
            <p className="text-platinum-grey mt-2">Avg. Client ROI</p>
          </div>
        </div>

        {/* Case Study Carousel */}
        <div className="relative overflow-hidden w-full max-w-4xl mx-auto rounded-card border border-carbon-blue shadow-xl bg-steel-grey animate-fade-in-slide-up" style={{animationDelay: '0.3s'}}>
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {CASE_STUDIES.map((study, index) => (
              <div key={study.id} className="w-full flex-shrink-0 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative h-64 md:h-full rounded-card overflow-hidden">
                  <img
                    src={study.image}
                    alt={`Case study for ${study.id}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-black via-transparent to-transparent opacity-60"></div>
                  <p className="absolute bottom-4 left-4 text-neon-cyan text-lg font-semibold bg-midnight-black bg-opacity-70 px-3 py-1 rounded-button">
                    {study.metric}
                  </p>
                </div>
                <div className="text-left">
                  <h3 className="text-3xl font-heading font-bold text-white-smoke mb-4">
                    {study.metric.split(' ')[0]} <span className="text-neon-cyan">{study.metric.split(' ')[1]}</span> {study.metric.split(' ').slice(2).join(' ')}
                  </h3>
                  <p className="text-platinum-grey mb-4">{study.challenge}</p>
                  <p className="text-dark-text italic">Solution: {study.solution}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {CASE_STUDIES.map((_, index) => (
              <button
                key={index}
                className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                  currentSlide === index ? 'bg-neon-cyan' : 'bg-carbon-blue hover:bg-royal-neon-blue'
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>

        <div className="text-center mt-16 animate-fade-in-slide-up" style={{animationDelay: '0.4s'}}>
          <Button variant="outline" size="lg">
            See More Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;