export const extractGuestName = (title: string): string => {
  // Title format: "Joe Rogan Experience #XXXX - Guest Name"
  const parts = title.split(' - ');
  if (parts.length > 1) {
    return parts[1].trim();
  }
  return '';
};

export const extractEpisodeNumber = (title: string): string => {
  const match = title.match(/#(\d+)/);
  return match ? match[1] : '';
};

export const parseDescriptionForBio = (description: string): { bio: string; achievements: string[] } => {
  // Try to extract a bio section from the description
  // Common patterns in JRE descriptions
  const lines = description.split('\n');
  let bio = '';
  const achievements: string[] = [];
  
  let inBioSection = false;
  for (const line of lines) {
    const trimmed = line.trim();
    
    // Skip timestamps and links
    if (trimmed.match(/^\d+:\d+/) || trimmed.startsWith('http')) {
      continue;
    }
    
    // Look for achievement-like phrases
    if (
      trimmed.includes('founder') ||
      trimmed.includes('CEO') ||
      trimmed.includes('author') ||
      trimmed.includes('award') ||
      trimmed.includes('champion') ||
      trimmed.includes('Olympic') ||
      trimmed.includes('bestselling')
    ) {
      achievements.push(trimmed);
    }
    
    // Try to identify bio content (first substantive paragraph)
    if (trimmed.length > 20 && !bio && !trimmed.startsWith('Joe') && !trimmed.includes('Subscribe')) {
      bio = trimmed;
      inBioSection = true;
    }
    
    if (inBioSection && trimmed.length > 0 && !achievements.includes(trimmed)) {
      // Continue building bio if it's a continuation
      if (!trimmed.match(/^\d+|^Joe|^Follow/)) {
        bio += ' ' + trimmed;
      }
    }
  }
  
  // Limit bio to first 200 characters
  bio = bio.substring(0, 200).trim();
  
  // Take top 3 achievements
  return {
    bio: bio || 'Guest on Joe Rogan Experience',
    achievements: achievements.slice(0, 3)
  };
};

export const getVideoMetadata = (element: Element): { title: string; views: string; uploadedTime: string } | null => {
  try {
    // YouTube video card structure
    const titleElement = element.querySelector('h3 a, a#video-title');
    const viewsElement = element.querySelector('[aria-label*="views"]');
    const timeElement = element.querySelector('span:nth-child(2)');
    
    return {
      title: titleElement?.textContent?.trim() || '',
      views: viewsElement?.getAttribute('aria-label') || '',
      uploadedTime: timeElement?.textContent?.trim() || ''
    };
  } catch (error) {
    console.error('[v0] Failed to extract video metadata:', error);
    return null;
  }
};

export const calculateTrendingStatus = (viewsText: string, uploadedTime: string): { trend: 'viral' | 'trending' | 'normal'; viewsPerHour: number } => {
  try {
    // Extract number from views text (e.g., "1.4M views" -> 1400000)
    const viewsMatch = viewsText.match(/[\d.]+/);
    if (!viewsMatch) return { trend: 'normal', viewsPerHour: 0 };
    
    let views = parseFloat(viewsMatch[0]);
    if (viewsText.includes('M')) views *= 1_000_000;
    else if (viewsText.includes('K')) views *= 1_000;
    
    // Parse time (e.g., "4 days ago", "10 hours ago")
    let hoursAgo = 0;
    
    if (uploadedTime.includes('hour')) {
      const match = uploadedTime.match(/(\d+)/);
      hoursAgo = match ? parseInt(match[1]) : 1;
    } else if (uploadedTime.includes('day')) {
      const match = uploadedTime.match(/(\d+)/);
      hoursAgo = match ? parseInt(match[1]) * 24 : 24;
    } else if (uploadedTime.includes('week')) {
      const match = uploadedTime.match(/(\d+)/);
      hoursAgo = match ? parseInt(match[1]) * 24 * 7 : 168;
    }
    
    const viewsPerHour = hoursAgo > 0 ? Math.round(views / hoursAgo) : views;
    
    // Trending thresholds
    let trend: 'viral' | 'trending' | 'normal' = 'normal';
    if (viewsPerHour > 100_000) {
      trend = 'viral';
    } else if (viewsPerHour > 50_000) {
      trend = 'trending';
    }
    
    return { trend, viewsPerHour };
  } catch (error) {
    console.error('[v0] Error calculating trending status:', error);
    return { trend: 'normal', viewsPerHour: 0 };
  }
};

export const formatNumberCompact = (num: number): string => {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return num.toString();
};
