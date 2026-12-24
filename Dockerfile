# syntax=docker/dockerfile:1
FROM node:22-alpine AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable && corepack prepare pnpm@11.21.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm fetch --frozen-lockfile
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile --offline

FROM base AS build
# Font Awesome Pro needs an npm token (App Platform: BUILD_TIME secret FONTAWESOME_NPM_AUTH_TOKEN).
# Without it, or if the token is rejected, the build falls back to Font Awesome Free.
ARG FONTAWESOME_NPM_AUTH_TOKEN=""
COPY --link scripts/fa-fetch.sh /fa-fetch.sh
RUN sh /fa-fetch.sh
COPY --from=deps /app/node_modules ./node_modules
COPY --link . .
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
RUN FA_SRC=/fa-src/node_modules/@fortawesome/$(cat /fa-src/PKG) node scripts/fa-pack.mjs && pnpm build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=8080 \
    HOSTNAME=0.0.0.0
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build --chown=app:app /app/public ./public
COPY --from=build --chown=app:app /app/fa-data ./fa-data
USER app
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
