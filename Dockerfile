# ============================================
# Multi-stage build for production (Next.js standalone)
# next.config.mjs already sets output: "standalone",
# so the runtime image carries only the server bundle.
# ============================================

# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

ARG NEXT_PUBLIC_API_BASE_URL=https://hinet.testcode.tech/api/v1
ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}

COPY . .
RUN npm run build

# Stage 2: Runtime
FROM node:22-alpine AS runner

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 hinet

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=hinet:nodejs /app/.next/standalone ./
COPY --from=builder --chown=hinet:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=hinet:nodejs /app/public ./public

USER hinet

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD node -e "require('http').get('http://localhost:' + (process.env.PORT || 3000) + '/', (res) => { process.exit(res.statusCode < 500 ? 0 : 1); }).on('error', () => process.exit(1))"

CMD ["node", "server.js"]
