interface WikipediaResponse {
  query?: {
    pages?: {
      [key: string]: {
        extract?: string;
        title?: string;
      };
    };
  };
}

export const fetchWikipediaData = async (guestName: string): Promise<{ bio: string; achievements: string[] } | null> => {
  try {
    const encodedName = encodeURIComponent(guestName);
    
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedName}`,
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    
    if (!data.extract) {
      return null;
    }
    
    // Parse the extract for achievements
    const achievements: string[] = [];
    const sentences = data.extract.split('. ');
    
    for (const sentence of sentences) {
      if (
        sentence.includes('founder') ||
        sentence.includes('CEO') ||
        sentence.includes('director') ||
        sentence.includes('author') ||
        sentence.includes('award') ||
        sentence.includes('champion') ||
        sentence.includes('Olympic') ||
        sentence.includes('bestselling') ||
        sentence.includes('musician') ||
        sentence.includes('actor') ||
        sentence.includes('entrepreneur')
      ) {
        achievements.push(sentence.trim());
        if (achievements.length >= 3) break;
      }
    }
    
    return {
      bio: data.extract.substring(0, 250),
      achievements: achievements.length > 0 ? achievements : [data.extract.substring(0, 150)]
    };
  } catch (error) {
    console.error('[v0] Wikipedia API error:', error);
    return null;
  }
};

// Fallback: simple web search using Google Custom Search (requires setup)
// For now, we'll just use Wikipedia as primary source
export const fetchGuestBio = async (guestName: string): Promise<{ bio: string; achievements: string[] } | null> => {
  // First try Wikipedia
  const wikiData = await fetchWikipediaData(guestName);
  if (wikiData) {
    return wikiData;
  }
  
  // If Wikipedia fails, return null and we'll use description parsing
  return null;
};
