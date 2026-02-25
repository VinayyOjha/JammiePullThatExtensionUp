# JRE Guest Preview

JRE Guest Preview is a Chrome Extension that enhances browsing on the Joe Rogan Experience YouTube channel by displaying guest information and trending insights when hovering over video thumbnails. It eliminates the need to open each video to understand who the guest is and how the episode is performing.

The extension is built using React, TypeScript, Webpack, and Chrome Extension Manifest V3.

---

## Features

- Hover-based tooltip preview for JRE videos
- Automatic guest name extraction from video titles
- Wikipedia API integration for guest biographies
- Fallback parsing from video descriptions
- Trending detection based on views per hour
- 24-hour localStorage caching to reduce API calls
- Infinite scroll support for YouTube dynamic loading
- Dark theme compatibility
- Lightweight and performance-focused architecture

---

## How It Works

When you hover over a video thumbnail on the Joe Rogan Experience channel:

- The extension extracts metadata from the video
- Calculates views per hour
- Fetches guest information from Wikipedia
- Caches the data locally for 24 hours
- Displays a tooltip above the video with:
  - Guest name
  - Short biography
  - Key achievements (if available)
  - Trending badge (Viral, Trending, Normal)

Everything runs locally in the browser.

---

## Technology Stack

- React 19
- TypeScript
- Webpack
- Chrome Extension Manifest V3
- Wikipedia REST API
- Browser localStorage API

---

## Installation

### 1. Install Dependencies

```bash
pnpm install
pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin