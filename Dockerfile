
# Use a lightweight linux image with Node.js installed
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy dependency manifests first
COPY package.json package-lock.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy the application code
COPY monitor.js ./

# Start the OS monitor when the container runs
CMD ["node", "monitor.js"]
