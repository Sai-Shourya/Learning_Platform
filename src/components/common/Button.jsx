import React from 'react';

const VARIANTS = {
  primary:
    'bg-[#6C4CF1] hover:bg-[#5B3CE0] text-white shadow-sm hover:shadow-glow border border-transparent',
  secondary:
    'bg-[#F0EBFF] hover:bg-[#E4DBFF] text-[#6C4CF1] border border-[#DDD3FE]',
  teal:
    'bg-[#0FAF9A] hover:bg-[#0C9986] text-white shadow-sm border border-transparent',
  coral:
    'bg-[#FF7A6B] hover:bg-[#F26656] text-white shadow-sm border border-transparent',
  outline:
    'bg-white hover:bg-[#F7F8FC] text-[#18243A] border border-[#E5EAF2] hover:border-[#CBD5E1]',
  ghost:
    'bg-transparent hover:bg-[#F0EBFF]/60 text-[#64748B] hover:text-[#18243A] border border-transparent',
  danger:
    'bg-[#FF7A6B] hover:bg-[#E55342] text-white shadow-sm border border-transparent',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs rounded-xl gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-2xl gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/30 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
