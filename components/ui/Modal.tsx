import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Focus on the modal for accessibility
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = ''; // Ensure body scroll is reset on unmount
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabIndex={-1} // Make modal focusable
      ref={modalRef}
    >
      <div className="bg-steel-grey rounded-card p-6 md:p-8 max-w-lg w-full relative transform transition-all duration-300 ease-out scale-95 opacity-0 animate-fade-in-scale-up"
           style={{animationFillMode: 'forwards', animationDelay: '0.1s'}}>
        <h2 id="modal-title" className="text-2xl font-heading font-bold text-white-smoke mb-4">
          {title}
        </h2>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-dark-text hover:text-neon-cyan transition-colors duration-200"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="mt-4">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;