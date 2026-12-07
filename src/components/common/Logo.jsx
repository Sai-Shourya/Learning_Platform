import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Logo({ size = 'md', showText = true }) {
  const boxSize = size === 'sm' ? 'w-8 h-8 rounded-xl' : 'w-10 h-10 rounded-2xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} bg-gradient-to-br from-[#6C4CF1] via-[#8B5CF6] to-[#29B6D1] flex items-center justify-center text-white shadow-glow shrink-0`}
      >
        <Sparkles className={iconSize} />
      </div>
      {showText && (
        <span className={`${textSize} font-extrabold tracking-tight text-[#18243A]`}>
          Learn<span className="text-[#6C4CF1]">Space</span>
        </span>
      )}
    </div>
  );
}
