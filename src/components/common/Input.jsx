import React from 'react';

export default function Input({
  label,
  error,
  icon: Icon,
  rightElement,
  className = '',
  id,
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-[#18243A]">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        <input
          id={inputId}
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18243A] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 ${
            Icon ? 'pl-10' : ''
          } ${rightElement ? 'pr-10' : ''} ${
            error
              ? 'border-[#FF7A6B] focus:border-[#FF7A6B] focus:ring-[#FF7A6B]/20'
              : 'border-[#E5EAF2] focus:border-[#6C4CF1] focus:ring-[#6C4CF1]/15'
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
        )}
      </div>
      {error && <p className="text-xs font-medium text-[#E55342]">{error}</p>}
    </div>
  );
}
