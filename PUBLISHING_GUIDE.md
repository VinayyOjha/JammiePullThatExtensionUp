# How to Publish JRE Guest Preview Extension

This guide walks through publishing your extension to different platforms so others can use it.

## Prerequisites

- Built extension in `/dist` folder
- Google account (for Chrome Web Store)
- GitHub account (for releases)

## Quick Reference

| Method | Effort | Reach | Users | Cost |
|--------|--------|-------|-------|------|
| Chrome Web Store | Medium | Official | Thousands | Free |
| GitHub Releases | Low | Developer-focused | Hundreds | Free |
| Direct ZIP Share | Very Low | Limited | Small groups | Free |

## Publishing to Chrome Web Store

### Step 1: Prepare Your Extension

Build the production version:

```bash
docker build -f Dockerfile.prod -t jre-extension:prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# Create package
cd dist
zip -r ../jre-extension.zip .
cd ..
```

### Step 2: Register as Chrome Web Store Developer

1. Visit: https://chrome.google.com/webstore/devconsole
2. Sign in with your Google Account (create one if needed)
3. Pay $5 one-time developer fee
4. Agree to terms

### Step 3: Create New Extension Listing

1. Click "New Item" in developer dashboard
2. Upload `jre-extension.zip` file
3. Click "Upload"

### Step 4: Fill in Extension Details

**Basic Information:**
- Name: "JRE Guest Preview"
- Short description: "See guest details and trending status when hovering over Joe Rogan Experience videos"
- Full description: 

```
JRE Guest Preview is a Chrome extension that helps you instantly learn about podcast guests without clicking.

Features:
- Hover tooltips showing guest bio and achievements
- Trending status (Viral, Trending, or Normal)
- Smart data fetching from Wikipedia and video descriptions
- Dark theme matching YouTube's native design
- Lightning-fast with intelligent caching
- Privacy-focused - no data sharing

How it works:
1. Install the extension
2. Visit JRE channel on YouTube
3. Hover over any video to see guest details

Built with React, TypeScript, and Manifest V3.
```

**Category:** Productivity

**Languages:** English

### Step 5: Add Screenshots & Icons

Upload these images:

```
- Small tile (440x280px): Screenshot of tooltip showing guest info
- Large tile (920x680px): Multiple video cards with tooltips
- Marquee (1280x800px): Hero image of extension in action
- Icon (128x128px): JRE logo or extension badge
```

Generate screenshots by:
1. Take a screenshot of YouTube with extension tooltip visible
2. Edit with Figma/Paint to highlight features
3. Add text explaining what to do

### Step 6: Set Extension Permissions

In the "How it works" section, Chrome will ask about permissions.

Your extension needs:
- Content Scripts on youtube.com
- Storage (localStorage for caching)

### Step 7: Set Privacy Policy

Add a privacy policy (can be simple):

```
JRE Guest Preview Privacy Policy

- No data collection or tracking
- No external API calls (Wikipedia API is anonymous)
- Guest information cached locally in your browser
- No account or login required
- No sharing of personal data

Last updated: [Current Date]
```

### Step 8: Submit for Review

1. Click "Submit for Review"
2. Choose pricing: Keep as "Free"
3. Confirm you own the content
4. Submit

**Timeline:** 24-72 hours for review

### Step 9: Monitor Status

- Check dashboard for approval/rejection
- If rejected, fix issues and resubmit
- Once approved, extension goes live on Web Store

### After Approval

- Share the Web Store link: `https://chrome.google.com/webstore/detail/[ID]`
- Users can click "Add to Chrome" for one-click install
- Automatic updates when you upload new versions

---

## Publishing to GitHub Releases

### Step 1: Set Up GitHub Repository

```bash
git init
git remote add origin https://github.com/yourusername/jre-extension.git
git add .
git commit -m "Initial commit: JRE Guest Preview Extension"
git push -u origin main
```

### Step 2: Build Production Extension

```bash
docker build -f Dockerfile.prod -t jre-extension:prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# Create package
cd dist
zip -r ../jre-extension-v1.0.0.zip .
cd ..
```

### Step 3: Create GitHub Release

```bash
# Tag the version
git tag v1.0.0
git push origin v1.0.0
```

Then on GitHub:

1. Go to your repository
2. Click "Releases" on the right sidebar
3. Click "Draft a new release"
4. Select tag: `v1.0.0`
5. Title: "Version 1.0.0 - Initial Release"
6. Description:

```
## What's New
- Initial release
- Guest detail tooltips on hover
- Trending status detection
- Smart caching

## Installation

1. Download `jre-extension-v1.0.0.zip` below
2. Extract the zip file
3. Open Chrome: chrome://extensions
4. Toggle "Developer mode" (top right)
5. Click "Load unpacked"
6. Select extracted folder

## Features
- See guest bio, career, achievements at a glance
- Detect viral/trending episodes by view velocity
- Dark theme matching YouTube
- Privacy-first design with local caching

## Screenshots
[Attach screenshots here]
```

7. Attach the ZIP file
8. Check "This is a pre-release" (optional for beta)
9. Click "Publish release"

### Step 4: Share the Release

- Share the GitHub link: `https://github.com/yourusername/jre-extension`
- Users download from "Releases" section
- Include instructions for manual installation

---

## Direct Distribution (Simplest)

### Option A: Google Drive

```bash
# Build extension
docker build -f Dockerfile.prod -t jre-extension:prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# Create installer package
mkdir jre-extension
cp -r dist/* jre-extension/
zip -r jre-extension.zip jre-extension
```

1. Upload `jre-extension.zip` to Google Drive
2. Share link (Anyone with link can view)
3. Send link to users
4. Users extract and load at chrome://extensions

### Option B: Your Website

1. Host the ZIP on your website
2. Create a download button
3. Provide installation instructions
4. Users download and install

### Option C: Email/Discord

1. Package as ZIP
2. Email to friends or share on Discord
3. They extract and load in Chrome

---

## Installation Instructions for Users

Share these instructions with your extension:

```markdown
# How to Install JRE Guest Preview

## Method 1: Chrome Web Store (Easiest)
1. Visit the extension page on Chrome Web Store
2. Click "Add to Chrome"
3. Confirm permissions
4. Done! The extension is installed

## Method 2: From ZIP File

1. Download the jre-extension.zip file
2. Extract it to a folder (e.g., ~/Downloads/jre-extension)
3. Open Chrome and go to: chrome://extensions
4. Toggle "Developer mode" (top right corner)
5. Click "Load unpacked"
6. Select the extracted jre-extension folder
7. The extension appears in your toolbar
8. Visit YouTube JRE channel and hover over videos

## Troubleshooting

- If extension doesn't appear: Refresh chrome://extensions
- If it stops working: Disable and re-enable it
- For updates: Delete old version and load the new ZIP
```

---

## Version Management & Updates

### For Chrome Web Store

Push updates regularly:

```bash
# Make changes to code
git add -A
git commit -m "v1.0.1: Bug fixes"

# Build new version
docker build -f Dockerfile.prod -t jre-extension:prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# Create new ZIP
cd dist
zip -r ../jre-extension-v1.0.1.zip .
cd ..

# Upload to Chrome Web Store dashboard
# - Go to devconsole
# - Click your extension
# - Click "Upload new package"
# - Upload the new ZIP
# - Users get automatic update
```

### For GitHub Releases

```bash
git tag v1.0.1
git push origin v1.0.1

# Create new GitHub release (same process as before)
```

---

## Key Tips for Successful Publishing

1. **Clear Branding**: Use a professional icon and name
2. **Good Description**: Explain what it does in one sentence
3. **Screenshots**: Show the extension in action
4. **Privacy**: Be transparent about permissions
5. **Support**: Provide email or GitHub issues for help
6. **Regular Updates**: Fix bugs and add features based on feedback
7. **Good Reviews**: Respond to user reviews professionally

---

## Legal Considerations

- Check if you need permission from Joe Rogan/Spotify
- This is an unofficial extension (mention in description)
- Don't impersonate the official JRE
- Respect YouTube's ToS (no scraping massive amounts of data)
- Include disclaimer: "Not affiliated with Joe Rogan or Spotify"

---

## Monetization (Optional)

- Chrome Web Store extensions can't have ads
- You can collect donations via Ko-fi or Patreon
- Premium features version available
- Sell custom versions to creators

---

That's it! Your extension is ready for the world. Choose your publishing method and get it live!
