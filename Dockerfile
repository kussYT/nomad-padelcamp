# Image de production Next.js, sortie `output: 'standalone'` (next.config.ts).
# Le dépôt utilise npm : package-lock.json et engines.npm. Pas de yarn ni de pnpm.
# Cette image ne lance pas les migrations. Avant de redémarrer le service :
#   npm run payload migrate
# Référence : https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile

FROM node:22.23.5-alpine AS base

FROM base AS deps
# libc6-compat : binaires natifs (sharp) sur Alpine.
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# `media` est le répertoire d'upload Payload. Le monter en volume persistant
# au déploiement ; il ne doit pas vivre seulement dans l'image.
RUN mkdir -p .next media && chown -R nextjs:nodejs .next media

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

# server.js est produit par la sortie standalone.
# HOSTNAME est forcé ici : Docker le remplace sinon par l'identifiant du conteneur.
CMD ["sh", "-c", "HOSTNAME=0.0.0.0 node server.js"]
