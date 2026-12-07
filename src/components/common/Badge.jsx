import React from 'react';

const TONES = {
  purple: 'bg-[#F0EBFF] text-[#6C4CF1] border-[#DDD3FE]',
  teal: 'bg-[#E5F8F4] text-[#0FAF9A] border-[#BEECE3]',
  coral: 'bg-[#FFF0ED] text-[#FF7A6B] border-[#FFD4CE]',
  sky: 'bg-[#E8F8FC] text-[#1E8EA6] border-[#C1ECF5]',
  amber: 'bg-[#FFF6E5] text-[#D9820B] border-[#FCE1AD]',
  neutral: 'bg-slate-100 text-[#64748B] border-slate-200',
};

export default function Badge({ children, tone = 'purple', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        TONES[tone] || TONES.purple
      } ${className}`}
    >
      {children}
    </span>
  );
}
