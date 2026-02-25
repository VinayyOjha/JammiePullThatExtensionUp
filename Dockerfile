FROM node:20-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install

# Copy source code
COPY . .

# Install webpack build tools if needed
RUN pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin

# Build the extension
RUN pnpm run build:ext

# Expose port for dev server
EXPOSE 3000

# Default command - start dev server
CMD ["pnpm", "dev"]
