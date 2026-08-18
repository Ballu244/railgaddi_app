import React from 'react';
import { formatDelay, getStatusBadgeStyle } from '../../utils/formatters';

export default function StatusBadge({ status, delayMinutes = 0 }) {
  const badgeClass = getStatusBadgeStyle(status, delayMinutes);

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badgeClass}`}>
      <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
      <span>{delayMinutes > 0 ? `Delayed ${formatDelay(delayMinutes)}` : 'Running On Time'}</span>
    </span>
  );
}
