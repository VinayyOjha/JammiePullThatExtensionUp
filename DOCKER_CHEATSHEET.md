# Docker Quick Reference - JRE Extension

## Most Used Commands

### Build & Run Development

```bash
# One-liner: Build and run with auto-reload
docker-compose up

# Then visit: http://localhost:3000
```

### Build Extension Only

```bash
# Create optimized extension package
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# Extension is now in ./dist ready to load in Chrome
```

### Windows PowerShell

```powershell
# Development
docker-compose up

# Build extension
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v ${pwd}\dist:/app/dist jre-ext-prod
```

## Common Tasks

| Task | Command |
|------|---------|
| Start dev server | `docker-compose up` |
| Stop container | `docker-compose down` |
| View logs | `docker-compose logs -f extension` |
| Rebuild images | `docker-compose up --build` |
| Build production extension | `docker build -f Dockerfile.prod -t jre-ext-prod . && docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod` |
| Enter container shell | `docker run -it -v $(pwd):/app jre-extension:latest /bin/sh` |
| Clean up all Docker data | `docker system prune -a` |

## Loading Extension in Chrome

After building with Docker, the extension is in `./dist/`

1. Go to: `chrome://extensions`
2. Toggle "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `dist/` folder

## Publishing Quick Steps

### Chrome Web Store
```bash
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod
cd dist && zip -r ../jre-extension.zip . && cd ..
# Upload jre-extension.zip to chrome.google.com/webstore/devconsole
```

### GitHub Releases
```bash
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod
cd dist && zip -r ../jre-extension-v1.0.0.zip . && cd ..
git tag v1.0.0 && git push origin v1.0.0
# Create GitHub release and upload ZIP
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `docker run -p 3001:3000 jre-extension:latest` |
| Permission denied | Use PowerShell instead of CMD (Windows) |
| Container won't start | `docker logs jre-extension` to see error |
| Volumes not working | Check path with `pwd` or use full path |
| Need rebuild | `docker-compose up --build` |

## File Structure

```
.
├── Dockerfile              # Development image
├── Dockerfile.prod         # Production/build image
├── docker-compose.yml      # Compose configuration
├── src/
│   ├── content-script.tsx  # Main extension code
│   ├── components/         # React components
│   └── utils/              # Utility functions
├── dist/                   # Built extension (auto-generated)
├── public/
│   ├── manifest.json       # Chrome manifest
│   └── icons/              # Extension icons
└── package.json
```

## Quick Publish Workflow

```bash
# 1. Make your changes
# 2. Build
docker-compose up --build

# 3. Test in Chrome (load dist/)
# 4. Package for release
docker build -f Dockerfile.prod -t jre-ext-prod .
docker run --rm -v $(pwd)/dist:/app/dist jre-ext-prod

# 5. Create ZIP
cd dist && zip -r ../jre-extension.zip . && cd ..

# 6. Upload to Chrome Web Store or GitHub Releases
```

---

**For detailed Docker guide:** See `DOCKER_GUIDE.md`
**For publishing details:** See `PUBLISHING_GUIDE.md`
