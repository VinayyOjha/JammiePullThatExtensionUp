# Docker & Publishing - Complete Guide

You asked two questions. Here are the answers:

## Question 1: Can We Use Docker to Run It Directly?

**YES! Here are the exact commands:**

### Quick Start (3 seconds)

```bash
docker-compose up
```

That's it! This command:
- Builds the Docker image
- Installs all dependencies
- Starts the development server on http://localhost:3000
- Watches for file changes (auto-reload)
- Builds the extension to `/dist` folder

### What's Happening

```bash
# If you want to understand each step:

# 1. Build image
docker build -t jre-extension:latest .

# 2. Run container with live reload
docker run -it -p 3000:3000 -v $(pwd):/app jre-extension:latest pnpm dev

# Windows PowerShell users:
docker run -it -p 3000:3000 -v ${pwd}:/app jre-extension:latest pnpm dev
```

### Building Just the Extension (No Dev Server)

```bash
# Optimized production build
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# Result: Extension built to ./dist/ folder
# Ready to load in Chrome
```

### Available Docker Commands

| What You Want | Command |
|---------------|---------|
| Start dev environment | `docker-compose up` |
| Build extension only | `docker build -f Dockerfile.prod -t jre-ext-prod . && docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod` |
| Enter container shell | `docker run -it -v $(pwd):/app jre-extension:latest /bin/sh` |
| Stop everything | `docker-compose down` |
| Clean up all Docker | `docker system prune -a` |

---

## Question 2: How Do I Publish This for Other Users?

**Three options, from easiest to most official:**

### Option 1: Chrome Web Store (RECOMMENDED - Most Users Will Find It)

This is the official way. Users can one-click install.

**Steps:**

```bash
# 1. Build the extension
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# 2. Create package
cd dist
zip -r ../jre-extension.zip .
cd ..

# 3. Upload to Chrome Web Store
# - Go to: https://chrome.google.com/webstore/devconsole
# - Pay $5 one-time developer fee
# - Click "New Item"
# - Upload jre-extension.zip
# - Fill in details (name, description, screenshot, icon)
# - Submit for review (24-72 hours)
# - Once approved, it's live!

# 4. Share the Web Store link
# Users can visit and click "Add to Chrome"
```

**Pros:**
- One-click installation for users
- Official Chrome Web Store listing
- Automatic updates when you upload new versions
- Reach thousands of users

**Cons:**
- Need to pay $5 developer fee (one-time)
- Takes 24-72 hours to review
- Need to follow Chrome Web Store policies

### Option 2: GitHub Releases (RECOMMENDED - For Developers)

Users download the ZIP and load it manually.

**Steps:**

```bash
# 1. Create GitHub repository
git init
git remote add origin https://github.com/YOUR_USERNAME/jre-extension.git
git add .
git commit -m "Initial commit"
git push -u origin main

# 2. Build extension
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# 3. Create release package
cd dist
zip -r ../jre-extension-v1.0.0.zip .
cd ..

# 4. Tag and push
git tag v1.0.0
git push origin v1.0.0

# 5. Create GitHub Release
# - Go to: https://github.com/YOUR_USERNAME/jre-extension/releases
# - Click "Draft a new release"
# - Select tag: v1.0.0
# - Write description
# - Upload jre-extension-v1.0.0.zip
# - Click "Publish release"

# 6. Share the release link
# https://github.com/YOUR_USERNAME/jre-extension/releases/tag/v1.0.0
```

**Installation Instructions for Users:**

```
1. Download jre-extension-v1.0.0.zip from releases
2. Extract the folder
3. Open Chrome: chrome://extensions
4. Enable "Developer mode" (top right)
5. Click "Load unpacked"
6. Select the extracted folder
```

**Pros:**
- Completely free
- Good for developer community
- Easy version control
- You own the code

**Cons:**
- Manual installation (not one-click)
- Fewer casual users
- You handle support

### Option 3: Direct ZIP Distribution (EASIEST - For Friends)

Users download and extract manually.

**Steps:**

```bash
# 1. Build extension
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# 2. Create package
cd dist
zip -r ../jre-extension.zip .
cd ..

# 3. Share the ZIP file
# - Upload to Google Drive
# - Upload to Dropbox
# - Send via email
# - Share on Discord/Reddit

# Users follow same installation as GitHub option above
```

**Pros:**
- Instant distribution
- No fees
- No review process
- Works immediately

**Cons:**
- Limited audience
- Manual updates needed
- No version tracking

---

## Comparison Table

| Method | Effort | Cost | Reach | Installation | Review Time |
|--------|--------|------|-------|--------------|-------------|
| Chrome Web Store | Medium | $5 | Thousands | 1-click | 24-72h |
| GitHub Releases | Low | Free | Hundreds | Manual | Instant |
| Direct ZIP | Very Low | Free | Small | Manual | Instant |

---

## My Recommendation

1. **Start with Option 3 (ZIP)** - Share with friends immediately
2. **Move to Option 2 (GitHub)** - Upload for developer community
3. **Finally Option 1 (Web Store)** - Go official when you're confident

This way you get feedback, make improvements, then go official.

---

## Complete Docker Workflow

```bash
# 1. Development - Real-time changes
docker-compose up
# Edit code, see changes immediately
# Extension builds to dist/ with each save

# 2. When ready - Build production version
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# 3. Package for distribution
cd dist && zip -r ../jre-extension.zip . && cd ..

# 4. Publish using one of the three methods above
```

---

## Files Included

I created:

- **Dockerfile** - Development image (with dev server)
- **Dockerfile.prod** - Production image (minimal, just extension)
- **docker-compose.yml** - Easy one-command setup
- **DOCKER_GUIDE.md** - Detailed Docker documentation
- **DOCKER_CHEATSHEET.md** - Quick command reference
- **PUBLISHING_GUIDE.md** - Complete publishing guide (359 lines!)
- **This file** - Quick reference and overview

---

## Next Steps

1. **Test locally:**
   ```bash
   docker-compose up
   ```

2. **Build extension:**
   ```bash
   docker build -f Dockerfile.prod -t jre-ext-prod .
   docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod
   ```

3. **Load in Chrome:**
   - Go to `chrome://extensions`
   - Toggle Developer mode
   - Click "Load unpacked"
   - Select `dist/` folder

4. **Visit YouTube JRE channel** and hover over videos to test

5. **When ready to publish**, follow one of the three methods above

---

## Quick Commands Reference

```bash
# Start development
docker-compose up

# Build extension
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# Package for release
cd dist && zip -r ../jre-extension.zip . && cd ..

# Stop everything
docker-compose down
```

That's it! You're ready to build, test, and publish your extension!
