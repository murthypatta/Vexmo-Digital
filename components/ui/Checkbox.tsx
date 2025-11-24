import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, id, ...props }) => {
  const checkboxId = id || props.name || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
  return (
    <div className="flex items-center mb-4">
      <input
        id={checkboxId}
        type="checkbox"
        className="form-checkbox h-5 w-5 text-neon-cyan bg-steel-grey border-carbon-blue rounded focus:ring-neon-cyan focus:ring-offset-midnight-black"
        {...props}
      />
      {label && (
        <label htmlFor={checkboxId} className="ml-2 text-white-smoke cursor-pointer text-sm">
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;