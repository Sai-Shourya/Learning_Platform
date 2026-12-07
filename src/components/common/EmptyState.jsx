import React from 'react';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  tone = 'purple',
}) {
  const iconBg =
    tone === 'teal'
      ? 'bg-[#E5F8F4] text-[#0FAF9A]'
      : tone === 'coral'
      ? 'bg-[#FFF0ED] text-[#FF7A6B]'
      : 'bg-[#F0EBFF] text-[#6C4CF1]';

  return (
    <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${iconBg}`}>
          <Icon className="w-7 h-7" />
        </div>
      )}
      <h3 className="text-lg font-bold text-[#18243A] mb-1.5">{title}</h3>
      <p className="text-sm text-[#64748B] max-w-md mb-5 leading-relaxed">{description}</p>
      {action}
    </div>
  );
}
