import React from 'react';

export const Button = ({ children, className = '', variant = 'solid', size, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none';
  const variants = {
    solid: 'bg-black text-white hover:bg-gray-800',
    outline: 'border border-gray-300 text-black bg-transparent hover:bg-gray-100'
  };
  const sizes = {
    lg: 'px-6 py-3 text-lg',
    md: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1 text-sm'
  };

  return (
    <button className={`${base} ${variants[variant] || variants.solid} ${sizes[size] || ''} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
