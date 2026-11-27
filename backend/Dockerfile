# ==========================================
# STAGE 1: Dependencies & Build Stage
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package descriptors
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# ==========================================
# STAGE 2: Minimal Production Runtime
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

# Set production environment
ENV NODE_ENV=production
ENV PORT=5000

# Install curl for container healthcheck
RUN apk add --no-cache curl

# Create non-root group and user for DevSecOps best practices
RUN addgroup -g 1001 -S nodejs && \
    adduser -S quickbite -u 1001 -G nodejs

# Copy installed production dependencies from builder
COPY --from=builder --chown=quickbite:nodejs /usr/src/app/node_modules ./node_modules
COPY --chown=quickbite:nodejs package*.json ./
COPY --chown=quickbite:nodejs src/ ./src/

# Use non-root user
USER quickbite

EXPOSE 5000

# Container Healthcheck (Kubernetes/Docker)
HEALTHCHECK --interval=20s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:5000/health || exit 1

CMD ["node", "src/server.js"]
