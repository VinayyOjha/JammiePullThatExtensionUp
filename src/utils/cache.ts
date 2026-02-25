interface CachedGuest {
  name: string;
  bio: string;
  achievements: string[];
  timestamp: number;
}

interface CacheEntry {
  data: CachedGuest;
  timestamp: number;
}

const CACHE_KEY_PREFIX = 'jre_guest_';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const getFromCache = (guestName: string): CachedGuest | null => {
  try {
    const key = `${CACHE_KEY_PREFIX}${guestName.toLowerCase()}`;
    const cached = localStorage.getItem(key);
    
    if (!cached) return null;
    
    const entry: CacheEntry = JSON.parse(cached);
    const now = Date.now();
    
    // Check if cache is still valid
    if (now - entry.timestamp > CACHE_TTL) {
      localStorage.removeItem(key);
      return null;
    }
    
    return entry.data;
  } catch (error) {
    console.error('[v0] Cache retrieval error:', error);
    return null;
  }
};

export const saveToCache = (guestName: string, data: CachedGuest): void => {
  try {
    const key = `${CACHE_KEY_PREFIX}${guestName.toLowerCase()}`;
    const entry: CacheEntry = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(key, JSON.stringify(entry));
  } catch (error) {
    console.error('[v0] Cache save error:', error);
  }
};

export const clearCache = (): void => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(CACHE_KEY_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error('[v0] Cache clear error:', error);
  }
};
