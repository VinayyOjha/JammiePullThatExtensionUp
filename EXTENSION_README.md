# JRE Guest Preview Extension

A Chrome extension that displays guest information and trending status when you hover over Joe Rogan Experience videos on YouTube.

## Features

- **Guest Information on Hover**: Displays guest name, bio, and achievements in a tooltip above videos
- **Trending Detection**: Shows if a video is viral, trending, or normal based on views per hour
- **Smart Data Fetching**: Combines video description parsing with Wikipedia API fallback
- **LocalStorage Caching**: Caches guest data for 24 hours to reduce API calls
- **YouTube Dark Theme**: Matches YouTube's native dark theme (#212121, #282828)

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or pnpm
- Chrome/Chromium browser

### Development Build

1. Install dependencies:
```bash
pnpm install
```

2. Install additional build tools:
```bash
pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin
```

3. Build the extension:
```bash
npx webpack --mode=development
```

4. The built extension will be in the `dist/` folder

### Load in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `dist/` folder from this project
5. The extension should now be loaded and active

## How It Works

### Architecture

- **Manifest.json**: Defines extension configuration and permissions
- **Content Script** (`content-script.tsx`): Injects into YouTube, detects videos, and shows tooltips
- **Components**:
  - `GuestTooltip.tsx`: Main tooltip component with guest info
  - `TrendingBadge.tsx`: Displays trending status
- **Utilities**:
  - `parser.ts`: Extracts guest names, calculates trending status
  - `cache.ts`: Handles localStorage with TTL
  - `api.ts`: Fetches guest data from Wikipedia API

### Data Flow

1. Content script detects video elements on YouTube
2. On hover, extracts guest name from video title
3. Checks localStorage cache for existing data
4. If not cached, fetches from Wikipedia API or parses description
5. Calculates trending status based on views/hour
6. Displays tooltip above video with all information

### Trending Thresholds

- **Viral**: 100k+ views/hour (🔥 red badge)
- **Trending**: 50k-100k views/hour (📈 orange badge)
- **Normal**: <50k views/hour (gray badge)

## File Structure

```
├── public/
│   ├── manifest.json          # Extension manifest
│   └── content-script.css     # Tooltip styling
├── src/
│   ├── components/
│   │   ├── GuestTooltip.tsx   # Main tooltip component
│   │   └── TrendingBadge.tsx  # Trending status badge
│   ├── utils/
│   │   ├── api.ts            # Wikipedia API fetching
│   │   ├── cache.ts          # LocalStorage caching
│   │   └── parser.ts         # Data extraction & parsing
│   └── content-script.tsx    # Content script entry point
├── webpack.config.js          # Webpack build config
└── tsconfig.json              # TypeScript config
```

## Customization

### Change Video Selectors
Edit `content-script.tsx` line ~100 to target different YouTube layouts

### Modify Trending Thresholds
Edit `parser.ts` `calculateTrendingStatus()` function to adjust viral/trending limits

### Change Color Scheme
Edit `GuestTooltip.tsx` and `TrendingBadge.tsx` style objects to customize colors

### Add More Data Sources
Extend `api.ts` to fetch from additional sources (IMDb, Google Knowledge Graph, etc.)

## Troubleshooting

### Tooltip not appearing
- Ensure you're on @joerogan's YouTube channel
- Check Chrome console for errors (F12 → Console)
- Reload the extension: go to chrome://extensions and click refresh

### Guest data not loading
- Check network tab for failed Wikipedia API calls
- Verify guest name is correctly extracted from video title
- Clear localStorage: `localStorage.clear()` in console

### Performance issues
- Clear old cache: Remove entries from chrome://extensions storage
- Check if too many tooltips are loading at once

## Building for Production

```bash
npx webpack --mode=production
```

This creates optimized, minified code in the `dist/` folder ready for distribution.

## Permissions Explained

- `storage`: Access to localStorage for caching
- `activeTab`: Required for content script injection
- `scripting`: Execute scripts in web pages
- `host_permissions`: Access to @joerogan YouTube channel and Wikipedia API

## Future Enhancements

- Add support for full JRE YouTube channel (not just @joerogan)
- Integrate with additional sources (IMDb, Twitter/X, Wikipedia Images)
- Add guest statistics (number of appearances, topics discussed)
- Create guest profile cards with deeper info
- Add search functionality to find guests by topic

## License

MIT
