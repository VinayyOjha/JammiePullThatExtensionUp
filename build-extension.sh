#!/bin/bash

echo "🔨 Building JRE Guest Preview Extension..."

# Clean old builds
echo "Cleaning old builds..."
rm -rf dist/

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    pnpm install
fi

# Install build tools
echo "Installing build tools..."
pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin

# Build with webpack
echo "Building with webpack..."
npx webpack --mode=production

# Verify build
if [ -f "dist/content-script.js" ] && [ -f "dist/manifest.json" ]; then
    echo "✅ Build successful! Extension is ready in dist/"
    echo ""
    echo "📋 Next steps:"
    echo "1. Go to chrome://extensions/"
    echo "2. Enable 'Developer mode' (top right)"
    echo "3. Click 'Load unpacked'"
    echo "4. Select the 'dist' folder"
    echo ""
else
    echo "❌ Build failed. Check the output above for errors."
    exit 1
fi
