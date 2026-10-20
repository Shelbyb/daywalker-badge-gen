# syntax=docker/dockerfile:1
FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store pnpm install --frozen-lockfile

FROM base AS build
# Font Awesome Pro needs an npm token (App Platform: BUILD_TIME secret FONTAWESOME_NPM_AUTH_TOKEN).
# Without it, or if the token is rejected, the build falls back to Font Awesome Free.
ARG FONTAWESOME_NPM_AUTH_TOKEN=""
COPY scripts/fa-fetch.sh /fa-fetch.sh
RUN sh /fa-fetch.sh
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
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
CMD ["node", "server.js"]
