# ==================
# 依赖安装阶段
# ==================
FROM node:22-alpine AS deps

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/naotu-frontend/package.json ./apps/naotu-frontend/package.json
COPY packages/shared-utils/package.json ./packages/shared-utils/package.json

RUN pnpm install --frozen-lockfile --filter @naotu/frontend...

# ==================
# 构建阶段
# ==================
FROM node:22-alpine AS builder

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

WORKDIR /app

RUN corepack enable

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=deps /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=deps /app/.npmrc ./.npmrc
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN pnpm --filter @naotu/frontend build

# ==================
# 生产运行阶段
# ==================
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 使用 standalone 输出（大幅减小镜像体积）
COPY --from=builder /app/apps/naotu-frontend/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/apps/naotu-frontend/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/naotu-frontend/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
