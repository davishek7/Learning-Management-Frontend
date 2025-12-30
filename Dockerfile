# syntax=docker/dockerfile:1
ARG NODE_VERSION=20.15.1
ARG PNPM_VERSION=10.13.1

FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV production

RUN --mount=type=cache,target=/root/.npm \
    npm install -g pnpm@${PNPM_VERSION}

WORKDIR /usr/src/app

# Install dependencies
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=pnpm-lock.yaml,target=pnpm-lock.yaml \
    --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --prod --frozen-lockfile

# Copy source *before* switching user*
COPY . .

# Fix ownership
RUN mkdir -p /usr/src/app/.next && chown -R node:node /usr/src/app

# Switch to non-root user
USER node

EXPOSE 3000

CMD ["pnpm", "dev"]
