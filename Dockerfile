FROM node:22.23.4-bookworm-slim

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build && pnpm prune --prod

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "dist/index.js"]
