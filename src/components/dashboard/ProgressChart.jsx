import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export function CourseProgressBarChart({ data = [] }) {
  if (data.length === 0) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-[#64748B]">
        Enroll in a course to see your learning breakdown.
      </div>
    );
  }

  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF2" vertical={false} />
          <XAxis
            dataKey="shortTitle"
            tick={{ fill: '#64748B', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            unit="%"
          />
          <Tooltip
            cursor={{ fill: '#F0EBFF', opacity: 0.4 }}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #E5EAF2',
              boxShadow: '0 10px 25px rgba(24,36,58,0.08)',
              fontSize: '12px',
            }}
            formatter={(value) => [`${value}%`, 'Completion']}
          />
          <Bar dataKey="percentage" radius={[8, 8, 0, 0]} maxBarSize={44}>
            {data.map((entry, idx) => (
              <Cell
                key={entry.id || idx}
                fill={entry.percentage === 100 ? '#0FAF9A' : '#6C4CF1'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LessonCompletionDonut({ completed = 0, pending = 0 }) {
  const total = completed + pending;
  const chartData =
    total === 0
      ? [{ name: 'No Lessons', value: 1, color: '#E5EAF2' }]
      : [
          { name: 'Completed Lessons', value: completed, color: '#0FAF9A' },
          { name: 'Pending Lessons', value: pending, color: '#F0EBFF' },
        ];

  const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="relative h-64 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={64}
            outerRadius={90}
            paddingAngle={total > 0 && completed > 0 && pending > 0 ? 4 : 0}
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          {total > 0 && (
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E5EAF2',
                fontSize: '12px',
              }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-extrabold text-[#18243A]">{completionPct}%</span>
        <span className="text-xs font-semibold text-[#64748B]">Overall</span>
      </div>
    </div>
  );
}
