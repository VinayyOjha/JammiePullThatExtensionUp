import React from 'react';
import { formatNumberCompact } from '../utils/parser';

interface TrendingBadgeProps {
  trend: 'viral' | 'trending' | 'normal';
  viewsPerHour: number;
}

export const TrendingBadge: React.FC<TrendingBadgeProps> = ({ trend, viewsPerHour }) => {
  const getBadgeStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      display: 'inline-block',
      marginTop: '6px'
    };

    switch (trend) {
      case 'viral':
        return {
          ...baseStyle,
          backgroundColor: '#dc2626',
          color: '#ffffff'
        };
      case 'trending':
        return {
          ...baseStyle,
          backgroundColor: '#ea580c',
          color: '#ffffff'
        };
      default:
        return {
          ...baseStyle,
          backgroundColor: '#3f3f46',
          color: '#d4d4d8'
        };
    }
  };

  const getTrendLabel = (): string => {
    switch (trend) {
      case 'viral':
        return '🔥 VIRAL';
      case 'trending':
        return '📈 TRENDING';
      default:
        return 'Normal';
    }
  };

  return (
    <div style={getBadgeStyle()}>
      {getTrendLabel()} ({formatNumberCompact(viewsPerHour)}/hr)
    </div>
  );
};
