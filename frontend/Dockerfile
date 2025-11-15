# --- Stage 1: Build the React App ---
FROM node:20-slim AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./
COPY pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install

# Copy the rest of the source code
COPY . .

# Build the production-ready static files
RUN pnpm run build

# --- Stage 2: Serve the App with Nginx ---
FROM nginx:stable-alpine

# Copy the built files from Stage 1 (builder)
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 (default for nginx)
EXPOSE 80

# When the container starts, nginx starts automatically
CMD ["nginx", "-g", "daemon off;"]