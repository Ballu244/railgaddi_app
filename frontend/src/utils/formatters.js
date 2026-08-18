export const formatDelay = (minutes) => {
  if (!minutes || minutes <= 0) return 'On Time';
  if (minutes < 60) return `+${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `+${hours}h ${mins}m`;
};

export const formatDistance = (km) => {
  if (!km && km !== 0) return '0 km';
  return `${km} km`;
};

export const getStatusBadgeStyle = (category, delayMinutes = 0) => {
  if (delayMinutes <= 0) {
    return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
  } else if (delayMinutes < 30) {
    return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
  } else {
    return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30';
  }
};
