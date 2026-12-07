import React from 'react';
import { getInitials } from '../../utils/helpers';

export default function Avatar({ name, color = '#6C4CF1', size = 'md', className = '' }) {
  const sizes = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  return (
    <div
      style={{ backgroundColor: color }}
      className={`${sizes[size] || sizes.md} rounded-full flex items-center justify-center font-bold text-white shrink-0 shadow-sm ${className}`}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
}
