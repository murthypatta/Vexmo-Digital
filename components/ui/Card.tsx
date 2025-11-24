import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverLift?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', hoverLift = false, ...props }) => {
  const baseStyles = 'bg-steel-grey p-8 rounded-card border border-carbon-blue';
  const hoverStyles = hoverLift ? 'transition-transform duration-300 ease-in-out hover:-translate-y-2' : '';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;