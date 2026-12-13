# Builds the site and serves it with nginx on the server (docker-compose.prod.yml).

# Stage 1: build the static site
FROM node:24.22.3-alpine3.24 AS build

WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1

COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .

# The public address: canonical links, the sitemap and link previews use it
ARG SITE_URL
ENV SITE_URL=$SITE_URL
RUN npm run build

# Stage 2: serve it as a non-root user
FROM nginxinc/nginx-unprivileged:1.30.6-alpine3.24

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx-headers.conf /etc/nginx/headers.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
