import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { VEXMO_LOGO_SVG, NAV_LINKS } from '../../constants';

interface HeaderProps {
  onBookConsultation: () => void;
  currentTheme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBookConsultation, currentTheme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - (isScrolled ? 70 : 100), // Adjust for sticky header height
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        isScrolled ? 'bg-midnight-black bg-opacity-95 shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center h-full">
        <a href="#hero" className="flex items-center" aria-label="Vexmo Digital Home" onClick={(e) => handleNavLinkClick(e, '#hero')}>
          <div dangerouslySetInnerHTML={{ __html: VEXMO_LOGO_SVG }} className={`w-10 h-10 md:w-12 md:h-12 transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`} />
          <span className={`ml-3 text-2xl font-heading font-extrabold text-white-smoke transition-all duration-300 ${isScrolled ? 'text-xl' : 'text-2xl'}`}>
            Vexmo Digital
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className="text-white-smoke hover:text-neon-cyan transition-colors duration-200 font-medium"
            >
              {link.name}
            </a>
          ))}
          <Button onClick={onBookConsultation} size="sm" className="ml-4">
            Book Free Consultation
          </Button>
          <a href="#pricing" onClick={(e) => handleNavLinkClick(e, '#pricing')}>
            <Button variant="outline" size="sm">
              See Pricing
            </Button>
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-white-smoke hover:bg-steel-grey focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-colors duration-200"
            aria-label={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {currentTheme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h1M3 12H2m15.325-4.275l.707-.707M6.025 17.925l-.707.707M18.12 18.12l-.707-.707M6.88 6.88l-.707-.707M12 14a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-white-smoke hover:bg-steel-grey focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-colors duration-200 mr-2"
            aria-label={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {currentTheme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h1M3 12H2m15.325-4.275l.707-.707M6.025 17.925l-.707.707M18.12 18.12l-.707-.707M6.88 6.88l-.707-.707M12 14a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white-smoke focus:outline-none focus:ring-2 focus:ring-neon-cyan p-2 rounded-md"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden absolute top-full left-0 right-0 bg-midnight-black bg-opacity-95 shadow-lg py-4">
          <ul className="flex flex-col items-center space-y-4">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="text-white-smoke hover:text-neon-cyan transition-colors duration-200 text-lg font-medium"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <Button onClick={onBookConsultation} size="md">
                Book Free Consultation
              </Button>
            </li>
            <li>
              <a href="#pricing" onClick={(e) => handleNavLinkClick(e, '#pricing')}>
                <Button variant="outline" size="md">
                  See Pricing
                </Button>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;