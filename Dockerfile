FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY tsconfig.base.json ./

COPY apps ./apps
COPY services ./services
COPY packages ./packages

RUN pnpm install --no-frozen-lockfile

RUN pnpm build