# Docker Setup for JRE Guest Preview Extension

This guide explains how to build and run the extension using Docker, and how to publish it.

## Quick Start - Build with Docker

### Option 1: Using Docker Compose (Recommended)

```bash
# Build and run the development environment
docker-compose up

# The container will run on http://localhost:3000
# The extension will be built in the dist/ folder
```

### Option 2: Using Docker Directly

```bash
# Build the image
docker build -t jre-extension:latest .

# Run the container
docker run -it -p 3000:3000 -v $(pwd):/app jre-extension:latest

# Or in PowerShell (Windows):
docker run -it -p 3000:3000 -v ${pwd}:/app jre-extension:latest
```

## Production Build with Minimal Image

For production, use the optimized Dockerfile.prod which creates a minimal image:

```bash
# Build production image
docker build -f Dockerfile.prod -t jre-extension:prod .

# Run production build
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# This will output: "Extension built successfully..."
# The dist folder will contain your built extension
```

## Docker Commands Explained

### Development Workflow

```bash
# Watch for changes and rebuild (requires docker-compose)
docker-compose up

# In another terminal, view logs
docker-compose logs -f extension

# Stop the container
docker-compose down

# Rebuild if package.json changed
docker-compose up --build
```

### Build Only (Extract Extension)

```bash
# Build extension and extract to dist/ folder
docker build -f Dockerfile.prod -t jre-builder:latest .
docker run --rm -v $(pwd):/output jre-builder:latest cp -r /app/dist /output/

# Now you have the extension in ./dist ready to load in Chrome
```

### Run Multiple Commands

```bash
# Enter container shell for debugging
docker run -it -v $(pwd):/app jre-extension:latest /bin/sh

# Then run commands like:
# pnpm run build:ext
# pnpm run build:ext:dev
# pnpm run build:ext:watch
```

## Publishing Your Extension

### Method 1: Chrome Web Store (Official)

1. **Prepare for publishing:**
   ```bash
   # Build production version
   docker build -f Dockerfile.prod -t jre-extension:prod .
   docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod
   ```

2. **Create a package:**
   ```bash
   cd dist
   zip -r jre-extension.zip .
   cd ..
   ```

3. **Submit to Chrome Web Store:**
   - Visit: https://chrome.google.com/webstore/devconsole
   - Sign in with Google Account
   - Click "New Item"
   - Upload the jre-extension.zip file
   - Fill in extension details, screenshots, description
   - Submit for review (24-72 hours)

### Method 2: GitHub Releases (For Community)

```bash
# Build and package the extension
docker build -f Dockerfile.prod -t jre-extension:prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod

# Create a zip file
cd dist
zip -r ../jre-extension.zip .
cd ..

# Push to GitHub
git add -A
git commit -m "v1.0.0: Initial release"
git tag v1.0.0
git push origin v1.0.0

# Then create a release on GitHub with the zip file attached
# Users can download and install using "Load unpacked" at chrome://extensions
```

### Method 3: Direct Distribution (Simple)

1. **Build the extension:**
   ```bash
   docker build -f Dockerfile.prod -t jre-extension:prod .
   docker run --rm -v $(pwd)/dist:/app/dist jre-extension:prod
   ```

2. **Create release bundle:**
   ```bash
   mkdir -p jre-extension-v1.0.0
   cp -r dist/* jre-extension-v1.0.0/
   zip -r jre-extension-v1.0.0.zip jre-extension-v1.0.0
   ```

3. **Share the ZIP file:**
   - Upload to GitHub, Google Drive, or your website
   - Users download and extract
   - Users go to `chrome://extensions`, enable "Developer mode"
   - Click "Load unpacked" and select the extracted folder

## Installation for End Users

Once you've packaged and shared the extension:

### From Chrome Web Store (Easiest)
```
1. Visit: https://chrome.google.com/webstore
2. Search for "JRE Guest Preview"
3. Click "Add to Chrome"
```

### From ZIP File (For Beta/Community Versions)
```
1. Download the jre-extension.zip file
2. Extract to a folder, e.g., ~/Downloads/jre-extension
3. Open Chrome and go to: chrome://extensions
4. Toggle "Developer mode" (top right)
5. Click "Load unpacked"
6. Select the extracted jre-extension folder
7. Extension appears in Chrome toolbar
```

### From GitHub Release
```
1. Go to GitHub repository
2. Find the "Releases" section
3. Download the jre-extension-vX.X.X.zip
4. Extract the folder
5. Follow steps 3-7 from "From ZIP File"
```

## Docker Image Size & Optimization

- **Development Image**: ~600MB (includes all build tools)
- **Production Image**: ~150MB (optimized, dist only)

Use `Dockerfile.prod` for production builds to minimize image size.

## Environment Variables

You can customize the build with environment variables:

```bash
# Build with custom configuration
docker run \
  -e NODE_ENV=production \
  -v $(pwd):/app \
  jre-extension:latest \
  pnpm run build:ext
```

## Troubleshooting Docker Issues

### Container won't start
```bash
docker logs jre-extension
```

### Port 3000 already in use
```bash
docker run -it -p 3001:3000 jre-extension:latest
```

### Need to clean up
```bash
docker-compose down --volumes
docker system prune -a
```

### Permission denied on Windows
Use PowerShell instead of CMD for volume mounting.

## Next Steps

1. Build your extension with Docker
2. Test it locally by loading the dist/ folder in Chrome
3. Package and publish using one of the methods above
4. Share with the JRE community
