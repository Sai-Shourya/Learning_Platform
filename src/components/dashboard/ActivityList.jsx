import React from 'react';
import { CheckCircle2, BookPlus, PlayCircle, Sparkles, Edit3 } from 'lucide-react';

const TYPE_META = {
  completed: {
    icon: CheckCircle2,
    bg: 'bg-[#E5F8F4] text-[#0FAF9A]',
  },
  enrolled: {
    icon: BookPlus,
    bg: 'bg-[#F0EBFF] text-[#6C4CF1]',
  },
  started: {
    icon: PlayCircle,
    bg: 'bg-[#E8F8FC] text-[#29B6D1]',
  },
  lesson: {
    icon: Sparkles,
    bg: 'bg-[#FFF6E5] text-[#F5A623]',
  },
  updated: {
    icon: Edit3,
    bg: 'bg-[#FFF0ED] text-[#FF7A6B]',
  },
};

export default function ActivityList({ items = [], emptyMessage = 'No recent activity yet.' }) {
  if (items.length === 0) {
    return <p className="text-sm text-[#64748B] py-4">{emptyMessage}</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const meta = TYPE_META[item.type] || TYPE_META.started;
        const Icon = meta.icon;

        return (
          <div
            key={item.id}
            className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#F7F8FC] transition-colors"
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.bg}`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#18243A] leading-snug">{item.title}</p>
              <div className="flex items-center justify-between gap-2 mt-1">
                <p className="text-xs text-[#64748B] truncate">{item.subtitle}</p>
                <span className="text-[11px] font-medium text-[#94A3B8] shrink-0">
                  {item.timestamp}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
