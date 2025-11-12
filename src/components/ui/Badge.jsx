import React from 'react';

export const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${className}`}>{children}</span>
);

export default Badge;
