# Stage 1: Use the official Node.js 20 image
FROM node:20-slim

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./
COPY pnpm-lock.yaml ./

# Install pnpm using npm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install

# Copy the rest of our backend source code
COPY . .

# Expose the port the app runs on
EXPOSE 5001

# The command to run when the container starts
CMD [ "pnpm", "run", "dev" ]