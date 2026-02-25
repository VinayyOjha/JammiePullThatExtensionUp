# JRE Guest Preview - Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
pnpm install
pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin
```

### Step 2: Build the Extension
```bash
npx webpack --mode=production
```

The extension will be built in the `dist/` folder.

### Step 3: Load into Chrome
1. Go to `chrome://extensions/`
2. Toggle "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `dist/` folder
5. Done! The extension is now active

### Step 4: Test It
1. Go to https://www.youtube.com/@joerogan
2. Hover over any video thumbnail
3. A tooltip should appear above the video showing:
   - Guest name
   - Bio/description
   - Achievements
   - Trending status (if available)

## Features in Action

### Guest Information
- **Smart Data**: Combines video description with Wikipedia API
- **Cached**: 24-hour cache reduces API calls
- **Fallback**: Uses description parsing if Wikipedia fails

### Trending Status
- **Viral** (Red): 100k+ views/hour
- **Trending** (Orange): 50k-100k views/hour
- **Normal** (Gray): <50k views/hour

## File Structure Summary

```
src/
├── content-script.tsx       # Main content script
├── components/
│   ├── GuestTooltip.tsx    # Tooltip UI
│   └── TrendingBadge.tsx   # Trending indicator
└── utils/
    ├── parser.ts          # Data extraction
    ├── cache.ts           # LocalStorage
    └── api.ts             # Wikipedia API

public/
├── manifest.json          # Extension config
├── content-script.css     # Tooltip styles
└── icons/                 # Extension icons
```

## Customization

### Change Target Channel
Edit `public/manifest.json` line 18:
```json
"matches": ["https://www.youtube.com/@YOUR_CHANNEL/*"]
```

### Adjust Trending Thresholds
Edit `src/utils/parser.ts` function `calculateTrendingStatus()`:
```typescript
if (viewsPerHour > 200_000) { // Changed from 100_000
  trend = 'viral';
}
```

### Change Colors
Edit `src/components/TrendingBadge.tsx` or `GuestTooltip.tsx` style objects.

## Troubleshooting

### "Tooltip not appearing"
- Make sure you're hovering over videos on @joerogan channel
- Open DevTools (F12) → Console for error messages
- Try refreshing the extension in `chrome://extensions`

### "Guest data not loading"
- Check if guest name is properly extracted (should be in video title)
- Clear cache: `localStorage.clear()` in DevTools console
- Check Network tab for Wikipedia API errors

### "Performance issues"
- Clear old cache entries in DevTools
- Reduce number of concurrent API calls if needed

## Development Workflow

1. **Edit files** in `src/` folder
2. **Rebuild**: `npx webpack --mode=development` (faster builds)
3. **Reload extension**: Click refresh icon on chrome://extensions
4. **Test**: Hover over videos to see changes

## Production Build

```bash
npx webpack --mode=production
```

This creates optimized, minified code ready for distribution.

## Next Steps

- Customize for other YouTube channels by modifying manifest.json
- Add more data sources (IMDb, Twitter, etc.)
- Submit to Chrome Web Store for public distribution
- Integrate with other podcast platforms

## Support

For issues, see the full documentation in `EXTENSION_README.md`
