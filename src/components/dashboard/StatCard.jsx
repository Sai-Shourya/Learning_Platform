import React from 'react';

const TONES = {
  purple: {
    card: 'bg-[#F0EBFF]/75 border-[#DDD3FE]',
    iconBg: 'bg-[#6C4CF1] text-white',
    text: 'text-[#6C4CF1]',
  },
  teal: {
    card: 'bg-[#E5F8F4]/85 border-[#BEECE3]',
    iconBg: 'bg-[#0FAF9A] text-white',
    text: 'text-[#0FAF9A]',
  },
  coral: {
    card: 'bg-[#FFF0ED]/85 border-[#FFD4CE]',
    iconBg: 'bg-[#FF7A6B] text-white',
    text: 'text-[#FF7A6B]',
  },
  sky: {
    card: 'bg-[#E8F8FC]/85 border-[#C1ECF5]',
    iconBg: 'bg-[#29B6D1] text-white',
    text: 'text-[#1E8EA6]',
  },
  amber: {
    card: 'bg-[#FFF6E5]/85 border-[#FCE1AD]',
    iconBg: 'bg-[#F5A623] text-white',
    text: 'text-[#D9820B]',
  },
};

export default function StatCard({ icon: Icon, label, value, subtext, tone = 'purple' }) {
  const styles = TONES[tone] || TONES.purple;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-soft card-hover ${styles.card}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">{label}</p>
          <p className="text-3xl font-extrabold text-[#18243A] mt-2 tracking-tight">{value}</p>
        </div>
        {Icon && (
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${styles.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {subtext && (
        <p className={`text-xs font-semibold mt-3 ${styles.text}`}>{subtext}</p>
      )}
    </div>
  );
}
