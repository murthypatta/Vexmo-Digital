import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, className = '', id, ...props }) => {
  const inputId = id || props.name;
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={inputId} className="block text-white-smoke text-sm font-bold mb-2">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`shadow appearance-none border rounded-button w-full py-3 px-4 text-white-smoke leading-tight focus:outline-none focus:ring-2 focus:ring-offset-2 bg-steel-grey border-carbon-blue focus:ring-royal-neon-blue ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
    </div>
  );
};

export default Input;