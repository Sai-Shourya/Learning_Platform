export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function calculateCourseProgress(course, completedLessonIds = []) {
  const lessons = course?.lessons || [];
  const total = lessons.length;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0, isCompleted: false };
  }
  const lessonIdSet = new Set(lessons.map((l) => l.id));
  const completed = completedLessonIds.filter((id) => lessonIdSet.has(id)).length;
  const percentage = Math.round((completed / total) * 100);
  return {
    completed,
    total,
    percentage,
    isCompleted: completed > 0 && completed >= total,
  };
}

export function parseDurationMinutes(durationStr = '15 min') {
  const match = String(durationStr).match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 15;
}

export function formatLearningHours(totalMinutes) {
  const hours = totalMinutes / 60;
  if (hours < 1) return `${totalMinutes}m`;
  return `${hours.toFixed(1)}h`;
}

export function getCategoryStyle(category) {
  switch (category) {
    case 'Web Development':
      return { bg: 'bg-[#F0EBFF]', text: 'text-[#6C4CF1]', border: 'border-[#DDD3FE]' };
    case 'Programming':
      return { bg: 'bg-[#E5F8F4]', text: 'text-[#0FAF9A]', border: 'border-[#BEECE3]' };
    case 'Database':
      return { bg: 'bg-[#E8F8FC]', text: 'text-[#29B6D1]', border: 'border-[#C1ECF5]' };
    case 'Artificial Intelligence':
      return { bg: 'bg-[#FFF0ED]', text: 'text-[#FF7A6B]', border: 'border-[#FFD4CE]' };
    case 'Data Science':
      return { bg: 'bg-[#FFF6E5]', text: 'text-[#D9820B]', border: 'border-[#FCE1AD]' };
    default:
      return { bg: 'bg-slate-100', text: 'text-[#64748B]', border: 'border-slate-200' };
  }
}

export function getDifficultyStyle(difficulty) {
  switch (difficulty) {
    case 'Beginner':
      return { bg: 'bg-[#E5F8F4]', text: 'text-[#0FAF9A]' };
    case 'Intermediate':
      return { bg: 'bg-[#E8F8FC]', text: 'text-[#1E8EA6]' };
    case 'Advanced':
      return { bg: 'bg-[#FFF0ED]', text: 'text-[#E55342]' };
    default:
      return { bg: 'bg-slate-100', text: 'text-[#64748B]' };
  }
}

export function getStorageItem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setStorageItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted environments
  }
}

export function formatDate(dateString) {
  if (!dateString) return 'Just now';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
