import React, { useEffect, useState } from 'react';
import { TrendingBadge } from './TrendingBadge';
import { getFromCache, saveToCache } from '../utils/cache';
import { fetchGuestBio } from '../utils/api';
import { parseDescriptionForBio } from '../utils/parser';

interface GuestTooltipProps {
  guestName: string;
  description: string;
  trend: 'viral' | 'trending' | 'normal';
  viewsPerHour: number;
  x: number;
  y: number;
  onClose?: () => void;
}

export const GuestTooltip: React.FC<GuestTooltipProps> = ({
  guestName,
  description,
  trend,
  viewsPerHour,
  x,
  y,
  onClose
}) => {
  const [bio, setBio] = useState<string>('');
  const [achievements, setAchievements] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGuestData = async () => {
      setLoading(true);
      
      // Check cache first
      const cached = getFromCache(guestName);
      if (cached) {
        setBio(cached.bio);
        setAchievements(cached.achievements);
        setLoading(false);
        return;
      }

      try {
        // Try to get data from Wikipedia API first
        const wikiData = await fetchGuestBio(guestName);
        
        if (wikiData) {
          setBio(wikiData.bio);
          setAchievements(wikiData.achievements);
          saveToCache(guestName, {
            name: guestName,
            bio: wikiData.bio,
            achievements: wikiData.achievements,
            timestamp: Date.now()
          });
        } else {
          // Fallback to parsing the description
          const parsed = parseDescriptionForBio(description);
          setBio(parsed.bio);
          setAchievements(parsed.achievements);
          saveToCache(guestName, {
            name: guestName,
            bio: parsed.bio,
            achievements: parsed.achievements,
            timestamp: Date.now()
          });
        }
      } catch (error) {
        console.error('[v0] Error loading guest data:', error);
        // Fallback to description parsing
        const parsed = parseDescriptionForBio(description);
        setBio(parsed.bio);
        setAchievements(parsed.achievements);
      }
      
      setLoading(false);
    };

    loadGuestData();
  }, [guestName, description]);

  const tooltipStyle: React.CSSProperties = {
    position: 'fixed',
    top: `${Math.max(y - 280, 20)}px`,
    left: `${Math.max(Math.min(x - 160, window.innerWidth - 340), 20)}px`,
    zIndex: 999999,
    backgroundColor: '#212121',
    border: '1px solid #404040',
    borderRadius: '8px',
    padding: '12px',
    width: '320px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    color: '#ffffff'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#f1f5f9'
  };

  const bioStyle: React.CSSProperties = {
    fontSize: '12px',
    lineHeight: '1.5',
    color: '#cbd5e1',
    marginBottom: '8px'
  };

  const achievementStyle: React.CSSProperties = {
    fontSize: '11px',
    lineHeight: '1.4',
    color: '#94a3b8',
    marginBottom: '4px',
    paddingLeft: '8px',
    borderLeft: '2px solid #404040'
  };

  const achievementsContainerStyle: React.CSSProperties = {
    marginBottom: '8px',
    borderTop: '1px solid #404040',
    paddingTop: '8px',
    borderBottom: '1px solid #404040',
    paddingBottom: '8px'
  };

  return (
    <div style={tooltipStyle} className="jre-guest-tooltip">
      <div style={titleStyle}>{guestName}</div>
      
      {loading ? (
        <div style={{ ...bioStyle, textAlign: 'center' }}>Loading...</div>
      ) : (
        <>
          {bio && <div style={bioStyle}>{bio}</div>}
          
          {achievements.length > 0 && (
            <div style={achievementsContainerStyle}>
              {achievements.map((achievement, idx) => (
                <div key={idx} style={achievementStyle}>
                  • {achievement.substring(0, 100)}...
                </div>
              ))}
            </div>
          )}
          
          <TrendingBadge trend={trend} viewsPerHour={viewsPerHour} />
        </>
      )}
      
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          backgroundColor: 'transparent',
          border: 'none',
          color: '#94a3b8',
          cursor: 'pointer',
          fontSize: '16px',
          padding: '4px'
        }}
      >
        ×
      </button>
    </div>
  );
};
