import React from 'react';

export default function ProgressBar({
  value = 0,
  color = 'teal',
  height = 'h-2.5',
  showLabel = false,
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const fillClass =
    color === 'purple'
      ? 'bg-gradient-to-r from-[#6C4CF1] to-[#8B5CF6]'
      : color === 'sky'
      ? 'bg-gradient-to-r from-[#29B6D1] to-[#0FAF9A]'
      : 'bg-gradient-to-r from-[#0FAF9A] to-[#29B6D1]';

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
          <span className="text-[#64748B]">Progress</span>
          <span className="text-[#18243A]">{clamped}%</span>
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-[#E5EAF2] overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500 ease-out ${fillClass}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
