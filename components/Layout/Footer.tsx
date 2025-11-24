import React from 'react';
import { VEXMO_LOGO_SVG, NAV_LINKS, SOCIAL_LINKS } from '../../constants';

const Footer: React.FC = () => {
  const socialIcons = [
    {
      name: 'LinkedIn',
      href: SOCIAL_LINKS.linkedIn,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: SOCIAL_LINKS.whatsappDirect,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181 0 6.17.48 8.541 2.561l.623.606-1.551 5.923-1.002.593c-1.396-.443-3.664-.91-5.698-.91-4.15 0-7.142 3.033-7.142 7.228 0 1.94.577 3.731 1.547 5.109l-5.66 1.836zm6.388-3.524l-.193-.099c-1.246-.665-2.03-1.921-2.03-3.47 0-4.04 3.093-7.234 7.192-7.234 1.891 0 3.107.576 4.09 1.564.981.986 1.48 2.378 1.48 4.29 0 4.053-3.107 7.234-7.246 7.234-1.761 0-3.32-.472-4.593-1.104z"/>
        </svg>
      ),
    },
    // Add other social media icons if needed
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - 100, // Adjust for sticky header height
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-midnight-black py-12 md:py-16 text-dark-text border-t border-carbon-blue">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-full md:col-span-1">
          <a href="#hero" className="flex items-center mb-4" onClick={(e) => handleNavLinkClick(e, '#hero')}>
            <div dangerouslySetInnerHTML={{ __html: VEXMO_LOGO_SVG }} className="w-10 h-10" />
            <span className="ml-3 text-2xl font-heading font-extrabold text-white-smoke">Vexmo Digital</span>
          </a>
          <p className="text-sm">Digital marketing that builds trust for professionals.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold text-white-smoke mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="text-dark-text hover:text-neon-cyan transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold text-white-smoke mb-4">Contact Us</h4>
          <ul className="space-y-2">
            <li>
              <a href={`tel:${SOCIAL_LINKS.phone}`} className="hover:text-neon-cyan transition-colors duration-200">
                Phone: {SOCIAL_LINKS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-neon-cyan transition-colors duration-200">
                Email: {SOCIAL_LINKS.email}
              </a>
            </li>
            <li>
              <p>{SOCIAL_LINKS.officeAddress}</p>
            </li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h4 className="text-lg font-bold text-white-smoke mb-4">Connect With Us</h4>
          <div className="flex space-x-4 mb-6">
            {socialIcons.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-dark-text hover:text-neon-cyan transition-colors duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <h4 className="text-lg font-bold text-white-smoke mb-4">Newsletter</h4>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Your email for newsletter signup"
              className="flex-grow bg-steel-grey border border-carbon-blue rounded-l-button py-2 px-4 text-white-smoke focus:outline-none focus:ring-2 focus:ring-royal-neon-blue"
            />
            <button
              type="submit"
              className="bg-royal-neon-blue text-white-smoke px-4 rounded-r-button hover:bg-neon-cyan hover:text-midnight-black transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-carbon-blue text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Vexmo Digital. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-neon-cyan transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-neon-cyan transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;